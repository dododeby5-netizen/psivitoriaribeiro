// Host antigo da Vercel e www -> dominio proprio (308, preserva caminho e query).
// Middleware roda antes do filesystem; o redirect do vercel.json perdia
// para os arquivos estaticos existentes (/, /blog/ etc.).
// /dependencia-emocional/ -> home; /ansiedade-no-relacionamento/ ->
// artigo de ansiedade (308, sem duplicar conteudo).
export default function middleware(request) {
  const url = new URL(request.url);
  if (
    url.hostname === 'psivitoriaribeiro.vercel.app' ||
    url.hostname === 'www.psivitoriaribeiro.com.br'
  ) {
    url.protocol = 'https:';
    url.hostname = 'psivitoriaribeiro.com.br';
    url.port = '';
    return Response.redirect(url, 308);
  }
  const caminho = decodeURIComponent(url.pathname).replace(/\/+$/, '');
  if (
    caminho === '/dependencia-emocional' ||
    caminho === '/dependência-emocional'
  ) {
    url.pathname = '/';
    return Response.redirect(url, 308);
  }
  if (caminho === '/ansiedade-no-relacionamento') {
    url.pathname = '/artigos/ansiedade-no-relacionamento/';
    return Response.redirect(url, 308);
  }
}

export const config = {
  matcher: '/:path*',
};
