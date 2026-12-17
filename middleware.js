// Roteamento por país do IP na presell (Vercel Edge Middleware, roda antes da página carregar):
// - IP do Brasil: continua nesta mesma presell em português (https://millyrodriguespv.vercel.app/)
// - IP de qualquer outro país (ou sem identificação): redireciona para a página em inglês
//   (https://ofmillyrodrigues.vercel.app/)
// A query string (?utm_* / ?melo=...) é preservada para não perder a atribuição do clique.

export const config = {
  matcher: ['/', '/index.html'],
};

export default function middleware(request) {
  const country =
    (request.geo && request.geo.country) ||
    request.headers.get('x-vercel-ip-country') ||
    '';

  if (country === 'BR') {
    return; // sem redirect: o brasileiro fica na presell (mesma URL)
  }

  const url = new URL('https://ofmillyrodrigues.vercel.app/');
  url.search = new URL(request.url).search;

  return Response.redirect(url.toString(), 302);
}
