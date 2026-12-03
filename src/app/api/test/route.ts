import { NextResponse } from 'next/server';

export function GET() {
  return NextResponse.json(
    { error: 'Endpoint diagnostyczny jest wyłączony.' },
    { status: 404, headers: { 'Cache-Control': 'no-store' } },
  );
}
