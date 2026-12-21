import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  if (!request.headers.get('content-type')?.includes('application/json'))
    return NextResponse.json({ error: 'Invalid request' }, { status: 415 });

  let data;
  try {
    const raw = await request.text();
    if (raw.length > 12000) return NextResponse.json({ error: 'Too large' }, { status: 413 });

    data = JSON.parse(raw);
  } catch {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }

  if (
    !data ||
    typeof data.name !== 'string' ||
    typeof data.email !== 'string' ||
    typeof data.message !== 'string' ||
    !data.name.trim() ||
    data.name.length > 120 ||
    data.email.length > 254 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email) ||
    !data.message.trim() ||
    data.message.length > 5000 ||
    data.website
  )
    return NextResponse.json({ error: 'Invalid fields' }, { status: 400 });

  const key = process.env.RESEND_API_KEY,
    from = process.env.CONTACT_FROM_EMAIL,
    to = process.env.CONTACT_TO_EMAIL;

  if (!key || !from || !to)
    return NextResponse.json({ error: 'Email not configured' }, { status: 503 });

  try {
    const result = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: 'Bearer ' + key, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: data.email,
        subject: 'Portfolio inquiry',
        text: data.name + ' (' + data.email + ')\n\n' + data.message,
      }),
    });

    return NextResponse.json({ ok: result.ok }, { status: result.ok ? 200 : 502 });
  } catch {
    return NextResponse.json({ error: 'Delivery failed' }, { status: 502 });
  }
}
