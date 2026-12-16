// Host antigo da Vercel -> dominio proprio (308, preserva caminho e query).
// Middleware roda antes do filesystem; o redirect do vercel.json perdia
// para os arquivos estaticos existentes (/, /blog/ etc.).
// /dependencia-emocional/ e /ansiedade-no-relacionamento/ -> home
// (308, sem duplicar conteudo).
export default function middleware(request) {
  const url = new URL(request.url);
  if (url.hostname === 'psivitoriaribeiro.vercel.app') {
    url.protocol = 'https:';
    url.hostname = 'psivitoriaribeiro.com.br';
    url.port = '';
    return Response.redirect(url, 308);
  }
  const caminho = decodeURIComponent(url.pathname).replace(/\/+$/, '');
  if (
    caminho === '/dependencia-emocional' ||
    caminho === '/depend\u00eancia-emocional' ||
    caminho === '/ansiedade-no-relacionamento'
  ) {
    url.pathname = '/';
    return Response.redirect(url, 308);
  }
}

export const config = {
  matcher: '/:path*',
};
