import { NextRequest, NextResponse } from 'next/server';

const SERPER_API_KEY = process.env.SERPER_API_KEY;
const MAX_BODY_BYTES = 16 * 1024;
const MAX_DOMAIN_LENGTH = 2_048;
const MAX_KEYWORD_LENGTH = 120;
const MAX_KEYWORDS = 20;

type SerperResult = {
  link?: unknown;
};

type SerperResponse = {
  organic?: SerperResult[];
};

function normalizeDomain(domain: string): string | null {
  const input = domain.trim();
  if (!input || input.length > MAX_DOMAIN_LENGTH) return null;

  let url: URL;
  try {
    url = new URL(/^[a-z][a-z\d+.-]*:\/\//i.test(input) ? input : `https://${input}`);
  } catch {
    return null;
  }

  if (!['http:', 'https:'].includes(url.protocol) || url.username || url.password) {
    return null;
  }

  const host = url.hostname.toLowerCase().replace(/^www\./, '').replace(/\.$/, '');
  return host && !host.includes(' ') ? host : null;
}

function resultMatchesDomain(link: unknown, domain: string): link is string {
  if (typeof link !== 'string') return false;

  try {
    const host = new URL(link).hostname.toLowerCase().replace(/^www\./, '').replace(/\.$/, '');
    return host === domain || host.endsWith(`.${domain}`);
  } catch {
    return false;
  }
}

async function checkKeyword(keyword: string, domain: string): Promise<{
  keyword: string;
  position: number | null;
  foundUrl: string | null;
}> {
  const res = await fetch('https://google.serper.dev/search', {
    method: 'POST',
    headers: {
      'X-API-KEY': SERPER_API_KEY!,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      q: keyword,
      gl: 'pl',
      hl: 'pl',
      num: 100,
    }),
    signal: AbortSignal.timeout(10_000),
  });

  if (!res.ok) throw new Error('Ranking provider returned an unsuccessful response');

  const data = (await res.json()) as SerperResponse;
  const organic = Array.isArray(data.organic) ? data.organic : [];

  for (let i = 0; i < organic.length; i++) {
    const link = organic[i]?.link;
    if (resultMatchesDomain(link, domain)) {
      return {
        keyword,
        position: i + 1,
        foundUrl: link,
      };
    }
  }

  return { keyword, position: null, foundUrl: null };
}

function errorResponse(message: string, status: number) {
  return NextResponse.json({ error: message }, { status });
}

async function readBodyWithinLimit(req: Request): Promise<
  { body: string; tooLarge: false } | { body: null; tooLarge: true }
> {
  const reader = req.body?.getReader();
  if (!reader) return { body: '', tooLarge: false };

  const chunks: Uint8Array[] = [];
  let size = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > MAX_BODY_BYTES) {
      await reader.cancel().catch(() => undefined);
      return { body: null, tooLarge: true };
    }
    chunks.push(value);
  }

  return { body: Buffer.concat(chunks).toString('utf8'), tooLarge: false };
}

export async function POST(req: NextRequest) {
  const declaredLength = Number(req.headers.get('content-length'));
  if (Number.isFinite(declaredLength) && declaredLength > MAX_BODY_BYTES) {
    return errorResponse('Żądanie jest zbyt duże.', 413);
  }

  let rawBody: string | null;
  let tooLarge: boolean;
  try {
    ({ body: rawBody, tooLarge } = await readBodyWithinLimit(req));
  } catch {
    return errorResponse('Nie udało się odczytać żądania.', 400);
  }

  if (tooLarge || rawBody === null) {
    return errorResponse('Żądanie jest zbyt duże.', 413);
  }

  let body: unknown;
  try {
    body = JSON.parse(rawBody);
  } catch {
    return errorResponse('Nieprawidłowy format JSON.', 400);
  }

  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return errorResponse('Podaj domenę i listę fraz.', 400);
  }

  const { domain: rawDomain, keywords: rawKeywords } = body as {
    domain?: unknown;
    keywords?: unknown;
  };

  if (typeof rawDomain !== 'string' || rawDomain.trim().length === 0) {
    return errorResponse('Podaj prawidłową domenę.', 400);
  }

  const domain = normalizeDomain(rawDomain);
  if (!domain) {
    return errorResponse('Podaj domenę lub adres URL HTTP(S) bez danych logowania.', 400);
  }

  if (!Array.isArray(rawKeywords) || rawKeywords.length === 0) {
    return errorResponse('Podaj przynajmniej jedną frazę.', 400);
  }
  if (rawKeywords.length > MAX_KEYWORDS) {
    return errorResponse(`Maksymalnie ${MAX_KEYWORDS} fraz naraz.`, 400);
  }

  const keywords: string[] = [];
  for (const value of rawKeywords) {
    if (typeof value !== 'string') {
      return errorResponse('Każda fraza musi być tekstem.', 400);
    }
    const keyword = value.trim();
    if (!keyword) {
      return errorResponse('Frazy nie mogą być puste.', 400);
    }
    if (keyword.length > MAX_KEYWORD_LENGTH) {
      return errorResponse(`Fraza może mieć maksymalnie ${MAX_KEYWORD_LENGTH} znaków.`, 400);
    }
    keywords.push(keyword);
  }

  if (!SERPER_API_KEY) {
    return errorResponse('Usługa sprawdzania pozycji jest niedostępna.', 503);
  }

  try {
    const results = await Promise.all(keywords.map((keyword) => checkKeyword(keyword, domain)));
    return NextResponse.json({ results, checkedAt: new Date().toISOString() });
  } catch {
    return errorResponse('Nie udało się pobrać wyników sprawdzania pozycji. Spróbuj ponownie później.', 502);
  }
}
