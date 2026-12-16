/* ---------- artigos: paginas de 6 cartoes no desktop e 1 no celular, com bolinhas e arrastar
para o lado. A pagina vizinha aparece um pouco na lateral, menor e
mais apagada. Com texto na busca, a paginacao sai de cena e todos
os resultados aparecem juntos; limpou a busca, a paginacao volta. */
(function(){
var pager = document.getElementById('artigosPager');
var viewport = document.getElementById('artigosViewport');
var track = document.getElementById('artigosGrid');
var dotsBox = document.getElementById('artigosDots');
var input = document.getElementById('artigosSearchInput');
if (!pager || !viewport || !track || !dotsBox) return;
var GAP = 18;
var cards = Array.prototype.slice.call(track.querySelectorAll('.artigo-card-item'));
if (!cards.length) return;
/* celular: 1 artigo por vez, deslizando; desktop: 6 (3x2) como antes */
var mqCelular = window.matchMedia('(max-width: 620px)');
function porPagina(){ return mqCelular.matches ? 1 : 6; }
var porPaginaAtual = porPagina();
var pages = [];
var dots = [];
var idx = 0;
var searching = false;
var ro = null;
function observarPaginas(){
if (!ro) return;
ro.disconnect();
pages.forEach(function(pg){ ro.observe(pg); });
}
function montarPaginas(primeiroCard){
porPaginaAtual = porPagina();
pages.forEach(function(pg){ if (pg.parentNode) pg.parentNode.removeChild(pg); });
pages = [];
for (var i = 0; i < cards.length; i += porPaginaAtual){
var page = document.createElement('div');
page.className = 'artigos-page';
for (var j = i; j < Math.min(i + porPaginaAtual, cards.length); j++) page.appendChild(cards[j]);
track.appendChild(page);
pages.push(page);
}
dotsBox.innerHTML = '';
dots = pages.map(function(pg, p){
var b = document.createElement('button');
b.type = 'button';
b.setAttribute('aria-label', 'Página ' + (p + 1) + ' de ' + pages.length + ' dos artigos');
b.addEventListener('click', function(){ goTo(p); });
dotsBox.appendChild(b);
return b;
});
idx = Math.max(0, Math.min(pages.length - 1, Math.floor((primeiroCard || 0) / porPaginaAtual)));
observarPaginas();
}
function remontarSeMudou(){
if (porPagina() === porPaginaAtual) return;
montarPaginas(idx * porPaginaAtual);
apply(false);
}
montarPaginas(0);
function step(){ return pages[0].offsetWidth + GAP; }
function apply(anim){
if (searching) return;
if (!anim){
track.style.transition = 'none';
pages.forEach(function(pg){ pg.style.transition = 'none'; });
}
track.style.transform = 'translateX(' + (-idx * step()) + 'px)';
pages.forEach(function(pg, p){ pg.classList.toggle('on', p === idx); });
dots.forEach(function(d, p){
d.classList.toggle('on', p === idx);
if (p === idx) d.setAttribute('aria-current', 'true');
else d.removeAttribute('aria-current');
});
if (pages[idx].offsetHeight) viewport.style.height = pages[idx].offsetHeight + 'px';
if (!anim){
void track.offsetWidth;
track.style.transition = '';
pages.forEach(function(pg){ pg.style.transition = ''; });
}
}
function goTo(p){
idx = Math.max(0, Math.min(pages.length - 1, p));
apply(true);
}
/* arrastar: toque no celular e mouse no computador. So vira
arrastar de verdade com um gesto horizontal claro e intencional:
a pagina so troca com pelo menos 50 px na horizontal e com o
movimento horizontal pelo menos 2 vezes o vertical. Toque
simples ou movimento pequeno nao troca de pagina nem impede o
clique no cartao, e a rolagem vertical fica com a pagina. */
var drag = null;
var moved = false;
var TRAVA = 12;   /* px de movimento para reconhecer a intencao de arrastar */
var LIMITE = 50;  /* px minimos na horizontal para trocar de pagina */
viewport.addEventListener('pointerdown', function(e){
if (searching) return;
if (e.pointerType === 'mouse' && e.button !== 0) return;
drag = { x: e.clientX, y: e.clientY, base: -idx * step(), ativo: false };
moved = false;
});
window.addEventListener('pointermove', function(e){
if (!drag) return;
var dx = e.clientX - drag.x;
var dy = e.clientY - drag.y;
if (!drag.ativo){
if (Math.abs(dy) > TRAVA && Math.abs(dy) >= Math.abs(dx)){
/* gesto vertical: e a rolagem da pagina, o carrossel nao mexe */
drag = null;
return;
}
if (Math.abs(dx) <= TRAVA || Math.abs(dx) <= Math.abs(dy)) return;
drag.ativo = true;
moved = true;
viewport.classList.add('dragging');
}
track.style.transform = 'translateX(' + (drag.base + dx) + 'px)';
});
function endDrag(e){
if (!drag) return;
var dx = (e && typeof e.clientX === 'number') ? e.clientX - drag.x : 0;
var dy = (e && typeof e.clientY === 'number') ? e.clientY - drag.y : 0;
var ativo = drag.ativo;
drag = null;
viewport.classList.remove('dragging');
if (ativo && Math.abs(dx) >= LIMITE && Math.abs(dx) >= 2 * Math.abs(dy)){
if (dx < 0) goTo(idx + 1);
else goTo(idx - 1);
}
else goTo(idx);
if (moved) setTimeout(function(){ moved = false; }, 120);
}
window.addEventListener('pointerup', endDrag);
window.addEventListener('pointercancel', endDrag);
viewport.addEventListener('click', function(e){
if (moved){ e.preventDefault(); e.stopPropagation(); moved = false; }
}, true);
viewport.addEventListener('dragstart', function(e){ e.preventDefault(); });
/* busca: com texto, mostra tudo junto; sem texto, volta a paginacao.
Este ouvinte roda depois do filtro da busca, que ja mostrou ou
escondeu cada cartao. */
function syncSearch(){
var has = !!(input && input.value.replace(/\s+/g, '').length);
if (has === searching){ if (!has) apply(false); return; }
searching = has;
pager.classList.toggle('searching', searching);
if (!searching) apply(false);
}
if (input) input.addEventListener('input', syncSearch);
/* a vista de artigos abre escondida: recalcula quando ela aparece,
quando a janela muda de tamanho e quando as imagens carregam */
if ('ResizeObserver' in window){
ro = new ResizeObserver(function(){ if (!searching) apply(false); });
observarPaginas();
}
if (mqCelular.addEventListener) mqCelular.addEventListener('change', remontarSeMudou);
else if (mqCelular.addListener) mqCelular.addListener(remontarSeMudou);
window.addEventListener('resize', function(){ remontarSeMudou(); apply(false); });
window.addEventListener('load', function(){ apply(false); });
apply(false);
})();