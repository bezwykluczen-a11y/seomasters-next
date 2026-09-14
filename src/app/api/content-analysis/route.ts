import { NextRequest, NextResponse } from 'next/server';
import { lookup } from 'node:dns/promises';
import http from 'node:http';
import https from 'node:https';
import net from 'node:net';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const MAX_BYTES = 1_000_000;
const TIMEOUT_MS = 8_000;
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX = 5;
const rateLimits = new Map<string, { count: number; resetAt: number }>();

const clean = (value: string) => value.replace(/\s+/g, ' ').trim();
const decode = (value: string) => value.replace(/&nbsp;/gi, ' ').replace(/&amp;/gi, '&').replace(/&quot;/gi, '"').replace(/&#0?39;/gi, "'").replace(/&lt;/gi, '<').replace(/&gt;/gi, '>');
const strip = (value: string) => clean(decode(value.replace(/<[^>]*>/g, ' ')));
const escaped = (value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const occurrences = (text: string, phrase: string) => text.match(new RegExp(escaped(phrase), 'giu'))?.length ?? 0;

function blockedIp(ip: string) {
  const type = net.isIP(ip);
  if (type !== 4) return true; // v1: only verified public IPv4 targets
  const [a, b] = ip.split('.').map(Number);
  return a === 0 || a === 10 || a === 127 || a >= 224 ||
    (a === 100 && b >= 64 && b <= 127) ||
    (a === 169 && b === 254) ||
    (a === 172 && b >= 16 && b <= 31) ||
    (a === 192 && (b === 0 || b === 168)) ||
    (a === 198 && (b === 18 || b === 19));
}

async function validatedTarget(raw: unknown) {
  if (typeof raw !== 'string' || raw.length > 2048) throw new Error('Podaj poprawny, publicznie dostępny adres URL.');
  let url: URL;
  try { url = new URL(raw.trim()); } catch { throw new Error('Adres URL ma nieprawidłowy format.'); }
  if (!['http:', 'https:'].includes(url.protocol)) throw new Error('Dozwolone są wyłącznie adresy http:// i https://.');
  if (url.username || url.password) throw new Error('Adres URL nie może zawierać danych logowania.');
  if (url.port && url.port !== '80' && url.port !== '443') throw new Error('Dozwolone są wyłącznie standardowe porty HTTP i HTTPS.');
  const host = url.hostname.toLowerCase();
  if (host === 'localhost' || host.endsWith('.localhost') || host.endsWith('.local')) throw new Error('Możesz analizować wyłącznie publicznie dostępne strony.');
  const addresses = await lookup(host, { all: true, family: 4, verbatim: true });
  const address = addresses.find(({ address }) => !blockedIp(address))?.address;
  if (!address) throw new Error('Możesz analizować wyłącznie publicznie dostępne strony.');
  return { url, address };
}

// The connection is pinned to the validated address. This prevents DNS rebinding.
async function fetchPinned(url: URL, address: string) {
  const client = url.protocol === 'https:' ? https : http;
  const defaultPort = url.protocol === 'https:' ? 443 : 80;
  return new Promise<string>((resolve, reject) => {
    const request = client.request({
      protocol: url.protocol,
      hostname: url.hostname,
      port: Number(url.port || defaultPort),
      path: `${url.pathname}${url.search}`,
      method: 'GET',
      agent: false,
      servername: url.hostname,
      timeout: TIMEOUT_MS,
      headers: {
        Host: url.host,
        Accept: 'text/html,application/xhtml+xml',
        'User-Agent': 'SEOMASTERS-Content-Analyzer/1.0 (+https://seomasters.com.pl)',
      },
      lookup: (_host, _options, callback) => callback(null, address, 4),
    }, (response) => {
      const type = response.headers['content-type'] || '';
      if (response.statusCode && response.statusCode >= 300 && response.statusCode < 400) { response.resume(); return reject(new Error('Adres przekierowuje na inną stronę. Wprowadź końcowy adres URL bez przekierowania.')); }
      if (!response.statusCode || response.statusCode < 200 || response.statusCode >= 300) { response.resume(); return reject(new Error('Nie udało się pobrać tej strony. Sprawdź, czy adres jest publicznie dostępny.')); }
      if (!String(type).includes('text/html') && !String(type).includes('application/xhtml+xml')) { response.resume(); return reject(new Error('Podany adres nie prowadzi do strony HTML.')); }
      const declaredSize = Number(response.headers['content-length'] || 0);
      if (declaredSize > MAX_BYTES) { response.resume(); return reject(new Error('Strona jest zbyt duża do bezpłatnej analizy.')); }
      const chunks: Buffer[] = [];
      let size = 0;
      response.on('data', (chunk: Buffer) => {
        size += chunk.length;
        if (size > MAX_BYTES) { request.destroy(); reject(new Error('Strona jest zbyt duża do bezpłatnej analizy.')); return; }
        chunks.push(chunk);
      });
      response.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
    });
    request.on('timeout', () => request.destroy(new Error('Przekroczono czas pobierania strony.')));
    request.on('error', () => reject(new Error('Nie udało się pobrać tej strony. Sprawdź adres i spróbuj ponownie.')));
    request.end();
  });
}

function attribute(tag: string, name: string) {
  return new RegExp(`${name}\\s*=\\s*["']([^"']*)["']`, 'i').exec(tag)?.[1]?.trim() || '';
}
function first(html: string, expression: RegExp) { return expression.exec(html)?.[1] ? strip(expression.exec(html)![1]) : ''; }

function analyze(html: string, keyword: string, pageUrl: URL) {
  const head = html.match(/<head\b[^>]*>([\s\S]*?)<\/head>/i)?.[1] || '';
  const body = html.match(/<body\b[^>]*>([\s\S]*?)<\/body>/i)?.[1] || html;
  const text = strip(body.replace(/<script\b[\s\S]*?<\/script>|<style\b[\s\S]*?<\/style>|<noscript\b[\s\S]*?<\/noscript>/gi, ' '));
  const phrase = clean(keyword).toLocaleLowerCase('pl-PL');
  const title = first(head, /<title[^>]*>([\s\S]*?)<\/title>/i);
  const h1 = [...body.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)].map(m => strip(m[1]));
  const h2 = [...body.matchAll(/<h2\b[^>]*>([\s\S]*?)<\/h2>/gi)].map(m => strip(m[1]));
  const description = attribute(/<meta\b[^>]*(?:name|property)\s*=\s*["']description["'][^>]*>/i.exec(head)?.[0] || '', 'content');
  const robots = attribute(/<meta\b[^>]*name\s*=\s*["']robots["'][^>]*>/i.exec(head)?.[0] || '', 'content').toLowerCase();
  const canonical = /<link\b[^>]*rel\s*=\s*["'][^"']*canonical[^"']*["'][^>]*>/i.test(head);
  const images = [...body.matchAll(/<img\b[^>]*>/gi)].map(m => m[0]);
  const missingAlt = images.filter(tag => !/\balt\s*=\s*["'][^"']+[^"']/i.test(tag)).length;
  const links = [...body.matchAll(/<a\b[^>]*href\s*=\s*["']([^"']+)["'][^>]*>/gi)].map(m => m[1]);
  const internalLinks = links.filter(href => { try { return href.startsWith('/') || new URL(href, pageUrl).hostname === pageUrl.hostname; } catch { return false; } }).length;
  const words = text ? text.split(/\s+/).filter(Boolean).length : 0;
  const keywordCount = occurrences(text.toLocaleLowerCase('pl-PL'), phrase);
  const intro = first(body, /<p\b[^>]*>([\s\S]*?)<\/p>/i).toLocaleLowerCase('pl-PL');
  const positives: string[] = [], recommendations: string[] = [];

  let k = 0;
  if (title.toLocaleLowerCase('pl-PL').includes(phrase)) k += 7; else recommendations.push('Dodaj główną frazę kluczową do tytułu strony (title).');
  if (h1.some(value => value.toLocaleLowerCase('pl-PL').includes(phrase))) k += 7; else recommendations.push('Dodaj główną frazę kluczową do nagłówka H1.');
  if (description.toLocaleLowerCase('pl-PL').includes(phrase)) k += 5; else recommendations.push('Uwzględnij główną frazę w meta description.');
  if (intro.includes(phrase)) k += 3; else recommendations.push('Wprowadź frazę naturalnie w pierwszym akapicie.');
  if (keywordCount >= 2) k += 3; else recommendations.push('Rozwiń tekst tak, aby fraza wystąpiła naturalnie co najmniej dwa razy.');
  if (k >= 18) positives.push('Fraza kluczowa jest dobrze wykorzystana w najważniejszych miejscach strony.');

  let s = 0;
  if (words >= 600) s += 10; else if (words >= 300) s += 6; else recommendations.push('Treść jest krótka — rozbuduj ją o odpowiedzi, przykłady lub dodatkowe sekcje.');
  if (h1.length === 1) s += 7; else recommendations.push(h1.length ? 'Zostaw na stronie jeden główny nagłówek H1.' : 'Dodaj jeden główny nagłówek H1.');
  if (h2.length >= 2) s += 8; else recommendations.push('Dodaj nagłówki H2, aby uporządkować treść i ułatwić jej skanowanie.');
  if (s >= 18) positives.push('Treść ma czytelną strukturę nagłówków i odpowiednią objętość.');

  let o = 0;
  if (title.length >= 30 && title.length <= 65) o += 7; else recommendations.push('Ustaw tytuł strony na około 30–65 znaków.');
  if (description.length >= 70 && description.length <= 170) o += 5; else recommendations.push('Uzupełnij meta description — optymalnie około 70–170 znaków.');
  if (canonical) o += 4; else recommendations.push('Dodaj adres kanoniczny (rel="canonical").');
  if (!robots.includes('noindex')) o += 4; else recommendations.push('Strona ma dyrektywę noindex i może nie być indeksowana.');
  if (!images.length || missingAlt === 0) o += 5; else recommendations.push(`Dodaj opisowe atrybuty alt do obrazów bez opisu (${missingAlt}).`);
  if (internalLinks >= 2) o += 5; else recommendations.push('Dodaj linki wewnętrzne do powiązanych usług lub artykułów.');
  if (o >= 19) positives.push('Najważniejsze elementy technicznego SEO on-page są obecne.');

  let u = 0;
  if (words >= 500 && h2.length >= 2) u += 10;
  if (internalLinks >= 2) u += 5;
  if (images.length) u += 5;
  if (u < 12) recommendations.push('Wzbogać materiał o praktyczne przykłady, pomocnicze elementy i linki do kolejnych kroków.');
  if (u >= 15) positives.push('Strona zawiera elementy wspierające użytkownika w dalszej drodze.');

  const score = Math.min(100, k + s + o + u);
  return {
    score,
    verdict: score >= 80 ? 'Content jest dobrze zoptymalizowany' : score >= 60 ? 'Content ma solidną bazę, ale warto go dopracować' : score >= 40 ? 'Twój content wymaga poprawy' : 'Content wymaga pilnej optymalizacji',
    summary: score >= 80 ? 'Najważniejsze elementy on-page są na miejscu. Sprawdź rekomendacje, aby dopracować szczegóły.' : 'Skup się na wskazówkach o najwyższym wpływie: frazie w kluczowych miejscach, strukturze i kompletności treści.',
    page: { title: title || 'Brak tytułu strony', words, keywordCount, h1Count: h1.length, h2Count: h2.length },
    metrics: [
      { label: 'Fraza kluczowa', value: `${k}/25`, points: k, max: 25 },
      { label: 'Struktura contentu', value: `${s}/25`, points: s, max: 25 },
      { label: 'Elementy on-page', value: `${o}/25`, points: o, max: 25 },
      { label: 'Użyteczność', value: `${u}/25`, points: u, max: 25 },
    ], positives, recommendations: recommendations.slice(0, 8),
  };
}

function allowed(request: NextRequest) {
  const key = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
  const now = Date.now(), current = rateLimits.get(key);
  if (!current || now > current.resetAt) { rateLimits.set(key, { count: 1, resetAt: now + RATE_WINDOW_MS }); return true; }
  if (current.count >= RATE_MAX) return false;
  current.count += 1; return true;
}

export async function POST(request: NextRequest) {
  if (!allowed(request)) return NextResponse.json({ error: 'Limit bezpłatnych analiz został chwilowo wyczerpany. Spróbuj ponownie za kilka minut.' }, { status: 429 });
  try {
    const { url: rawUrl, keyword: rawKeyword } = await request.json();
    const keyword = typeof rawKeyword === 'string' ? clean(rawKeyword) : '';
    if (keyword.length < 2 || keyword.length > 120) return NextResponse.json({ error: 'Podaj główną frazę kluczową o długości od 2 do 120 znaków.' }, { status: 400 });
    const { url, address } = await validatedTarget(rawUrl);
    const html = await fetchPinned(url, address);
    return NextResponse.json(analyze(html, keyword, url), { headers: { 'Cache-Control': 'no-store' } });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Nie udało się przeanalizować strony.';
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
