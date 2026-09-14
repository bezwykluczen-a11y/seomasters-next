import { NextRequest, NextResponse } from 'next/server';

const SERPER_API_KEY = process.env.SERPER_API_KEY;

function normalizeDomain(domain: string): string {
  return domain.replace(/^https?:\/\//, '').replace(/^www\./, '').replace(/\/$/, '').toLowerCase();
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
  });

  const data = await res.json();
  const organic = data.organic || [];
  const normalizedDomain = normalizeDomain(domain);

  for (let i = 0; i < organic.length; i++) {
    const resultDomain = normalizeDomain(organic[i].link || '');
    if (resultDomain.includes(normalizedDomain)) {
      return {
        keyword,
        position: i + 1,
        foundUrl: organic[i].link,
      };
    }
  }

  return { keyword, position: null, foundUrl: null };
}

export async function POST(req: NextRequest) {
  if (!SERPER_API_KEY) {
    return NextResponse.json({ error: 'Brak klucza API' }, { status: 500 });
  }

  const { domain, keywords } = await req.json();

  if (!domain || !keywords || !Array.isArray(keywords) || keywords.length === 0) {
    return NextResponse.json({ error: 'Podaj domenę i frazy' }, { status: 400 });
  }

  const limited = keywords.slice(0, 20);

  const results = await Promise.all(
    limited.map((kw: string) => checkKeyword(kw.trim(), domain))
  );

  return NextResponse.json({ results, checkedAt: new Date().toISOString() });
}
