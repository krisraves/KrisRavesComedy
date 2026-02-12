import { NextRequest, NextResponse } from 'next/server';

const memoryStore = new Map<string, { count: number; resetAt: number }>();

export async function POST(req: NextRequest) {
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
  const now = Date.now();
  const slot = memoryStore.get(ip) || { count: 0, resetAt: now + 60_000 };
  if (now > slot.resetAt) {
    slot.count = 0;
    slot.resetAt = now + 60_000;
  }
  slot.count += 1;
  memoryStore.set(ip, slot);

  if (slot.count > 5) {
    return NextResponse.json({ ok: false, message: 'Rate limited. Try again later.' }, { status: 429 });
  }

  const body = await req.json();
  if (body.website) {
    return NextResponse.json({ ok: true, message: 'Thanks!' });
  }

  if (!body.name || !body.email || !body.message) {
    return NextResponse.json({ ok: false, message: 'Missing fields.' }, { status: 400 });
  }

  return NextResponse.json({ ok: true, message: 'Message received. Configure email provider in production.' });
}
