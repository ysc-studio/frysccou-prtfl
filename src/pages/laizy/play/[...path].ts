import type { APIRoute } from 'astro';

export const prerender = false;

const ORIGIN = 'https://laizy.laizy-api.workers.dev';

export const ALL: APIRoute = async ({ params, request }) => {
  const rest = params.path ?? '';
  const target = `${ORIGIN}/laizy/play/${rest}${new URL(request.url).search}`;

  const upstream = await fetch(target, {
    method: request.method,
    headers: { accept: request.headers.get('accept') ?? '*/*' },
  });

  const headers = new Headers(upstream.headers);
  headers.delete('content-encoding');
  headers.delete('content-length');

  return new Response(upstream.body, { status: upstream.status, headers });
};
