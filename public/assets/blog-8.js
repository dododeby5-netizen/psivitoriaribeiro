/* ---------- navegacao: pagina inicial x blog das perguntas ---------- */
(function(){
var viewHome = document.getElementById('viewHome');
var viewBlog = document.getElementById('viewBlog');
var viewPriv = document.getElementById('viewPrivacidade');
var viewArtigos = document.getElementById('viewArtigos');
var viewArtigo = document.getElementById('viewArtigo');
var viewDep = document.getElementById('viewDependencia');
if (!viewHome || !viewBlog) return;
/* titulo e meta descricao da pagina definitiva de dependencia emocional */
var TITULO_DEP = 'Psic\u00f3loga para depend\u00eancia emocional | Vit\u00f3ria Ribeiro, CRP 11/22075';
var DESC_DEP = 'Terapia online para quem vive depend\u00eancia emocional, com TCC e atendimento exclusivamente online, com a psic\u00f3loga Vit\u00f3ria Ribeiro, CRP 11/22075.';
var metaDescEl = document.querySelector('meta[name="description"]');
var descDoSite = metaDescEl ? metaDescEl.getAttribute('content') : null;
function restaurarMeta(){
if (metaDescEl && descDoSite) metaDescEl.setAttribute('content', descDoSite);
}
function ehPaginaDependencia(){
return /\/psicologa-dependencia-emocional\/?$/.test(window.location.pathname || '');
}
var homeScroll = 0;
/* deHistorico=true quando a abertura vem do endereço /tema/<slug> na
carga da página ou do botão voltar/avançar do navegador: nesse
caso o endereço é só confirmado (replace), sem criar uma entrada
nova no histórico. Nas aberturas por clique, o endereço do tema
entra no histórico (push), para o voltar passar pelos temas. */
function showBlog(tema, deHistorico){
homeScroll = window.scrollY || document.documentElement.scrollTop || 0;
viewHome.hidden = true;
if (viewPriv) viewPriv.hidden = true;
if (viewArtigos) viewArtigos.hidden = true;
if (viewArtigo) viewArtigo.hidden = true;
if (viewDep) viewDep.hidden = true;
restaurarMeta();
viewBlog.hidden = false;
document.body.classList.add('blog-view');
var temaEspecifico = (tema === 'dep' || (typeof tema === 'string' && tema.indexOf('deep:') === 0) || (typeof tema === 'number' && !isNaN(tema) && tema !== -1));
if (typeof render === 'function'){
busca = '';
var si = document.getElementById('searchInput');
if (si) si.value = '';
if (temaEspecifico){
temaAtivo = tema;
var idxTema = (typeof indiceDoTema === 'function') ? indiceDoTema(tema) : -1;
if (idxTema >= 0 && window.__nfModoTema) window.__nfModoTema(idxTema);
} else {
/* entrada generica no blog (menu Blog, explorar temas):
abre o catalogo com as fileiras por categoria */
if (window.__nfCatalogo) window.__nfCatalogo(false);
}
render();
if (temaEspecifico && typeof posicionarCarrossel === 'function'){
window.requestAnimationFrame(function(){ posicionarCarrossel(); });
}
}
window.scrollTo(0, 0);
/* tema especifico abre ja no endereco dele, com o titulo da aba
dele; o catalogo abre no endereco do blog */
var idxBlog = (temaEspecifico && typeof indiceDoTema === 'function') ? indiceDoTema(temaAtivo) : -1;
if (idxBlog >= 0 && window.__sincronizarEnderecoTema){
if (deHistorico) window.__temaSemPush = true;
window.__sincronizarEnderecoTema(idxBlog, !deHistorico);
window.__temaSemPush = false;
} else {
document.title = 'Blog, O olhar da Psi | Vitória Ribeiro, Psicóloga Online';
try {
if (deHistorico || window.location.hash === '#blog') history.replaceState(null, '', '#blog');
else history.pushState(null, '', '#blog');
} catch(e){}
}
}
function showPrivacidade(deHistorico){
if (!viewPriv) return;
if (!viewHome.hidden) homeScroll = window.scrollY || document.documentElement.scrollTop || 0;
viewHome.hidden = true;
viewBlog.hidden = true;
if (viewArtigos) viewArtigos.hidden = true;
if (viewArtigo) viewArtigo.hidden = true;
if (viewDep) viewDep.hidden = true;
restaurarMeta();
viewPriv.hidden = false;
document.body.classList.remove('blog-view');
if (window.__tituloDoSite) document.title = 'Política de Privacidade, Vitória Ribeiro, Psicóloga Online';
window.scrollTo(0, 0);
try {
if (deHistorico) history.replaceState(null, '', '#privacidade');
else if (window.location.hash !== '#privacidade') history.pushState(null, '', '#privacidade');
} catch(e){}
}
function showHome(anchor, deHistorico){
viewBlog.hidden = true;
if (viewPriv) viewPriv.hidden = true;
if (viewArtigos) viewArtigos.hidden = true;
if (viewArtigo) viewArtigo.hidden = true;
if (viewDep) viewDep.hidden = true;
restaurarMeta();
viewHome.hidden = false;
document.body.classList.remove('blog-view');
/* de volta à página inicial, o título da aba volta a ser o do site */
if (window.__tituloDoSite) document.title = window.__tituloDoSite;
if (window.__resetSlugTema) window.__resetSlugTema();
var destinoHome = '/' + ((anchor && anchor !== '#inicio') ? anchor : '');
try {
var atualHome = window.location.pathname + window.location.hash;
if (deHistorico || atualHome === destinoHome) history.replaceState(null, '', destinoHome);
else history.pushState(null, '', destinoHome);
} catch(e){}
if (anchor && anchor !== '#inicio'){
var el = document.querySelector(anchor);
if (el){ el.scrollIntoView(); return; }
}
if (!anchor){
/* voltar do blog: retorna ao ponto da página inicial onde ela estava */
window.scrollTo(0, homeScroll || 0);
return;
}
window.scrollTo(0, 0);
}
function showArtigos(deHistorico){
if (!viewArtigos) return;
if (!viewHome.hidden) homeScroll = window.scrollY || document.documentElement.scrollTop || 0;
viewHome.hidden = true;
viewBlog.hidden = true;
if (viewPriv) viewPriv.hidden = true;
if (viewArtigo) viewArtigo.hidden = true;
if (viewDep) viewDep.hidden = true;
restaurarMeta();
viewArtigos.hidden = false;
document.body.classList.remove('blog-view');
document.title = 'Artigos | Vitória Ribeiro, Psicóloga Online';
window.scrollTo(0, 0);
try {
if (deHistorico) history.replaceState(null, '', '#artigos');
else if (window.location.hash !== '#artigos') history.pushState(null, '', '#artigos');
} catch(e){}
}
function showArtigo(slug, deHistorico){
if (!viewArtigo || !window.__montarArtigo) return false;
if (!window.__montarArtigo(slug)) return false;
if (!viewHome.hidden) homeScroll = window.scrollY || document.documentElement.scrollTop || 0;
viewHome.hidden = true;
viewBlog.hidden = true;
if (viewPriv) viewPriv.hidden = true;
if (viewArtigos) viewArtigos.hidden = true;
if (viewDep) viewDep.hidden = true;
restaurarMeta();
viewArtigo.hidden = false;
document.body.classList.remove('blog-view');
/* ida imediata ao topo do artigo: com a rolagem suave da pagina,
quem tocava no cartao la embaixo do blog via a tela deslizar e
parecia que nao tinha ido para o artigo */
try { window.scrollTo({ top: 0, left: 0, behavior: 'instant' }); }
catch(e){ window.scrollTo(0, 0); }
try {
if (deHistorico) history.replaceState(null, '', '#artigo/' + slug);
else if (window.location.hash !== '#artigo/' + slug) history.pushState(null, '', '#artigo/' + slug);
} catch(e){}
return true;
}
function showDependencia(deHistorico){
if (!viewDep) return;
if (!viewHome.hidden) homeScroll = window.scrollY || document.documentElement.scrollTop || 0;
viewHome.hidden = true;
viewBlog.hidden = true;
if (viewPriv) viewPriv.hidden = true;
if (viewArtigos) viewArtigos.hidden = true;
if (viewArtigo) viewArtigo.hidden = true;
viewDep.hidden = false;
document.body.classList.remove('blog-view');
document.title = TITULO_DEP;
if (metaDescEl) metaDescEl.setAttribute('content', DESC_DEP);
window.scrollTo(0, 0);
try {
if (deHistorico) history.replaceState(null, '', '/psicologa-dependencia-emocional/');
else if (!ehPaginaDependencia()) history.pushState(null, '', '/psicologa-dependencia-emocional/');
} catch(e){}
}
/* links para a pagina definitiva (rodape e pagina do artigo 1):
abrem a vista sem sair do site; o endereco limpo entra no historico */
document.addEventListener('click', function(e){
var alvo = e.target;
var a = (alvo && alvo.closest) ? alvo.closest('a[href="/psicologa-dependencia-emocional/"]') : null;
if (a){ e.preventDefault(); showDependencia(); }
});
/* conversao: todo clique em link de WhatsApp vira evento no dataLayer,
para o GTM/GA4 medir quantas visitantes chamam pelo site */
document.addEventListener('click', function(e){
var a = (e.target && e.target.closest) ? e.target.closest('a[href*="wa.me/"]') : null;
if (!a) return;
window.dataLayer = window.dataLayer || [];
window.dataLayer.push({ event: 'clique_whatsapp', origem: (a.textContent || '').trim().replace(/\s+/g,' ').slice(0,80), pagina: window.location.pathname + window.location.hash });
});
document.querySelectorAll('a[href="#artigos"]').forEach(function(a){
a.addEventListener('click', function(e){ e.preventDefault(); showArtigos(); });
});
document.querySelectorAll('a[href^="#artigo/"]').forEach(function(a){
a.addEventListener('click', function(e){
var slugArt = a.getAttribute('href').replace('#artigo/', '');
if (showArtigo(slugArt)) e.preventDefault();
});
});
/* artigos relacionados do tema: os cartoes nascem a cada troca de
tema, entao o clique e ouvido no bloco, nao em cada link */
var temaArtigosBox = document.getElementById('temaArtigos');
if (temaArtigosBox){
temaArtigosBox.addEventListener('click', function(e){
var a = (e.target && e.target.closest) ? e.target.closest('a[href^="#artigo/"]') : null;
if (!a) return;
var slugRel = a.getAttribute('href').replace('#artigo/', '');
if (showArtigo(slugRel)) e.preventDefault();
});
}
/* o cartao inteiro do artigo abre o artigo, nao so o botao Ler
artigo: tocar na imagem, no titulo ou no texto do cartao, tanto
nos artigos relacionados do blog quanto na pagina de artigos,
leva para o artigo. Botao de curtir e o proprio link seguem com
o comportamento deles, e um arrastar para o lado (slide do
celular ou paginacao dos artigos) nao vira clique. */
var toqueCartao = null;
document.addEventListener('pointerdown', function(e){
toqueCartao = { x: e.clientX, y: e.clientY };
}, true);
document.addEventListener('click', function(e){
if (!e.target || !e.target.closest) return;
if (e.target.closest('a, button')) return;
var card = e.target.closest('.artigo-card-item');
if (!card) return;
if (toqueCartao && (Math.abs(e.clientX - toqueCartao.x) > 12 || Math.abs(e.clientY - toqueCartao.y) > 12)) return;
var link = card.querySelector('a[href^="#artigo/"]');
if (!link) return;
var slugCard = link.getAttribute('href').replace('#artigo/', '');
if (showArtigo(slugCard)){
e.preventDefault();
if (window.__registrarVisualizacaoArtigo) window.__registrarVisualizacaoArtigo(slugCard);
}
});
/* fim do artigo: o link das perguntas abre o blog ja no tema do
artigo e desce ate as perguntas dele, sem sair do site. O href
continua sendo o endereco /tema/<slug>, para o link valer
tambem fora daqui. */
document.addEventListener('click', function(e){
var a = (e.target && e.target.closest) ? e.target.closest('a[data-tema-blog]') : null;
if (!a) return;
e.preventDefault();
var slugTemaArtigo = a.getAttribute('data-tema-blog');
var idxTemaArtigo = (window.__indiceDoSlugTema) ? window.__indiceDoSlugTema(slugTemaArtigo) : -1;
var temaArtigo = (idxTemaArtigo >= 0 && typeof temaDoSlide === 'function') ? temaDoSlide(idxTemaArtigo) : undefined;
showBlog(temaArtigo);
var alvoPerguntas = document.getElementById('qGrid');
if (alvoPerguntas){
var redArtigo = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
window.setTimeout(function(){ alvoPerguntas.scrollIntoView({ behavior: redArtigo ? 'auto' : 'smooth', block: 'start' }); }, 120);
}
});
document.querySelectorAll('a[href="#perguntas"]').forEach(function(a){
a.addEventListener('click', function(e){
e.preventDefault();
var t = a.getAttribute('data-tema');
showBlog(t === null ? undefined : ((t === 'dep' || t.indexOf('deep:') === 0) ? t : parseInt(t, 10)));
});
});
document.querySelectorAll('[data-home]').forEach(function(b){
b.addEventListener('click', function(){ showHome(); });
});
function rolarParaBlog(el){
if (!el) return;
var red = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
window.setTimeout(function(){ el.scrollIntoView({ behavior: red ? 'auto' : 'smooth', block: 'start' }); }, 40);
}
document.querySelectorAll('[data-temas]').forEach(function(b){
b.addEventListener('click', function(){ if (window.__toggleTemasPanel) window.__toggleTemasPanel(); });
});
document.querySelectorAll('[data-carrossel]').forEach(function(b){
b.addEventListener('click', function(){ rolarParaBlog(document.getElementById('nfCatalog') || document.getElementById('perguntas')); });
});
document.querySelectorAll('a[href^="#"]').forEach(function(a){
var href = a.getAttribute('href');
if (href === '#perguntas' || href === '#' || href === '#artigos' || href.indexOf('#artigo/') === 0 || a.hasAttribute('data-alvo')) return;
a.addEventListener('click', function(e){
if (href === '#privacidade'){ e.preventDefault(); showPrivacidade(); return; }
if (!viewBlog.hidden || (viewPriv && !viewPriv.hidden) || (viewArtigos && !viewArtigos.hidden) || (viewArtigo && !viewArtigo.hidden) || (viewDep && !viewDep.hidden)){ e.preventDefault(); showHome(href); }
});
});
/* abertura direta por um endereço de tema (/tema/<slug>): o blog
abre direto naquele tema, com as perguntas dele embaixo, sem
passar pela página inicial. Vale para links copiados e enviados,
por exemplo pelo WhatsApp. */
var slugInicial = window.__slugDaUrlTema ? window.__slugDaUrlTema() : null;
var idxInicial = (slugInicial && window.__indiceDoSlugTema) ? window.__indiceDoSlugTema(slugInicial) : -1;
/* abertura direta pelo endereco limpo /psicologa-dependencia-emocional/ */
if (ehPaginaDependencia()){ showDependencia(true); }
else if (idxInicial >= 0){
var temaInicial = (typeof temaDoSlide === 'function') ? temaDoSlide(idxInicial) : undefined;
showBlog(temaInicial, true);
}
else if (window.location.hash === '#privacidade'){ showPrivacidade(true); }
else if (window.location.hash === '#artigos'){ showArtigos(true); }
else if (window.location.hash.indexOf('#artigo/') === 0){ if (!showArtigo(window.location.hash.replace('#artigo/', ''), true)) showArtigos(true); }
else if (window.location.hash === '#perguntas' || window.location.hash === '#blog'){ showBlog(undefined, true); }
else if (window.location.hash === '#temas200'){ showBlog(undefined, true); if (window.__abrirTemasPanel) window.__abrirTemasPanel(); }
else if (window.location.hash === '#blogCarrossel'){ showBlog(undefined, true); rolarParaBlog(document.getElementById('nfCatalog')); }
/* botão voltar/avançar do navegador: o endereço manda. Se a entrada
do histórico é um tema, o blog mostra esse tema; se é a página
inicial, volta para ela. Endereço e título da aba andam juntos,
sem criar entradas novas no histórico. */
window.addEventListener('popstate', function(){
if (ehPaginaDependencia()){ showDependencia(true); return; }
var slugPop = window.__slugDaUrlTema ? window.__slugDaUrlTema() : null;
var idxPop = (slugPop && window.__indiceDoSlugTema) ? window.__indiceDoSlugTema(slugPop) : -1;
if (idxPop >= 0){
window.__temaSemPush = true;
if (viewBlog.hidden){
var temaPop = (typeof temaDoSlide === 'function') ? temaDoSlide(idxPop) : undefined;
showBlog(temaPop, true);
} else {
if (typeof irParaSlide === 'function') irParaSlide(idxPop, true);
if (window.__sincronizarEnderecoTema) window.__sincronizarEnderecoTema(idxPop, false);
}
window.__temaSemPush = false;
return;
}
if (window.location.hash === '#privacidade'){ showPrivacidade(true); return; }
if (window.location.hash === '#artigos'){ showArtigos(true); return; }
if (window.location.hash === '#blog' || window.location.hash === '#perguntas'){ showBlog(undefined, true); return; }
if (window.location.hash.indexOf('#artigo/') === 0){ showArtigo(window.location.hash.replace('#artigo/', ''), true); return; }
if (!viewBlog.hidden || (viewPriv && !viewPriv.hidden) || (viewArtigos && !viewArtigos.hidden) || (viewArtigo && !viewArtigo.hidden) || (viewDep && !viewDep.hidden)){ showHome(undefined, true); }
else {
if (window.__tituloDoSite) document.title = window.__tituloDoSite;
if (window.__resetSlugTema) window.__resetSlugTema();
}
});
/* card debaixo da foto: expande com Conhecer mais e recolhe com Ver menos */
var cm = document.getElementById('conhecerMais');
var noteMore = document.getElementById('noteMore');
if (cm && noteMore){
cm.addEventListener('click', function(){
var willOpen = noteMore.hidden;
noteMore.hidden = !willOpen;
cm.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
cm.innerHTML = willOpen
? 'Ver menos <span aria-hidden="true">↑</span>'
: 'Conhecer mais sobre mim <span aria-hidden="true">→</span>';
});
}
/* card Outros: expandir a lista de temas */
var ob = document.getElementById('outrosBtn');
var om = document.getElementById('outrosMore');
if (ob && om){
ob.addEventListener('click', function(){
var open = om.hidden;
om.hidden = !open;
ob.setAttribute('aria-expanded', open ? 'true' : 'false');
ob.querySelector('span').textContent = open ? 'Fechar os temas' : 'Ver mais temas';
});
}
})();