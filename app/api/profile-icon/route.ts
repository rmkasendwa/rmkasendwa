export const revalidate = 86400;

export async function GET() {
  const res = await fetch('https://avatars.githubusercontent.com/u/11789085?v=4&s=128', {
    next: { revalidate: 86400 },
  });
  if (!res.ok) return new Response(null, { status: 502 });

  const bytes = await res.arrayBuffer();
  const src =
    'data:' +
    (res.headers.get('content-type') || 'image/png') +
    ';base64,' +
    Buffer.from(bytes).toString('base64');

  return new Response(
    '<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128" viewBox="0 0 128 128"><defs><clipPath id="c"><circle cx="64" cy="64" r="64"/></clipPath></defs><image href="' +
      src +
      '" width="128" height="128" clip-path="url(#c)"/></svg>',
    { headers: { 'Content-Type': 'image/svg+xml', 'Cache-Control': 'public, max-age=86400' } },
  );
}
