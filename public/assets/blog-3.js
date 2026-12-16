/* ---------- blog: pilar Tendencias ----------
Pilar novo, criado em 06/12/2026, que reune os cards nascidos do que
esta em alta nas redes. O primeiro tema do pilar e o Spotify Wrapped
2026. Ele entra no fim do carrossel, como tema 324 de 324, no mesmo
padrao dos temas para ir a fundo: slide com imagem em aquarela, texto
curto proprio, 3 perguntas com o Olhar da Psi (a ultima e a mais
profunda), Ja refleti salvo no navegador pela mesma chave dos 306
temas e convite a terapia com a foto da Vitoria e o botao de
WhatsApp, montados por cartaoDeep. Os proximos cards de tendencias
entram neste mesmo pilar, com ids tendencias-1, tendencias-2... */
(function(){
var TEMA_TENDENCIA = {
id: 'tendencias-0',
pilar: 'tendencias',
pilarOrdem: 14,
pilarNome: 'Tendências',
titulo: 'Spotify Wrapped 2026: o que a sua retrospectiva diz sobre você',
img: '/assets/blog-spotify-wrapped.webp',
dev: 'A retrospectiva anual do Spotify, o Wrapped 2026, foi lançada no dia 2 de dezembro e rapidamente virou o assunto das redes, com todo mundo postando minutos ouvidos, artistas mais tocados e rankings do ano. Junto com a diversão, ela costuma despertar uma comparação silenciosa: a sensação de que o ano dos outros rendeu mais, foi mais intenso e mais vivido, e a ansiedade de fechar o ano se sentindo atrás. Nas perguntas a fundo deste tema, você olha para o que os seus números contam, e principalmente para o que eles não contam, para fechar o ano com mais carinho pela sua própria história.',
perguntas: [
{ q: 'Quando você viu a sua retrospectiva, o que sentiu primeiro: alegria pelo ano que viveu ou uma pontada de comparação com o que os outros postaram?',
o: 'Revela que a comparação costuma chegar antes da reflexão: a mente olha para o número do outro e transforma esse número em medida do próprio valor, como se minutos ouvidos ou artistas no topo dissessem quem viveu melhor. Perceber essa pontada sem se culpar já muda a sua relação com ela. Na terapia, a gente aprende a olhar para os seus números como parte da sua história, e não como uma nota para o seu ano.' },
{ q: 'Quais momentos importantes do seu ano não aparecem em nenhum número da retrospectiva, mas foram os que mais te transformaram?',
o: 'Revela a distância entre o que pode ser contado e o que foi vivido de verdade: uma conversa difícil, um limite que você finalmente colocou, uma noite em que você cuidou de si mesma. Nada disso entra em ranking, e é justamente aí que mora o seu crescimento. Quando você nomeia esses momentos, o ano deixa de ser medido só pelo que rendeu post e volta a ser medido pelo que ele fez com você, e por você.' },
{ q: 'Se você pudesse fechar este ano sem se comparar com ninguém, o que você agradeceria a si mesma por ter atravessado, mesmo achando que ficou atrás?',
o: 'Revela o ponto mais fundo dessa conversa: a sensação de estar atrás quase sempre nasce de olhar a própria vida com a régua dos outros. Agradecer a si mesma pelo que você atravessou devolve a régua para as suas mãos e reconhece o que só você sabe que custou. Essa é a pergunta para guardar e responder sem pressa. Na terapia, ela costuma abrir o caminho para começar o próximo ano se escolhendo mais, e se cobrando menos.' }
]
};
if (typeof mapaDeep === 'undefined' || typeof TEMAS200 === 'undefined') return;
mapaDeep[TEMA_TENDENCIA.id] = TEMA_TENDENCIA;
TEMAS200.push(TEMA_TENDENCIA);
var track = document.getElementById('bcTrack');
if (!track) return;
var art = document.createElement('article');
art.className = 'bc-slide';
art.setAttribute('data-tema', 'deep:' + TEMA_TENDENCIA.id);
art.setAttribute('data-nome', TEMA_TENDENCIA.titulo);
var media = document.createElement('div'); media.className = 'bc-media';
var img = document.createElement('img');
img.loading = 'lazy'; img.decoding = 'async'; img.setAttribute('data-src', TEMA_TENDENCIA.img);
img.alt = 'Ilustração em aquarela de uma mulher jovem de cabelo cacheado castanho e blusa verde olhando o celular junto à janela, com notas musicais e redemoinhos lilás e verdes ao redor, como uma retrospectiva do ano em música';
media.appendChild(img); art.appendChild(media);
var body = document.createElement('div'); body.className = 'bc-body';
var kick = document.createElement('span'); kick.className = 'bc-kicker';
kick.textContent = 'Tendências · ' + TEMA_TENDENCIA.perguntas.length + ' perguntas';
var h = document.createElement('h3'); h.textContent = TEMA_TENDENCIA.titulo;
var p = document.createElement('p'); p.textContent = TEMA_TENDENCIA.dev;
var ref = document.createElement('div'); ref.className = 'bc-ref'; ref.setAttribute('data-refdeep', TEMA_TENDENCIA.id);
ref.innerHTML = '<span class="bc-ref-txt"></span><span class="bc-ref-bar"><i></i></span>';
var cta = document.createElement('button');
cta.type = 'button'; cta.className = 'btn small bc-cta';
cta.innerHTML = 'Ir a fundo: ver as perguntas <span class="arr" aria-hidden="true">↓</span>';
body.appendChild(kick); body.appendChild(h); body.appendChild(p); body.appendChild(ref); body.appendChild(cta);
art.appendChild(body);
track.appendChild(art);
cta.addEventListener('click', function(){
var idx = (typeof indiceDoTema === 'function') ? indiceDoTema('deep:' + TEMA_TENDENCIA.id) : -1;
if (idx >= 0 && typeof irParaSlide === 'function') irParaSlide(idx, false);
var alvo = document.getElementById('qGrid');
if (alvo){
var red = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
window.setTimeout(function(){ alvo.scrollIntoView({ behavior: red ? 'auto' : 'smooth', block: 'start' }); }, 80);
}
});
if (typeof bcTrack !== 'undefined' && bcTrack){
bcSlides = Array.prototype.slice.call(bcTrack.querySelectorAll('.bc-slide'));
}
/* painel Temas: o pilar Tendencias entra na lista de pilares, com a
contagem dos temas dele, e leva o carrossel ao primeiro tema */
var tpDeepBox = document.getElementById('tpChipsDeep');
if (tpDeepBox){
var bTend = document.createElement('button');
bTend.type = 'button'; bTend.className = 'chip tp-chip';
bTend.appendChild(document.createTextNode('Tendências '));
var cntTend = document.createElement('span'); cntTend.className = 'cnt'; cntTend.textContent = '1';
bTend.appendChild(cntTend);
bTend.addEventListener('click', function(){
var idx = (typeof indiceDoTema === 'function') ? indiceDoTema('deep:' + TEMA_TENDENCIA.id) : -1;
if (idx >= 0 && typeof irAoTema === 'function') irAoTema(idx);
});
tpDeepBox.appendChild(bTend);
if (typeof tpChipsDeep !== 'undefined' && tpChipsDeep) tpChipsDeep.push({ el: bTend, pilar: 'tendencias' });
}
if (window.__atualizarRefsDeep) window.__atualizarRefsDeep();
if (typeof render === 'function') render();
})();