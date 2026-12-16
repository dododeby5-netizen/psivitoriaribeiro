/* ---------- blog em catalogo: fileiras por categoria ----------
A pagina do blog vira um catalogo no estilo das plataformas de
streaming: um destaque no topo, uma fileira de cards para cada
categoria e o tema aberto com as perguntas dele. Os 324 cards
continuam os mesmos (17 principais, 306 para ir a fundo e o de
Tendencias), com os mesmos enderecos /tema/<slug> e o mesmo
progresso salvo. O que muda e a organizacao: os 15 pilares
antigos viram 10 categorias na linguagem de quem chega, sem
duplicar sexualidade, trabalho nem terapia, e cada tema
principal entra na categoria dele, abrindo a fileira. */
(function(){
if (typeof bcSlides === 'undefined' || !bcSlides.length) return;
var catalogo = document.getElementById('nfCatalog');
var rowsBox = document.getElementById('nfRows');
var chipsBox = document.getElementById('nfChips');
if (!catalogo || !rowsBox || !chipsBox) return;
/* Ranking das fileiras (pedido de 11/12/2026): primeiro o tema
principal, dependência emocional, depois os temas mais
pesquisados, ansiedade e depressão, e as demais categorias
mantêm a ordem que tinham. */
var CATEGORIAS = [
{ id: 'dependencia', nome: 'Dependência emocional e relacionamentos', chamada: 'Quando amar começa a custar a sua paz, o seu sono e a sua autoestima.',
principais: ['0', '1', '6', '10', '7', '2', '8'], pilares: [1] },
{ id: 'ansiedade', nome: 'Ansiedade, crises e sono', chamada: 'Peito apertado, mente que não desliga e noites em claro.',
principais: ['13', '12'], pilares: [2] },
{ id: 'depressao', nome: 'Depressão, traumas e recomeços', chamada: 'Desânimo, vazio, traumas antigos e a vontade de recomeçar.',
principais: ['dep', '14'], pilares: [6] },
{ id: 'celular', nome: 'Amor nos tempos do celular', chamada: 'Ghosting, love bombing, visualizou e não respondeu: o amor de hoje passa pela tela.',
principais: [], pilares: [8] },
{ id: 'autoestima', nome: 'Autoestima, comparação e redes sociais', chamada: 'Comparação, aprovação e a sensação de nunca ser boa o suficiente.',
principais: ['4', '9', '5', '3'], pilares: [4, 9], extras: ['deep:tendencias-0'] },
{ id: 'sexualidade', nome: 'Sexualidade, corpo e intimidade', chamada: 'Desejo, prazer, vergonha e um corpo que muda, sem tabu e sem culpa.',
principais: ['15'], pilares: [3, 12] },
{ id: 'maternidade', nome: 'Maternidade e família', chamada: 'Culpa materna, exaustão e as feridas que vêm da família.',
principais: [], pilares: [5] },
{ id: 'trabalho', nome: 'Trabalho, carreira e dinheiro', chamada: 'Chefe difícil, esgotamento, dinheiro e o medo de ficar para trás.',
principais: [], pilares: [7, 11] },
{ id: 'tdah', nome: 'TDAH e neurodivergência', chamada: 'Mente acelerada, mil começos e a dúvida: será que é TDAH?',
principais: ['11'], pilares: [10] },
{ id: 'terapia', nome: 'Começar a terapia', chamada: 'Valor, formato, sigilo e o medo do primeiro passo, respondidos sem rodeio.',
principais: [], pilares: [0, 13] }
];
function reduzMovimento(){ return window.matchMedia('(prefers-reduced-motion: reduce)').matches; }
function valorDoSlide(idx){ return bcSlides[idx].getAttribute('data-tema'); }
function indiceDoValor(v){
for (var i = 0; i < bcSlides.length; i++){ if (valorDoSlide(i) === v) return i; }
return -1;
}
function categoriaPorId(id){
for (var i = 0; i < CATEGORIAS.length; i++){
if (CATEGORIAS[i].id === id) return CATEGORIAS[i];
}
return CATEGORIAS[0];
}
function categoriaDoSlide(idx){
var v = valorDoSlide(idx);
if (v === 'deep:tendencias-0') return categoriaPorId('autoestima');
if (v && v.indexOf('deep:') === 0){
var t = (typeof mapaDeep !== 'undefined') ? mapaDeep[v.slice(5)] : null;
if (!t) return categoriaPorId('dependencia');
for (var i = 0; i < CATEGORIAS.length; i++){
if (CATEGORIAS[i].pilares && CATEGORIAS[i].pilares.indexOf(t.pilar) !== -1) return CATEGORIAS[i];
}
return categoriaPorId('dependencia');
}
for (var j = 0; j < CATEGORIAS.length; j++){
if (CATEGORIAS[j].principais && CATEGORIAS[j].principais.indexOf(v) !== -1) return CATEGORIAS[j];
}
return categoriaPorId('dependencia');
}
function slidesDaCategoria(cat){
var lista = [];
cat.principais.forEach(function(v){ var i = indiceDoValor(v); if (i >= 0) lista.push(i); });
if (typeof TEMAS200 !== 'undefined'){
cat.pilares.forEach(function(pi){
TEMAS200.forEach(function(t){
if (t.pilar === pi){
var i = indiceDoValor('deep:' + t.id);
if (i >= 0) lista.push(i);
}
});
});
}
(cat.extras || []).forEach(function(v){ var i = indiceDoValor(v); if (i >= 0) lista.push(i); });
return lista;
}
function perguntasDoSlide(idx){
var v = valorDoSlide(idx);
if (v === 'dep') return (typeof TEMAS !== 'undefined' && TEMAS[9]) ? TEMAS[9].perguntas.length : 0;
if (v && v.indexOf('deep:') === 0) return window.__deepCount ? window.__deepCount(v) : 0;
var ti = parseInt(v, 10);
return (typeof TEMAS !== 'undefined' && TEMAS[ti]) ? TEMAS[ti].perguntas.length : 0;
}
function progressoDoSlide(idx){
var v = valorDoSlide(idx), total = perguntasDoSlide(idx), feitas = 0;
if (v && v.indexOf('deep:') === 0){
var t = (typeof mapaDeep !== 'undefined') ? mapaDeep[v.slice(5)] : null;
if (t && typeof statsT200 === 'function') feitas = statsT200(t).length;
} else if (typeof statsTema === 'function'){
feitas = statsTema(v === 'dep' ? 9 : parseInt(v, 10)).feitas.length;
}
return { feitas: feitas, total: total };
}
var slugs = (window.__slugsDosTemas) ? window.__slugsDosTemas() : [];
function cartao(idx, opcoes){
opcoes = opcoes || {};
var slide = bcSlides[idx];
var nome = slide.getAttribute('data-nome') || '';
var imgSlide = slide.querySelector('.bc-media img');
var v = valorDoSlide(idx);
var principal = !(v && v.indexOf('deep:') === 0);
var nPerg = perguntasDoSlide(idx);
var prog = progressoDoSlide(idx);
var a = document.createElement('a');
a.className = 'nf-card';
a.href = '/tema/' + (slugs[idx] || '');
a.setAttribute('aria-label', 'Ver o tema ' + nome + ', ' + nPerg + ' perguntas');
var media = document.createElement('span'); media.className = 'nf-card-media';
var img = document.createElement('img');
img.loading = 'eager'; img.decoding = 'async';
try { img.fetchPriority = opcoes.eager ? 'low' : 'low'; } catch(e){}
img.alt = ''; img.setAttribute('aria-hidden', 'true');
img.src = imgSlide ? (imgSlide.getAttribute('src') || imgSlide.getAttribute('data-src') || '') : '';
media.appendChild(img);
if (opcoes.badge){
var badge = document.createElement('span');
badge.className = 'nf-badge' + (opcoes.badgeSage ? ' sage' : '');
badge.textContent = opcoes.badge;
media.appendChild(badge);
} else if (principal){
var b2 = document.createElement('span'); b2.className = 'nf-badge'; b2.textContent = 'Tema principal';
media.appendChild(b2);
}
if (prog.feitas > 0 && prog.total > 0){
var barra = document.createElement('span'); barra.className = 'nf-card-progress';
var fill = document.createElement('i');
fill.style.width = Math.min(100, prog.feitas / prog.total * 100) + '%';
barra.appendChild(fill); media.appendChild(barra);
}
a.appendChild(media);
var body = document.createElement('span'); body.className = 'nf-card-body';
var titulo = document.createElement('span'); titulo.className = 'nf-card-title'; titulo.textContent = nome;
body.appendChild(titulo);
var meta = document.createElement('span'); meta.className = 'nf-card-meta';
if (prog.feitas > 0 && prog.total > 0){
meta.innerHTML = '<b>Você já refletiu sobre ' + prog.feitas + ' de ' + prog.total + '</b> · ' + nPerg + ' perguntas';
} else if (opcoes.metaCategoria){
meta.textContent = categoriaDoSlide(idx).nome + ' · ' + nPerg + ' perguntas';
} else {
meta.textContent = nPerg + ' perguntas para refletir';
}
body.appendChild(meta);
a.appendChild(body);
a.addEventListener('click', function(e){
e.preventDefault();
abrirTema(idx);
});
return a;
}
var observadorFileiras = ('IntersectionObserver' in window) ? new IntersectionObserver(function(entradas){
entradas.forEach(function(en){
if (en.isIntersecting && en.target.__montarCards) en.target.__montarCards();
});
}, { rootMargin: '700px 0px' }) : null;
function montarFileira(cat, slides, opcoes){
opcoes = opcoes || {};
var sec = document.createElement('section');
sec.className = 'nf-row';
sec.id = 'nf-cat-' + cat.id;
sec.setAttribute('aria-label', cat.nome);
var head = document.createElement('div'); head.className = 'nf-row-head';
var txt = document.createElement('div'); txt.className = 'nf-row-head-txt';
var h = document.createElement('h2');
h.appendChild(document.createTextNode(cat.nome));
var cnt = document.createElement('span'); cnt.className = 'nf-row-count';
cnt.textContent = slides.length + (slides.length === 1 ? ' tema' : ' temas');
h.appendChild(cnt);
txt.appendChild(h);
if (cat.chamada){
var p = document.createElement('p'); p.className = 'nf-row-chamada'; p.textContent = cat.chamada;
txt.appendChild(p);
}
head.appendChild(txt);
var nav = document.createElement('div'); nav.className = 'nf-row-nav';
var track = document.createElement('div'); track.className = 'nf-track paginada nf-track-espera';
var montada = false;
var POR_PAGINA = 4;
var pagina = 0;
var totalPaginas = Math.max(1, Math.ceil(slides.length / POR_PAGINA));
var botoesPagina = [];
var rotuloPagina = null;
function atualizarNavPagina(){
if (botoesPagina[0]) botoesPagina[0].disabled = pagina <= 0;
if (botoesPagina[1]) botoesPagina[1].disabled = pagina >= totalPaginas - 1;
if (rotuloPagina) rotuloPagina.textContent = slides.length > POR_PAGINA
? (pagina * POR_PAGINA + 1) + '–' + Math.min(slides.length, (pagina + 1) * POR_PAGINA) + ' de ' + slides.length
: '';
}
function renderPagina(){
track.innerHTML = '';
slides.slice(pagina * POR_PAGINA, (pagina + 1) * POR_PAGINA).forEach(function(idx){
track.appendChild(cartao(idx, {
badge: valorDoSlide(idx) === 'deep:tendencias-0' ? 'Tendência' : null,
badgeSage: true,
metaCategoria: !!opcoes.metaCategoria,
eager: true
}));
});
atualizarNavPagina();
}
sec.__montarCards = function(){
if (montada) return;
montada = true;
if (observadorFileiras) observadorFileiras.unobserve(sec);
track.classList.remove('nf-track-espera');
renderPagina();
};
sec.__desobservar = function(){ if (observadorFileiras) observadorFileiras.unobserve(sec); };
if (observadorFileiras) observadorFileiras.observe(sec);
else sec.__montarCards();
if (slides.length > POR_PAGINA){
rotuloPagina = document.createElement('span');
rotuloPagina.className = 'nf-row-pagina';
rotuloPagina.setAttribute('aria-live', 'polite');
nav.appendChild(rotuloPagina);
[['Cards anteriores', 'M15 5l-7 7 7 7', -1], ['Próximos cards', 'M9 5l7 7-7 7', 1]].forEach(function(cfg){
var b = document.createElement('button');
b.type = 'button'; b.className = 'nf-row-arrow';
b.setAttribute('aria-label', cfg[0] + ' de ' + cat.nome);
b.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + cfg[1] + '"/></svg>';
b.addEventListener('click', function(){
sec.__montarCards();
var nova = Math.min(totalPaginas - 1, Math.max(0, pagina + cfg[2]));
if (nova !== pagina){ pagina = nova; renderPagina(); }
});
botoesPagina.push(b);
nav.appendChild(b);
});
atualizarNavPagina();
}
head.appendChild(nav);
sec.appendChild(head);
sec.appendChild(track);
/* arrastar a fileira com o mouse nao vira clique no card */
var inicioArrasto = null;
track.addEventListener('pointerdown', function(e){ inicioArrasto = { x: e.clientX, y: e.clientY }; }, true);
track.addEventListener('click', function(e){
if (inicioArrasto && Math.abs(e.clientX - inicioArrasto.x) > 10){
e.preventDefault(); e.stopPropagation();
}
inicioArrasto = null;
}, true);
return sec;
}
var continuarSec = null;
function montarContinuar(){
var comecados = [];
bcSlides.forEach(function(s, idx){
var prog = progressoDoSlide(idx);
if (prog.feitas > 0 && prog.total > 0 && prog.feitas < prog.total) comecados.push(idx);
});
if (continuarSec){ if (continuarSec.__desobservar) continuarSec.__desobservar(); continuarSec.remove(); continuarSec = null; }
if (!comecados.length) return;
continuarSec = montarFileira(
{ id: 'continuar', nome: 'Continuar refletindo', chamada: 'Temas que você já começou, no ponto em que você parou.' },
comecados, { semVerTodos: true, metaCategoria: true }
);
/* depois das tres fileiras do ranking: dependencia, ansiedade
e depressao abrem o catalogo sem interrupcao */
var terceira = document.getElementById('nf-cat-depressao');
if (terceira && terceira.nextSibling) rowsBox.insertBefore(continuarSec, terceira.nextSibling);
else rowsBox.appendChild(continuarSec);
}
CATEGORIAS.forEach(function(cat){
rowsBox.appendChild(montarFileira(cat, slidesDaCategoria(cat), { eagerCards: cat.id === 'dependencia' ? 2 : 0 }));
var chip = document.createElement('button');
chip.type = 'button'; chip.className = 'nf-chip'; chip.textContent = cat.nome;
chip.addEventListener('click', function(){ irParaCategoria(cat.id); });
chipsBox.appendChild(chip);
});
montarContinuar();
/* painel Categorias: os chips antigos de pilar viram as categorias */
var tpDeep = document.getElementById('tpChipsDeep');
if (tpDeep){
tpDeep.innerHTML = '';
CATEGORIAS.forEach(function(cat){
var b = document.createElement('button');
b.type = 'button'; b.className = 'chip tp-chip';
b.appendChild(document.createTextNode(cat.nome + ' '));
var cnt = document.createElement('span'); cnt.className = 'cnt';
cnt.textContent = String(slidesDaCategoria(cat).length);
b.appendChild(cnt);
b.addEventListener('click', function(){
var painel = document.getElementById('temasPanel');
if (painel) painel.hidden = true;
document.querySelectorAll('[data-temas]').forEach(function(x){ x.setAttribute('aria-expanded', 'false'); x.classList.remove('on'); });
mostrarCatalogo(true);
irParaCategoria(cat.id);
});
tpDeep.appendChild(b);
});
}
function irParaCategoria(id){
var sec = document.getElementById('nf-cat-' + id);
if (sec && sec.__montarCards) sec.__montarCards();
if (sec) sec.scrollIntoView({ behavior: reduzMovimento() ? 'auto' : 'smooth', block: 'start' });
}
function montarIrmaos(idx){
var box = document.getElementById('nfIrmaos');
if (!box) return;
var cat = categoriaDoSlide(idx);
var irmaos = slidesDaCategoria(cat).filter(function(i){ return i !== idx; });
if (box.firstElementChild && box.firstElementChild.__desobservar) box.firstElementChild.__desobservar();
box.innerHTML = '';
if (!irmaos.length){ box.hidden = true; return; }
box.hidden = false;
box.appendChild(montarFileira(
{ id: 'irmaos', nome: 'Continue em ' + cat.nome, chamada: 'Outros temas desta categoria, para seguir refletindo.' },
irmaos, { semVerTodos: true }
));
}
function modoTema(idx){
document.body.setAttribute('data-nf-modo', 'tema');
var cat = categoriaDoSlide(idx);
var catBtn = document.getElementById('nfTemaCat');
if (catBtn){
catBtn.textContent = cat.nome;
catBtn.onclick = function(){ mostrarCatalogo(true); irParaCategoria(cat.id); };
}
montarIrmaos(idx);
if (typeof posicionarCarrossel === 'function'){
window.requestAnimationFrame(function(){ posicionarCarrossel(); });
}
}
function abrirTema(idx){
var si = document.getElementById('searchInput');
if (si && si.value){ si.value = ''; }
if (typeof busca !== 'undefined') busca = '';
modoTema(idx);
if (typeof irParaSlide === 'function') irParaSlide(idx, true);
window.scrollTo(0, 0);
}
function mostrarCatalogo(empurrar){
document.body.setAttribute('data-nf-modo', 'catalogo');
montarContinuar();
document.title = 'Blog, O olhar da Psi | Vitória Ribeiro, Psicóloga Online';
if (empurrar){
try { history.pushState(null, '', '#blog'); } catch(e){}
window.scrollTo(0, 0);
}
}
window.__nfModoTema = modoTema;
window.__nfAbrirTema = abrirTema;
window.__nfCatalogo = mostrarCatalogo;
window.__nfIrParaCategoria = irParaCategoria;
var voltar = document.getElementById('nfVoltarCatalogo');
if (voltar) voltar.addEventListener('click', function(){ mostrarCatalogo(true); });
document.querySelectorAll('[data-nf-abrir]').forEach(function(b){
b.addEventListener('click', function(){
var idx = indiceDoValor(b.getAttribute('data-nf-abrir'));
if (idx >= 0) abrirTema(idx);
});
});
document.querySelectorAll('[data-nf-categorias]').forEach(function(b){
b.addEventListener('click', function(){ irParaCategoria('dependencia'); });
});
/* busca de cards: digitando, sai o padrao de fileiras por pilar e
entram os cards de temas que combinam, vindos de todas as
categorias. Casa pelo titulo do card e, se ajudar, pela categoria,
pela descricao e pelas perguntas dentro do tema, mas o resultado
exibido e sempre o card. Limpando o termo, o catalogo volta. */
var buscaCardsBox = document.getElementById('nfBuscaCards');
var buscaContador = document.getElementById('nfBuscaContador');
var buscaVazio = document.getElementById('nfBuscaVazio');
var indiceBuscaCards = null;
function montarIndiceBuscaCards(){
indiceBuscaCards = bcSlides.map(function(slide, idx){
var titulo = slide.getAttribute('data-nome') || '';
var kickEl = slide.querySelector('.bc-kicker');
var pEl = slide.querySelector('.bc-body p');
var v = valorDoSlide(idx);
var perguntas = '';
if (v && v.indexOf('deep:') === 0){
var t = (typeof mapaDeep !== 'undefined') ? mapaDeep[v.slice(5)] : null;
if (t && t.perguntas) perguntas = t.perguntas.map(function(q){ return q.q + ' ' + q.o; }).join(' ');
} else {
var ti = (v === 'dep') ? 9 : parseInt(v, 10);
if (typeof TEMAS !== 'undefined' && TEMAS[ti]) perguntas = TEMAS[ti].perguntas.join(' ');
}
var catNome = '';
try { catNome = categoriaDoSlide(idx).nome; } catch(e){}
var cabeca = titulo + ' ' + catNome + ' ' + (kickEl ? kickEl.textContent : '') + ' ' + (pEl ? pEl.textContent : '');
return { idx: idx, tituloNorm: normalizar(titulo), cabeca: normalizar(cabeca), tudo: normalizar(cabeca + ' ' + perguntas) };
});
}
function renderBuscaCards(termoBruto){
if (!buscaCardsBox) return;
var termo = termoBruto.trim();
var q = normalizar(termo);
if (!q){
buscaCardsBox.innerHTML = '';
if (buscaContador) buscaContador.textContent = '';
if (buscaVazio) buscaVazio.hidden = true;
return;
}
if (!indiceBuscaCards) montarIndiceBuscaCards();
var palavras = q.split(/\s+/).filter(function(w){ return w.length > 0; });
var achados = [];
indiceBuscaCards.forEach(function(it){
var score = -1;
if (it.tituloNorm === q) score = 0;
else if (it.tituloNorm.indexOf(q) === 0) score = 1;
else if (it.tituloNorm.indexOf(q) > -1) score = 2;
else if (palavras.every(function(w){ return it.cabeca.indexOf(w) > -1; })) score = 3;
else if (palavras.every(function(w){ return it.tudo.indexOf(w) > -1; })) score = 4;
if (score > -1) achados.push({ idx: it.idx, score: score });
});
achados.sort(function(a, b){ return (a.score - b.score) || (a.idx - b.idx); });
buscaCardsBox.innerHTML = '';
achados.forEach(function(a){
var c = cartao(a.idx, {
badge: valorDoSlide(a.idx) === 'deep:tendencias-0' ? 'Tendência' : null,
badgeSage: true,
metaCategoria: true
});
var img = c.querySelector('img');
if (img) img.loading = 'lazy';
buscaCardsBox.appendChild(c);
});
if (buscaContador){
buscaContador.textContent = achados.length === 1
? '1 card encontrado para \u201c' + termo + '\u201d'
: achados.length + ' cards encontrados para \u201c' + termo + '\u201d';
}
if (buscaVazio) buscaVazio.hidden = achados.length > 0;
}
var input = document.getElementById('searchInput');
if (input){
input.addEventListener('input', function(){
if (input.value.trim()){
document.body.setAttribute('data-nf-modo', 'busca');
renderBuscaCards(input.value);
} else {
renderBuscaCards('');
if (document.body.getAttribute('data-nf-modo') === 'busca') mostrarCatalogo(false);
}
});
}
var limpar = document.getElementById('nfLimparBusca');
if (limpar && input){
limpar.addEventListener('click', function(){
input.value = '';
input.dispatchEvent(new Event('input', { bubbles: true }));
mostrarCatalogo(false);
input.focus();
});
}
})();