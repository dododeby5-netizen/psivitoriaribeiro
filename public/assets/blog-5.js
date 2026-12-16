/* ---------- blog: sugestoes da busca de temas ----------
Ao digitar no campo de pesquisa, aparece uma lista com os temas dos
324 cards (os 17 principais, os 306 para ir a fundo e o pilar Tendências) que combinam
com o que foi digitado, combinando pelo titulo do tema, pelo pilar
e pelo texto do cartao. Tocar ou clicar em um tema da lista limpa a
busca e leva o carrossel direto para o card dele, com as perguntas
daquele tema logo abaixo. A filtragem das perguntas ao digitar
continua como estava: este script so acrescenta a lista. */
(function(){
var input = document.getElementById('searchInput');
var box = document.getElementById('searchSuggest');
if (!input || !box || typeof bcSlides === 'undefined' || !bcSlides.length) return;
var itens = [];
var resultados = [];
var ativo = -1;
function montarIndice(){
itens = bcSlides.map(function(s, i){
var titulo = s.getAttribute('data-nome') || '';
var kickEl = s.querySelector('.bc-kicker');
var kick = kickEl ? kickEl.textContent : '';
var pEl = s.querySelector('.bc-body p');
var dev = pEl ? pEl.textContent : '';
var meta = kick;
return { idx: i, titulo: titulo, meta: meta, alvo: normalizar(titulo + ' ' + kick + ' ' + dev) };
});
}
montarIndice();
function buscarSugestoes(q){
var palavras = q.split(/\s+/).filter(function(w){ return w.length > 0; });
var achados = [];
itens.forEach(function(it){
var t = normalizar(it.titulo);
var score = -1;
if (t === q) score = 0;
else if (t.indexOf(q) === 0) score = 1;
else if (t.indexOf(q) > -1) score = 2;
else if (palavras.length > 1 && palavras.every(function(w){ return it.alvo.indexOf(w) > -1; })) score = 3;
else if (it.alvo.indexOf(q) > -1) score = 4;
if (score > -1) achados.push({ it: it, score: score });
});
achados.sort(function(a, b){ return (a.score - b.score) || (a.it.idx - b.it.idx); });
return achados.slice(0, 8).map(function(a){ return a.it; });
}
function destacar(titulo, bruto){
var frag = document.createDocumentFragment();
var pos = bruto ? titulo.toLowerCase().indexOf(bruto.toLowerCase()) : -1;
if (pos < 0 || !bruto){ frag.appendChild(document.createTextNode(titulo)); return frag; }
frag.appendChild(document.createTextNode(titulo.slice(0, pos)));
var b = document.createElement('b');
b.textContent = titulo.slice(pos, pos + bruto.length);
frag.appendChild(b);
frag.appendChild(document.createTextNode(titulo.slice(pos + bruto.length)));
return frag;
}
function fecharSugestoes(){
box.hidden = true;
box.innerHTML = '';
resultados = [];
ativo = -1;
input.setAttribute('aria-expanded', 'false');
input.removeAttribute('aria-activedescendant');
}
function marcarAtivo(){
Array.prototype.forEach.call(box.querySelectorAll('.ss-item'), function(el, i){
el.classList.toggle('on', i === ativo);
el.setAttribute('aria-selected', i === ativo ? 'true' : 'false');
if (i === ativo) el.scrollIntoView({ block: 'nearest' });
});
}
function selecionarTema(it){
fecharSugestoes();
input.value = '';
busca = '';
if (window.__nfModoTema) window.__nfModoTema(it.idx);
if (typeof render === 'function') render();
if (typeof irParaSlide === 'function') irParaSlide(it.idx, true);
window.scrollTo(0, 0);
input.blur();
}
function mostrarSugestoes(){
var bruto = input.value.trim();
var q = normalizar(bruto);
if (q.length < 2){ fecharSugestoes(); return; }
if (itens.length !== bcSlides.length) montarIndice();
resultados = buscarSugestoes(q);
box.innerHTML = '';
ativo = -1;
input.removeAttribute('aria-activedescendant');
if (!resultados.length){
var vazio = document.createElement('div');
vazio.className = 'ss-none';
vazio.textContent = 'Nenhum tema com esse termo por aqui. Tente outra palavra, como ciúme, término, medo ou autoestima.';
box.appendChild(vazio);
} else {
resultados.forEach(function(it, i){
var b = document.createElement('button');
b.type = 'button';
b.className = 'ss-item';
b.setAttribute('role', 'option');
b.setAttribute('aria-selected', 'false');
b.id = 'ssItem' + i;
var t = document.createElement('span');
t.className = 'ss-title';
t.appendChild(destacar(it.titulo, bruto));
var m = document.createElement('span');
m.className = 'ss-meta';
m.textContent = it.meta;
b.appendChild(t);
b.appendChild(m);
b.addEventListener('click', function(){ selecionarTema(it); });
box.appendChild(b);
});
}
box.hidden = false;
input.setAttribute('aria-expanded', 'true');
}
input.setAttribute('autocomplete', 'off');
input.setAttribute('aria-expanded', 'false');
input.setAttribute('aria-controls', 'searchSuggest');
input.addEventListener('input', mostrarSugestoes);
input.addEventListener('focus', function(){ if (input.value.trim().length >= 2) mostrarSugestoes(); });
input.addEventListener('keydown', function(e){
if (box.hidden) return;
if (e.key === 'ArrowDown' || e.key === 'ArrowUp'){
if (!resultados.length) return;
e.preventDefault();
var delta = e.key === 'ArrowDown' ? 1 : -1;
ativo = (ativo + delta + resultados.length) % resultados.length;
marcarAtivo();
input.setAttribute('aria-activedescendant', 'ssItem' + ativo);
} else if (e.key === 'Enter'){
if (ativo >= 0 && resultados[ativo]){ e.preventDefault(); selecionarTema(resultados[ativo]); }
} else if (e.key === 'Escape'){
fecharSugestoes();
}
});
document.addEventListener('pointerdown', function(e){
if (!box.hidden && !(e.target.closest && e.target.closest('.search-box'))) fecharSugestoes();
});
})();