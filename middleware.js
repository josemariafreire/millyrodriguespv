// Roteamento por país do IP (Vercel Edge Middleware, roda antes da página carregar):
// - IP do Brasil -> página privada em português (millyrodriguesprivado)
// - IP de qualquer outro país (ou sem identificação) -> página em inglês (ofmillyrodrigues)
// A query string (?utm_* / ?melo=...) é preservada para não perder a atribuição do clique.

export const config = {
  matcher: ['/', '/index.html'],
};

export default function middleware(request) {
  const country =
    (request.geo && request.geo.country) ||
    request.headers.get('x-vercel-ip-country') ||
    '';

  const destino = country === 'BR'
    ? 'https://millyrodriguesprivado.vercel.app/'
    : 'https://ofmillyrodrigues.vercel.app/';

  const url = new URL(destino);
  url.search = new URL(request.url).search;

  return Response.redirect(url.toString(), 302);
}
