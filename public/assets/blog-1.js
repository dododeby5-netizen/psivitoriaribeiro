/* ---------- popup: redes sociais ---------- */
(function(){
var openBtn = document.getElementById('socialOpenBtn');
var modal = document.getElementById('socialModal');
var closeBtn = document.getElementById('socialCloseBtn');
var closeBottomBtn = document.getElementById('socialCloseBottomBtn');
var dialog = modal ? modal.querySelector('.social-dialog') : null;
if (!openBtn || !modal || !closeBtn) return;
function openModal(){
modal.hidden = false;
modal.classList.add('open');
document.body.classList.add('modal-open');
closeBtn.focus();
}
function closeModal(){
if (!modal.classList.contains('open')) return;
modal.classList.remove('open');
modal.hidden = true;
document.body.classList.remove('modal-open');
openBtn.focus();
}
openBtn.addEventListener('click', openModal);
closeBtn.addEventListener('click', closeModal);
if (closeBottomBtn) closeBottomBtn.addEventListener('click', closeModal);
if (dialog) dialog.addEventListener('click', function(e){ e.stopPropagation(); });
modal.addEventListener('click', function(e){ if (e.target === modal) closeModal(); });
document.addEventListener('keydown', function(e){
if (e.key === 'Escape' && modal.classList.contains('open')) closeModal();
});
})();
/* ---------- popup: Saiba mais (todos os cards de ajuda) ---------- */
(function(){
var openBtns = document.querySelectorAll('[data-saiba]');
var modal = document.getElementById('saibaModal');
var closeBtn = document.getElementById('saibaCloseBtn');
var explorarBtn = document.getElementById('saibaExplorarBtn');
var temaLabel = document.getElementById('saibaTemaLabel');
if (!openBtns.length || !modal || !closeBtn) return;
var lastOpener = null;
function openModal(opener){
lastOpener = opener;
/* a janela é a mesma para todos os cards: o tema do card clicado
define o rótulo e o destino de “Explorar meus sentimentos” */
if (temaLabel) temaLabel.textContent = opener.getAttribute('data-tema-nome') || '';
if (explorarBtn) explorarBtn.setAttribute('data-tema', opener.getAttribute('data-tema') || '-1');
modal.hidden = false;
modal.classList.add('open');
document.body.classList.add('modal-open');
closeBtn.focus();
}
function closeModal(restoreFocus){
modal.classList.remove('open');
modal.hidden = true;
document.body.classList.remove('modal-open');
if (restoreFocus && lastOpener) lastOpener.focus();
}
openBtns.forEach(function(btn){
btn.addEventListener('click', function(){ openModal(btn); });
});
closeBtn.addEventListener('click', function(){ closeModal(true); });
modal.addEventListener('click', function(e){ if (e.target === modal) closeModal(true); });
if (explorarBtn){
/* fecha a janela; a navegação para o blog é feita pelo handler de a[href="#perguntas"],
que lê o data-tema atualizado na abertura */
explorarBtn.addEventListener('click', function(){ closeModal(false); });
}
document.addEventListener('keydown', function(e){
if (e.key === 'Escape' && modal.classList.contains('open')) closeModal(true);
});
})();
/* ---------- menu mobile ---------- */
(function(){
var btn = document.getElementById('menuBtn');
var nav = document.getElementById('mainNav');
if (!btn || !nav) return;
btn.addEventListener('click', function(){
var open = nav.classList.toggle('open');
btn.setAttribute('aria-expanded', open ? 'true' : 'false');
});
nav.addEventListener('click', function(e){
if (e.target.closest('a')) { nav.classList.remove('open'); btn.setAttribute('aria-expanded','false'); }
});
})();
/* ---------- programa: 95 perguntas ---------- */
var TEMAS = [
{ nome: "Reconhecer a dependência", perguntas: [
"Quando ele demora para responder, o que acontece com o resto do seu dia?",
"Você consegue se sentir bem num dia em que ele está distante ou frio?",
"Quantas das suas decisões de hoje foram tomadas pensando na reação dele?",
"O que você deixou de fazer por você desde que esse relacionamento começou?",
"Se ele terminasse com você amanhã, o que sobraria da sua rotina e dos seus planos?",
"Você sente que precisa dele ou que escolhe estar com ele?",
"Com que frequência você verifica o celular esperando um sinal dele?",
"Você já mudou a sua opinião sobre algo só para não desagradar ele?",
"Quando foi a última vez que você fez algo sozinha e gostou de verdade?",
"O seu humor depende mais do estado de espírito dele do que do seu próprio?"
]},
{ nome: "Ansiedade no relacionamento", perguntas: [
"O que você imagina quando ele não atende o telefone na primeira tentativa?",
"Você relê conversas antigas procurando sinais de que algo está errado?",
"Quanto tempo do seu dia você gasta pensando no que ele pode estar fazendo?",
"Você já deixou de dormir bem por causa de uma mensagem não respondida?",
"O que você teme que aconteça se ele tiver um dia inteiro só para ele?",
"Com que frequência você pede confirmações de que ele ainda gosta de você?",
"Quando ele sai com os amigos, o que passa pela sua cabeça?",
"Você consegue aproveitar um momento bom sem medo de que ele acabe?",
"A sua ansiedade diminui quando ele está por perto ou ela só muda de forma?",
"O que você faz para tentar controlar aquilo que não depende de você nessa relação?",
"Se você não precisasse vigiar nada, o que faria com esse tempo e essa energia?"
]},
{ nome: "Medo de ficar sozinha", perguntas: [
"O que exatamente te assusta quando você imagina a sua vida sem ele?",
"Você está nesse relacionamento por amor ou por medo do que vem depois dele?",
"Quando foi a última vez que você ficou sozinha por escolha e se sentiu em paz?",
"Você acredita que poderia ser amada de novo, e por que duvida tanto disso?",
"Para você, a solidão significa liberdade ou abandono?",
"Você já permaneceu em uma relação que te fazia mal só para não ficar só?",
"Quem você era antes dele, e do que você mais sente falta naquela versão de você?",
"Se uma amiga dissesse que fica numa relação por medo de ficar sozinha, o que você diria a ela?",
"O que você faria com os seus dias se não tivesse medo de estar só?"
]},
{ nome: "Limites e o medo de dizer não", perguntas: [
"Qual foi o último “sim” que você disse querendo dizer “não”?",
"O que você teme que aconteça se ele ficar chateado com um limite seu?",
"Você consegue dizer o que te incomoda na hora, ou guarda tudo até explodir?",
"Quais necessidades suas você coloca sempre em segundo plano?",
"Você já aceitou algo que te feriu só para manter a paz na relação?",
"Por que dizer “não” para ele te faz sentir tanta culpa?",
"Os seus limites mudam conforme o humor dele no dia?",
"O que você precisaria ouvir de si mesma para sustentar um “não” sem voltar atrás?",
"Quem te ensinou que agradar aos outros é mais importante do que se respeitar?",
"O que acontece no seu corpo quando você ultrapassa um limite seu por alguém?"
]},
{ nome: "Autoestima e valor próprio", perguntas: [
"O seu valor, para você, muda conforme a atenção que ele te dá?",
"Você se reconhece quando se olha no espelho hoje?",
"Quais qualidades suas você parou de enxergar depois que começou a se comparar?",
"Você se trata com a mesma gentileza com que trata as pessoas que ama?",
"O que você faz bem e que não tem nada a ver com esse relacionamento?",
"Quando ele te elogia você acredita, e quando ele te critica, acredita mais rápido?",
"Você se sente “demais” ou “de menos” perto dele? Quem te fez acreditar nisso?",
"Que parte de você você esconde por medo de não ser aceita?",
"Se você se visse com os olhos de quem te ama de verdade, o que enxergaria?",
"O que você faria de diferente se soubesse, com certeza, que já é suficiente?"
]},
{ nome: "Busca por aprovação", perguntas: [
"Você posta, veste ou fala algo pensando em como ele vai reagir?",
"Quanto da sua paz depende de ele aprovar as suas escolhas?",
"Você pede a opinião dele antes de confiar na sua própria?",
"Quando ele discorda de você, você duvida de si ou sustenta o que pensa?",
"Você já se desculpou por coisas que não eram sua culpa só para ele não se afastar?",
"A aprovação de quem você buscava antes dele, e o que faltou naquela época?",
"O que você faria hoje se não precisasse da aprovação de ninguém?",
"Quando ele te aprova, você se sente amada ou apenas aliviada?",
"Que decisão sua você está adiando enquanto espera alguém autorizar?"
]},
{ nome: "Ciúme e insegurança", perguntas: [
"O que você sente no corpo quando ele curte ou comenta a foto de outra pessoa?",
"Você já olhou o celular dele escondida? O que você esperava encontrar?",
"O seu ciúme fala de algo que ele fez ou de um medo que já existia em você?",
"Com que frequência você se compara com outras mulheres, e o que isso te custa?",
"Quando o ciúme aparece, o que você realmente está pedindo: atenção, segurança ou exclusividade?",
"Você já mudou o seu comportamento para provocar ciúme nele também?",
"O que mudaria em você se acreditasse que é escolhida todos os dias?",
"O ciúme já te fez fazer algo de que você se arrependeu depois?",
"Que conversa honesta sobre a sua insegurança você está evitando ter?"
]},
{ nome: "Comunicação sem medo", perguntas: [
"Você consegue dizer “eu fiquei magoada” sem medo de que ele vá embora?",
"Nas brigas, você fala para ser ouvida ou para vencer a discussão?",
"O que você engole nas conversas e depois rumina sozinha por dias?",
"Você escuta para entender o que ele diz ou já está preparando a sua defesa?",
"Como você pede o que precisa: pedindo, cobrando ou esperando que ele adivinhe?",
"Depois de uma discussão, vocês reparam o que foi dito ou fingem que nada aconteceu?",
"Que frase você gostaria de ter coragem de dizer a ele hoje?",
"Você se sente segura para discordar dele em voz alta?",
"Quando ele te critica, você ouve uma crítica ou ouve uma ameaça de abandono?"
]},
{ nome: "Encerrar ciclos e o término", perguntas: [
"Você já terminou por dentro há muito tempo e só não conseguiu ir embora?",
"O que te prende mais: o que vocês viveram, o que você esperava viver ou o medo do vazio?",
"Quantas chances você já deu para a mesma promessa não cumprida?",
"Se nada mudar nos próximos seis meses, como você vai estar?",
"Você sente falta dele ou da ideia do que ele poderia ser?",
"O que você precisaria aceitar para encerrar esse ciclo com dignidade?",
"Quem você se torna quando imagina a sua vida um ano depois do término?",
"O que o luto dessa relação está te ensinando sobre o que você não aceita mais?",
"Você consegue desejar o bem dele sem querer voltar? O que ainda falta para isso?"
]},
{ nome: "Escolher a si mesma", perguntas: [
"O que significa, na prática, voltar a ser a sua própria prioridade?",
"Qual pequeno prazer seu você quer resgatar ainda nesta semana?",
"Que sonho seu ficou em pausa por causa de relacionamentos?",
"Como seria a sua rotina se ela fosse desenhada só por você?",
"O que você quer sentir no próximo relacionamento que não sente neste?",
"Quais pessoas te lembram de quem você é quando você mesma se esquece?",
"Que compromisso você quer fazer consigo mesma a partir de hoje?",
"Se pudesse escrever uma carta para você de um ano atrás, o que diria?",
"Daqui a um ano, como você quer se lembrar deste momento da sua vida?"
]},
{ nome: "Relacionamentos e conflitos afetivos", perguntas: [
"Nas brigas com ele, vocês discutem sobre o assunto do dia ou acabam sempre voltando às mesmas mágoas antigas?",
"Depois de uma discussão, quanto tempo vocês ficam sem se falar, e quem costuma dar o primeiro passo para voltar?",
"Você sente que pode discordar dele sem que a conversa vire uma ameaça de término?",
"Qual pedido seu ele mais costuma ouvir como cobrança, mesmo quando você só queria ser cuidada?",
"Quando ele fica em silêncio, você interpreta esse silêncio como distância, castigo ou apenas cansaço dele?",
"Vocês conseguem pedir desculpas um ao outro, ou o orgulho costuma falar mais alto depois do conflito?",
"O que você mais evita falar para não começar uma briga, e quanto esse silêncio tem te custado?",
"Nas discussões, você se sente ouvida de verdade ou só espera a sua vez de se defender?",
"Que padrão de briga da sua família de origem você percebe se repetindo na sua relação hoje?",
"Se vocês pudessem conversar sobre o conflito sem medo de perder um ao outro, qual seria a primeira verdade que você diria?"
]},
{ nome: "TDAH em mulheres", perguntas: [
"Quantas tarefas você começa no mesmo dia e quantas consegue terminar sem se sentir esgotada?",
"Você se cobra por esquecer compromissos e detalhes, mesmo se esforçando mais do que todo mundo ao seu redor?",
"A sua mente fica mais acelerada nos dias em que você mais precisa de foco e calma?",
"Quantas abas, listas e lembretes você mantém abertos para não deixar nada cair, e quanto isso te cansa?",
"Você já foi chamada de desorganizada, distraída ou preguiçosa por coisas que, por dentro, te custam um esforço enorme?",
"O que acontece com a sua autoestima nos dias em que a bagunça e os atrasos parecem vencer você?",
"Você consegue descansar sem culpa, ou a lista do que ficou pendente continua rodando na sua cabeça?",
"Em quais momentos o hiperfoco aparece para você, e o que ele te ajuda e te atrapalha na mesma medida?",
"Você esconde o seu funcionamento das pessoas, fingindo dar conta de tudo, e quanto esse disfarce te esgota?",
"Se você parasse de se medir pela régua de quem não vive com esse funcionamento, o que você reconheceria sobre o seu esforço e o seu valor?"
]},
{ nome: "Burnout e esgotamento emocional", perguntas: [
"O seu cansaço melhora com uma noite de sono ou um fim de semana, ou ele volta igual na segunda de manhã?",
"Você tem chorado, perdido a paciência ou sentido vontade de sumir por coisas que antes você dava conta sem esforço?",
"Quanto do seu dia é ocupado cuidando de tudo e de todos, e quanto sobra de verdade para você?",
"Você sente culpa quando descansa, como se precisasse merecer a pausa depois de produzir mais um pouco?",
"O seu corpo tem dado sinais que você vem ignorando, como dores, tensão, insônia ou esquecimentos frequentes?",
"Você continua funcionando por fora, cumprindo tudo, enquanto por dentro sente que está no limite há meses?",
"O que na sua rotina mais te drena hoje: o volume de tarefas, a cobrança, a falta de reconhecimento ou a impossibilidade de parar?",
"Quando foi a última vez que você fez algo só por prazer, sem transformar esse momento em mais uma obrigação?",
"Você tem conseguido dizer não para novas demandas, ou aceita tudo com medo de decepcionar alguém?",
"Se o seu corpo pudesse pedir uma mudança concreta na sua vida hoje, qual seria esse pedido e o que te impede de atendê-lo?"
]},
{ nome: "Insônia e qualidade do sono", perguntas: [
"Quando você deita, quanto tempo a sua mente continua repassando o dia e antecipando o amanhã?",
"Você acorda no meio da noite com o coração acelerado ou com um pensamento que não te deixa voltar a dormir?",
"O medo de não dormir tem te deixado ansiosa já no fim da tarde, antes mesmo de ir para a cama?",
"Quanto do seu dia é afetado pela noite anterior: humor, paciência, memória, vontade de fazer as coisas?",
"Você usa o celular na cama para se distrair do silêncio, e percebe que isso te deixa ainda mais acordada?",
"Quais preocupações mais aparecem quando a casa silencia: a relação, o trabalho, a família, o futuro?",
"O seu corpo chega cansado à noite, mas a sua mente parece ligar justamente na hora de desligar?",
"Você tem tentado compensar o sono perdido com café, cochilos longos ou fim de semana inteiro na cama?",
"Como a falta de sono tem mexido com as suas emoções e com a forma como você se relaciona com quem você ama?",
"Se as suas noites pudessem te devolver uma coisa que a insônia roubou de você, o que seria e como isso mudaria os seus dias?"
]},
{ nome: "Luto e recomeços", perguntas: [
"Do que você mais sente falta quando pensa no que perdeu: da presença, da rotina, dos planos que não vão mais acontecer?",
"Você tem se cobrado por ainda sofrer, como se o seu luto tivesse um prazo para acabar?",
"Em quais momentos a saudade aperta mais: datas, lugares, músicas, ou no silêncio do fim do dia?",
"Você consegue falar sobre a sua perda com alguém, ou tem guardado a dor para não preocupar ninguém?",
"O que mudou em você e na sua rotina desde a perda, e o que você ainda não conseguiu reorganizar?",
"Você sente culpa por rir, descansar ou ter um dia bom, como se estar bem fosse uma traição à sua dor?",
"Quais objetos, fotos ou lembranças você ainda não consegue mexer, e o que eles representam para você?",
"O seu corpo tem sentido o luto também, em forma de cansaço, insônia, falta de apetite ou um aperto constante no peito?",
"Quem era você antes dessa perda, e quais partes suas você sente que ficaram pelo caminho junto com ela?",
"Se um recomeço não significasse esquecer nem substituir o que você perdeu, como ele poderia começar a aparecer, bem devagar, na sua vida?"
]},
{ nome: "Sexualidade, menopausa e mudanças do corpo", perguntas: [
"O seu desejo mudou nos últimos tempos, e como você tem se sentido com essa mudança: tranquila, culpada ou assustada?",
"Você consegue falar sobre o que te dá prazer e sobre o que não te faz bem, ou esse assunto ainda é um silêncio entre você e o seu parceiro?",
"Quanto da sua vida íntima acontece por vontade sua, e quanto acontece para não decepcionar, não gerar conflito ou não se sentir rejeitada?",
"Como as mudanças do seu corpo, como peso, pele, cabelo e energia, têm afetado a forma como você se enxerga e se permite ser desejada?",
"Os sintomas da menopausa ou do climatério, como ondas de calor, insônia e alterações de humor, têm mexido com o seu desejo e com a sua paciência para a intimidade?",
"Você sente dor, desconforto ou insegurança na hora da intimidade e tem tratado isso como algo normal da idade, sem buscar ajuda?",
"Que mensagens sobre sexo, prazer e corpo de mulher você aprendeu ao longo da vida e ainda carrega como verdade hoje?",
"Você se permite sentir prazer sozinha, sem culpa, ou esse ainda é um território cercado de vergonha para você?",
"Depois de tantos papéis, mãe, profissional, cuidadora, esposa, quanto espaço sobra em você para ser mulher e desejar?",
"Se o seu corpo em transformação não fosse um problema a ser corrigido, mas uma nova fase a ser conhecida, o que você gostaria de descobrir sobre você nessa etapa da vida?"
]}
];
/* O que cada resposta pode revelar: na mesma ordem das perguntas de cada tema */
var RESPOSTAS = [
[
"Revela que o seu bem-estar ficou condicionado a um sinal externo: a resposta dele virou o termômetro da relação, e do seu valor. Quando um “visualizado” decide o seu dia, é a ansiedade quem está no comando, não você.",
"Revela uma regulação emocional terceirizada: o humor dele regula o seu. Na dependência emocional, o outro vira a fonte de calma e, sem perceber, você entrega a ele o controle de como se sente.",
"Revela hipervigilância: você vive antecipando a reação dele e se colocando em segundo plano. Decidir pensando primeiro no outro é um jeito silencioso de ir se abandonando.",
"Revela o tamanho da anulação: aos poucos, a sua vida foi sendo substituída pelo papel de parceira. O que você deixou de fazer por você é o mapa do que precisa ser resgatado.",
"Revela quanto da sua rotina, dos seus planos e da sua identidade foi construído em torno dele. Se a resposta assusta, ela mostra exatamente onde começa o trabalho de voltar para si.",
"Revela a diferença entre apego e vínculo: a necessidade nasce do medo de perder; a escolha nasce da liberdade de ficar. Sentir que “precisa” dele é um dos sinais mais claros da dependência emocional.",
"Revela um comportamento de busca de alívio: cada checagem acalma por alguns segundos e, logo depois, alimenta o ciclo. É a ansiedade pedindo uma dose nova de certeza que nunca dura.",
"Revela medo de rejeição: você troca a sua verdade pela aceitação dele. Quando discordar parece perigoso, a relação passa a custar a sua autenticidade.",
"Revela quanto do seu prazer e da sua autonomia sobrevive fora da relação. Se você não lembra a última vez, é sinal de que a sua vida foi ficando pequena demais ao redor de uma pessoa só.",
"Revela fusão emocional: a fronteira entre o que você sente e o que ele sente ficou borrada. Separar “o que é meu” de “o que é dele” é um dos primeiros passos para respirar de novo."
],
[
"Revela os pensamentos automáticos da ansiedade: diante do silêncio, a mente preenche o espaço com o pior cenário. Não é intuição, é o medo fazendo o trabalho de imaginação.",
"Revela ruminação: reler conversas é buscar uma certeza que nunca se completa. Cada releitura parece investigar, mas na prática só mantém a ansiedade viva e alimentada.",
"Revela quanto da sua energia mental a relação está consumindo. Tempo gasto vigiando e imaginando é tempo roubado do trabalho, das amigas, dos seus planos, da sua vida.",
"Revela que a ansiedade já passou da mente para o corpo e para a rotina. Perder o sono por uma mensagem não respondida é um sinal de alerta: o relacionamento está custando a sua saúde.",
"Revela insegurança sobre o seu lugar na vida dele: como se a sua importância precisasse ser renovada a cada dia. Quem se sente escolhida não teme o espaço do outro.",
"Revela a busca por reasseguramento: pedir confirmações alivia na hora, mas o alívio dura pouco e a necessidade volta maior. É assim que a ansiedade se mantém: pedindo sempre mais uma prova.",
"Revela a leitura de ameaça onde existe apenas a vida própria do outro. A mente ansiosa interpreta distância como perda, mesmo quando é só uma noite com os amigos.",
"Revela a ansiedade antecipatória: mesmo no momento bom, parte de você já está sofrendo pelo fim dele. É difícil ser feliz quando se vive de plantão para a perda.",
"Revela uma pista importante: se a ansiedade só muda de forma quando ele está perto, não é a presença dele que resolve, é um padrão interno seu, que pode ser trabalhado e acalmado.",
"Revela a tentativa de controle como defesa contra o medo. Controlar horários, respostas e rotinas parece proteger, mas só gera exaustão, porque o que você sente não depende disso.",
"Revela o tamanho do espaço que a vigilância ocupa na sua vida. Imaginar esse tempo de volta é imaginar a vida que a ansiedade vem adiando para você."
],
[
"Revela que o medo, muitas vezes, não é de perder ele, é do vazio, do luto e do recomeço. Nomear o que exatamente assusta é o que tira o medo do tamanho monstruoso que ele tem no escuro.",
"Revela a diferença entre vínculo e permanência por pânico. Ficar por medo não é amor: é uma negociação diária com a própria dor para não encarar o desconhecido.",
"Revela como anda a sua relação com a própria companhia. Quem nunca ficou só por escolha costuma confundir solidão com abandono, e foge dela a qualquer preço.",
"Revela uma crença de desvalor: a ideia de que o amor é escasso e de que ninguém mais vai te querer. Essa crença não é um fato sobre você, é uma ferida que pode ser cuidada.",
"Revela a sua história de apego: o que você aprendeu, cedo na vida, sobre estar só. Para muita gente, solidão foi registrada como abandono, e é essa memória que grita hoje.",
"Revela o preço do medo: trocar um sofrimento conhecido pelo desconhecido parece mais seguro, mas mantém você exatamente onde dói. Permanecer também é uma escolha, e ela tem custo.",
"Revela o luto da própria identidade: partes suas ficaram pelo caminho para a relação caber. Sentir falta daquela versão de você é um chamado, não uma nostalgia.",
"Revela a distância entre o conselho que você dá e o que você se permite viver. A compaixão que você tem pela sua amiga também é sua, você só ainda não se autorizou a recebê-la.",
"Revela os desejos que o medo vem adiando. Por trás do pavor de ficar só, quase sempre existe uma vida inteira esperando permissão para começar."
],
[
"Revela o padrão do autoabandono: dizer “sim” para manter o vínculo e “não” para si mesma. Cada sim forçado ensina ao outro, e a você, que as suas necessidades podem esperar.",
"Revela o medo de que o amor seja condicional: como se ele só ficasse enquanto você não incomodar. Limite que precisa de permissão para existir não é limite, é medo disfarçado.",
"Revela uma comunicação reprimida: o que não é dito na hora não desaparece, acumula. E o que acumula um dia explode, ou vira sintoma no corpo.",
"Revela a hierarquia interna em que o outro sempre vem primeiro. Suas necessidades não são menores: foram treinadas para parecer menores.",
"Revela uma paz comprada com o próprio silêncio. Se para não brigar você precisa se ferir, a relação não está em paz, está em dívida com você.",
"Revela a crença de que cuidar de si é egoísmo. A culpa ao dizer “não” costuma ser antiga: vem de ter aprendido que ser amada é ser boazinha, disponível e sem vontades.",
"Revela que esses limites ainda são estratégias de sobrevivência, não limites de verdade. Limite que muda conforme o humor do outro serve para agradar, não para proteger você.",
"Revela a voz interna que ainda falta construir: a que te autoriza a se respeitar sem pedir desculpas por isso. Ela se fortalece cada vez que você sustenta um “não” pequeno.",
"Revela a origem do padrão: quase sempre, alguém ensinou cedo que agradar era a forma de ser amada e de estar segura. Entender a origem não é culpar o passado, é parar de repetir ele.",
"Revela que o corpo registra a violação do limite antes de a mente admitir. O nó na garganta, o aperto no peito, o cansaço depois: o corpo está contando a verdade que você evita ouvir."
],
[
"Revela uma autoestima contingente: o seu valor sobe e desce conforme a atenção que recebe. Quando o olhar do outro vira espelho, qualquer distância dele vira dúvida sobre você.",
"Revela estranhamento de si: depois de muito tempo se anulando, é comum não se reconhecer. Esse estranhamento não é perda, é o começo de perceber o quanto você se afastou de si.",
"Revela como a comparação corrói: ela não mostra a verdade sobre as outras, mostra só a sua ferida. Qualidade esquecida não é qualidade perdida, é qualidade sem testemunha.",
"Revela o seu nível de autocompaixão. Você provavelmente perdoa nos outros o que se cobra sem piedade, e essa diferença diz muito sobre como aprendeu a se tratar.",
"Revela as fontes de identidade que não dependem dele: competências, gostos e conquistas que são só suas. É nelas que a autoestima se reconstrói, fora do olhar de qualquer pessoa.",
"Revela um viés doloroso: a crítica confirma uma crença antiga de não ser suficiente, por isso entra fácil; o elogio não encontra onde se apoiar, por isso escorre. Não é falta de elogios, é a crença que precisa mudar.",
"Revela uma autoimagem moldada pela relação: “demais” e “de menos” são medidas inventadas por quem se compara e se diminui. Você não é medida. Quem te fez acreditar nisso tinha os próprios medos.",
"Revela vergonha: a parte escondida é justamente a que você julga inaceitável. Esconder-se cansa e isola, e intimidade de verdade só existe onde você pode ser inteira.",
"Revela como muda a conversa interna quando a perspectiva é de amor e não de julgamento. O olhar de quem te ama enxerga contexto, história e valor, o seu olhar ansioso só enxerga defeito.",
"Revela quanto do seu comportamento é tentativa de provar valor: agradar, render, não errar. Quem sabe que já é suficiente descansa, e é desse descanso que nasce uma relação mais leve."
],
[
"Revela uma vida orientada pela plateia: escolhas feitas para a reação dele, não para o seu desejo. Quando tudo passa pelo crivo do outro, a sua autenticidade fica em espera.",
"Revela regulação externa do próprio valor: a sua paz alugada na aprovação dele. Aprovação vira necessidade quando a gente não aprendeu a se validar por dentro.",
"Revela desconfiança crônica do próprio julgamento. Pedir a opinião dele antes de confiar na sua é treinar, todos os dias, a ideia de que você não sabe o que é melhor para você.",
"Revela que a aprovação dele vale mais do que a sua convicção. Se uma discordância abala o que você pensa, o problema não é a opinião, é o medo do que a discordância pode custar.",
"Revela medo de afastamento: assumir culpas que não são suas vira uma moeda para manter o vínculo. Quem se desculpa para não perder aprende que o próprio valor é negociável, e não é.",
"Revela que o padrão é antigo: a busca por aprovação costuma nascer muito antes dele, em quem você precisava agradar para ser vista, elogiada ou amada. A relação atual só repete uma coreografia conhecida.",
"Revela os seus desejos autênticos, escondidos debaixo da camada do agradar. O que aparece quando ninguém precisa aprovar é, quase sempre, a direção da sua vida de verdade.",
"Revela uma diferença sutil e decisiva: amor traz paz; aprovação traz alívio. Se o que você sente é alívio, quem está sendo atendida é a sua ansiedade, não o seu coração.",
"Revela autonomia terceirizada: decisões importantes esperando um aval que ninguém precisa dar. Cada decisão adiada reforça a crença de que você não pode confiar em si."
],
[
"Revela o ciúme como alarme corporal: o corpo reage a uma ameaça de perda antes de qualquer fato. Curtida não é traição, mas, para um sistema em alerta, qualquer sinal vira sirene.",
"Revela o ponto em que a desconfiança vira invasão: olhar o celular é buscar controle sobre o que não se pode controlar. E o que se encontra, ou não se encontra, nunca acalma por muito tempo.",
"Revela a necessidade de separar o fato presente da ferida antiga. Muitas vezes o ciúme não fala do que ele fez: fala do que um dia fizeram com você, ou do medo que você já carregava.",
"Revela a comparação como autossabotagem: cada comparação é um golpe pequeno na autoestima, e o acúmulo deles vira a sensação de nunca ser suficiente para ser escolhida.",
"Revela a necessidade escondida atrás do ciúme: atenção, segurança, exclusividade, presença. O ciúme é um pedido mal traduzido, aprender a pedir direto muda a conversa inteira.",
"Revela o jogo dos testes: provocar ciúme é um pedido disfarçado de confirmação: “me prova que você me quer”. O problema é que o alívio do teste dura pouco e o jogo desgasta os dois.",
"Revela como a segurança interna muda o comportamento: quem se sente escolhida não vigia, não testa, não compara o tempo todo. Essa segurança se constrói, não depende de ele provar todo dia.",
"Revela o conflito entre impulso e valores: no auge do ciúme, a ansiedade assume e faz o que a sua versão calma jamais faria. O arrependimento depois é o sinal de que há uma parte sua pedindo ajuda.",
"Revela a conversa que o ciúme está substituindo: falar da insegurança exige vulnerabilidade, e vigiar parece mais fácil. Mas é a conversa, não a vigilância, que aproxima de verdade."
],
[
"Revela o seu nível de segurança emocional na relação: poder dizer “fiquei magoada” sem calcular o risco de perder é a base de qualquer intimidade. Onde há medo de falar, há amor com censura.",
"Revela se a briga é disputa ou encontro: falar para vencer transforma o parceiro em adversário. Casais que se ouvem brigam menos pelo poder e mais pela solução.",
"Revela o não-dito que continua trabalhando por dentro: o que você engole não some, rumina. E a ruminação solitária costuma ser muito mais cruel do que a conversa seria.",
"Revela a escuta defensiva: quando você já entra preparando a defesa, não há espaço para entender, só para rebater. Ninguém se sente ouvido numa conversa em que o outro só espera a vez de atacar.",
"Revela o seu jeito de pedir: quem espera o outro adivinhar coleciona frustrações e chama de falta de amor o que, muitas vezes, é falta de pedido. Necessidade não dita não pode ser atendida.",
"Revela a capacidade de reparo do casal, um dos maiores sinais de saúde de uma relação. Fingir que nada aconteceu não apaga: acumula. Reparar é o que permite confiar de novo.",
"Revela o não-dito central da relação: a frase guardada costuma ser exatamente a conversa que mudaria tudo. O medo de dizê-la mede o tamanho do que está em jogo para você.",
"Revela a sua liberdade de ser você dentro da relação. Discordar em voz alta, sem ensaio e sem medo, é um termômetro honesto de quanto espaço você tem para existir ali.",
"Revela o ouvido ansioso: quando qualquer crítica soa como ameaça de abandono, o problema não é a frase dele, é o medo que traduz tudo como risco de perda."
],
[
"Revela um luto antecipado: por dentro, a relação já acabou. Falta a decisão acompanhar. Viver um término por dentro, sem ir embora, é uma das formas mais solitárias de sofrer.",
"Revela a natureza do apego: muitas vezes o que prende não é a pessoa, é a história vivida, o futuro imaginado ou o pavor do vazio. Cada um desses pede um tipo diferente de despedida.",
"Revela o ciclo da esperança: cada promessa renova a espera e adia o limite. Contar as chances dadas não é frieza, é enxergar o padrão com os olhos abertos.",
"Revela o que a negação evita olhar: projetar seis meses iguais costuma doer porque, no fundo, você já sabe a resposta. Essa pergunta não cria o futuro, ela só tira o véu dele.",
"Revela a idealização: sentir falta da ideia do que ele poderia ser mantém você presa a alguém que, na prática, não existe. O luto, aqui, é também pela versão imaginada.",
"Revela que a aceitação é a porta de saída do luto: enquanto você negocia com a realidade, o ciclo não fecha. Aceitar não é concordar com o que foi, é parar de esperar que seja diferente.",
"Revela que existe uma versão sua depois dele, e ela não é um rascunho. Imaginar quem você se torna é começar a construir a ponte entre o medo e o recomeço.",
"Revela o aprendizado que o luto carrega: cada relação que termina ensina, com dor, os seus novos critérios. O que você não aceita mais é a fundação do próximo capítulo.",
"Revela o desapego de verdade: desejar o bem sem querer voltar é quando o vínculo deixa de ser prisão e vira história. Se ainda falta algo para isso, é esse algo que o luto ainda está processando."
],
[
"Revela que voltar a ser prioridade não é um sentimento, é um comportamento: escolhas pequenas, repetidas, em que você se inclui. A intenção só vira mudança quando aparece na agenda.",
"Revela por onde a reconstrução começa: no pequeno e no concreto. Um prazer resgatado vale mais do que um plano grandioso, porque prova para você que a sua vida ainda te pertence.",
"Revela os projetos que o relacionamento colocou em pausa. Sonho adiado não é sonho morto: ele está esperando você voltar a ter espaço interno para ele.",
"Revela a sua autonomia no cotidiano: uma rotina desenhada por você mostra, na prática, quem manda na sua vida. É nesse desenho simples que a liberdade mora.",
"Revela os seus novos critérios: depois de tudo o que você viveu, você já sabe o que quer sentir, e isso é bússola para nunca mais aceitar menos do que merece.",
"Revela a sua rede de apoio como espelho: as pessoas que te lembram de quem você é são âncoras nos dias em que você se esquece. Ninguém se reconstrói sozinha.",
"Revela a aliança interna que sustenta qualquer mudança: um compromisso consigo mesma, assumido em voz alta, é o que te segura nos dias em que a saudade ou o medo apertam.",
"Revela autocompaixão pela própria história: escrever para quem você foi é reconhecer que ela fez o melhor que podia com o que sabia. Você não precisa se culpar para mudar.",
"Revela perspectiva: olhar para hoje a partir de um ano no futuro diminui o tamanho do medo e aumenta o da esperança. Este momento é um capítulo, não é o livro inteiro."
],
[
"Revela que muitos conflitos de casal não são sobre o fato do dia, e sim sobre feridas que nunca foram reparadas. Quando a mesma mágoa volta em toda briga, é sinal de que a conversa parou no meio e o ressentimento ficou guardado, esperando uma nova chance de aparecer.",
"Revela como o casal lida com a distância depois do conflito. O silêncio prolongado pode virar uma forma de punição, mesmo sem intenção, e quem sempre cede para fazer as pazes acaba aprendendo que o próprio incômodo importa menos do que a reconciliação.",
"Revela o nível de segurança da relação. Discordar é parte de qualquer vínculo saudável. Quando cada divergência parece colocar o amor em risco, vocês deixam de conversar sobre o problema e passam a conversar com medo um do outro.",
"Revela uma falha de tradução entre vocês: o que nasce como pedido de cuidado chega ao outro como acusação. Isso não significa que o seu pedido é exagerado. Significa que a forma de pedir e o momento de ouvir precisam ser cuidados juntos.",
"Revela como a sua história interpreta o silêncio. Para quem já viveu abandono ou frieza, o silêncio do outro raramente é neutro: ele acorda medos antigos. Separar o que ele está fazendo do que você está temendo muda completamente a conversa.",
"Revela a capacidade de reparo do casal. Pedir desculpas não é perder a discussão, é cuidar do vínculo depois dela. Casais que reparam não são os que nunca brigam, são os que sabem voltar um para o outro sem deixar a mágoa criar raiz.",
"Revela o preço do conflito evitado. O assunto que você engole para manter a paz não desaparece: ele volta em forma de distância, irritação ou choro sem motivo aparente. Paz construída com silêncio forçado cobra caro de quem silencia.",
"Revela se a conversa de vocês é encontro ou disputa. Quando os dois só se defendem, ninguém se sente compreendido, e o mesmo assunto volta na próxima semana. Ser ouvida não exige que ele concorde com tudo, exige que ele escute até o fim.",
"Revela que parte do jeito de brigar foi aprendida antes dessa relação, em casa, vendo como os adultos ao seu redor lidavam com raiva, silêncio e perdão. Reconhecer essa herança não é culpar a sua família, é ganhar a chance de fazer diferente.",
"Revela a conversa central que o medo vem adiando. Quase sempre, a primeira verdade não é um ataque: é um pedido de cuidado que nunca encontrou palavras seguras para ser dito. É dessa conversa, feita com calma, que uma relação pode começar a mudar de verdade."
],
[
"Revela um funcionamento em que começar é mais fácil do que sustentar e concluir, porque a atenção se move rápido para o próximo estímulo. Isso não é falta de vontade: é um cérebro que precisa de estrutura externa, pausas e estratégias pensadas para o seu ritmo.",
"Revela a diferença entre esforço e resultado no TDAH. Quando o esquecimento acontece apesar do esforço, a culpa costuma ser injusta: você não esqueceu por desleixo, esqueceu porque a memória de trabalho ficou sobrecarregada. Culpa não organiza ninguém, estratégia sim.",
"Revela que, no TDAH em mulheres, a hiperatividade muitas vezes mora na mente, e não no corpo. Pensamentos em sequência, preocupação com tudo ao mesmo tempo e dificuldade de desligar são formas comuns dessa agitação interna aparecer.",
"Revela o trabalho invisível de compensação: listas, alarmes, lembretes e revisões constantes para que nada desabe. Esse esforço mantém a sua vida de pé, mas cobra um preço alto em cansaço mental que quase ninguém enxerga.",
"Revela o peso dos rótulos que você ouviu ao longo da vida. Quando um funcionamento neurológico é lido como defeito de caráter, a vergonha se instala. Trocar o rótulo pela compreensão é um dos passos mais libertadores desse processo.",
"Revela como a autoestima ficou atrelada à produtividade. Nos dias em que a desorganização aparece, você pode se sentir incapaz como pessoa, quando na verdade teve apenas um dia em que o seu cérebro precisou de mais apoio e menos cobrança.",
"Revela a sobrecarga mental que não desliga junto com o corpo. Para muitas mulheres com TDAH, descansar exige aprender a fechar o dia por fora e por dentro, porque a mente continua cobrando o que ficou aberto mesmo na hora da pausa.",
"Revela o outro lado do mesmo funcionamento: a atenção que se perde fácil também pode mergulhar fundo quando algo desperta interesse de verdade. O hiperfoco é recurso e armadilha ao mesmo tempo, porque entrega muito e cobra em esquecimento de todo o resto.",
"Revela o esforço de parecer organizada e tranquila por fora enquanto por dentro tudo pede socorro. Sustentar esse disfarce por anos gera exaustão, ansiedade e a sensação solitária de que ninguém conhece o seu esforço real.",
"Revela que o seu valor nunca esteve na sua capacidade de funcionar como os outros. Reconhecer o esforço que você faz todos os dias, com um cérebro que exige o dobro de energia para o básico, muda a conversa interna de acusação para respeito."
],
[
"Revela a diferença entre cansaço comum e esgotamento. O cansaço se resolve com descanso; o burnout persiste porque a fonte da drenagem continua igual. Se dormir não restaura você há semanas, o problema não é a sua força de vontade, é o modo como a sua vida está organizada.",
"Revela que a sua regulação emocional está sobrecarregada. Choro fácil e irritação em quem sempre deu conta não são fraqueza nem drama: são sinais clássicos de um sistema que passou tempo demais operando acima do limite.",
"Revela a sobrecarga invisível de quem sustenta a casa, o trabalho e as emoções de todos. Quando cuidar dos outros ocupa o dia inteiro, o seu próprio cuidado vira resto, e resto nenhum sustenta uma pessoa por muito tempo.",
"Revela uma crença perigosa aprendida ao longo da vida: a de que descanso se conquista com exaustão. Quem só se permite parar quando desaba transforma o corpo em moeda de troca, e a conta sempre chega.",
"Revela que o esgotamento raramente começa na mente: ele costuma aparecer no corpo bem antes de você admitir que não dá mais. Dor, tensão e insônia são recados, e ignorar recados repetidos costuma transformar sinal em adoecimento.",
"Revela o funcionamento de alto custo que muitas mulheres sustentam: por fora, entrega; por dentro, esgotamento. Continuar funcionando não significa estar bem, significa apenas que você aprendeu a esconder o limite, até de você mesma.",
"Revela que nem sempre é a quantidade de tarefas que esgota, e sim a combinação de cobrança sem reconhecimento, responsabilidade sem pausa e a sensação de que parar não é uma opção. Nomear a maior fonte de drenagem é o que permite mexer nela.",
"Revela quanto o prazer foi sendo expulso da sua rotina. No esgotamento, até o lazer vira tarefa ou some da agenda. Resgatar momentos sem utilidade não é luxo: é parte do tratamento de uma vida que só sabe produzir.",
"Revela que os seus limites ruíram junto com a sua energia. Dizer sim para tudo com medo de decepcionar mantém a engrenagem que te esgotou funcionando, e cada sim forçado adia a sua recuperação mais um pouco.",
"Revela que, no fundo, você já sabe o que precisa mudar: menos carga, mais pausa, ajuda, um limite, uma conversa difícil. O pedido do corpo costuma ser claro. O que falta, quase sempre, não é saber: é se autorizar a atender."
],
[
"Revela a ruminação noturna, um dos motores mais comuns da insônia. A mente trata a cama como o único momento livre do dia para pensar, e transforma o travesseiro em mesa de reunião com todas as preocupações adiadas.",
"Revela que a ansiedade não tirou folga à noite: ela acorda junto com você, com o corpo em alerta. Despertares com o coração acelerado costumam estar ligados ao estresse acumulado, e merecem ser olhados com calma, não com mais cobrança para dormir.",
"Revela a ansiedade antecipatória do sono: o medo de não dormir vira, ele mesmo, um motivo para não dormir. Quanto mais você monitora o relógio e cobra o sono, mais acordada a sua mente entende que precisa ficar.",
"Revela que a insônia nunca fica só na noite: ela cobra no dia seguinte em irritação, esquecimento, choro fácil e uma sensação de funcionar no automático. Dormir mal de forma repetida não é um detalhe da rotina, é uma questão de saúde.",
"Revela uma troca que parece ajudar e atrapalha: a tela distrai da preocupação por alguns minutos, mas mantém o cérebro estimulado, recebendo luz, informação e comparação justamente quando ele precisava desacelerar.",
"Revela o conteúdo real da sua vigília. As preocupações que aparecem no silêncio costumam ser as mesmas que você empurra durante o dia por falta de tempo para senti-las. A noite só entrega o que o dia não deixou você processar.",
"Revela o desencontro clássico da insônia por ansiedade: corpo exausto e mente em alerta ao mesmo tempo. Não é que você não queira dormir: é que o seu sistema de alerta ainda não recebeu o sinal de que o dia acabou e está tudo seguro.",
"Revela as compensações que mantêm o ciclo: café demais atrasa o sono da noite seguinte, cochilo longo rouba o sono da noite, e o fim de semana na cama bagunça o relógio interno. O corpo gosta de ritmo, e ritmo se reconstrói aos poucos.",
"Revela que dormir mal muda quem você é durante o dia: menos paciência, mais sensibilidade, vontade de se isolar e dificuldade de aproveitar o que você ama. Muitas brigas e lágrimas atribuídas ao humor são, na verdade, exaustão acumulada.",
"Revela o tamanho do que está em jogo: paz, leveza, memória, desejo, presença. A insônia rouba devagar, uma noite de cada vez, e é justamente por isso que ela merece cuidado antes de virar o seu normal."
],
[
"Revela que o luto nunca é por uma coisa só: perde-se a pessoa ou a relação, e junto vão a rotina, os planos e a versão do futuro que você tinha desenhado. Cada camada dessa perda pede o seu próprio tempo de despedida.",
"Revela uma cobrança que não vem do luto, e sim de uma cultura com pressa de ver todo mundo bem. Luto não tem prazo nem linha de chegada: ele muda de forma com o tempo, e comparar a sua dor com um calendário só aumenta o sofrimento.",
"Revela os gatilhos da saudade, que costumam morar nos detalhes: um cheiro, uma data, uma música, a hora em que a casa fica quieta. Conhecer esses momentos não apaga a dor, mas tira dela o efeito de emboscada e devolve a você algum preparo.",
"Revela o luto solitário de quem protege todo mundo da própria dor. Guardar o choro para não preocupar ninguém costuma isolar justamente quando o apoio mais faria diferença. Dor compartilhada não diminui o amor, ela divide o peso.",
"Revela o tamanho prático da perda: o luto também é reorganizar contas, rotinas, papéis e uma casa inteira que funcionava de outro jeito. Parte do cansaço que você sente não é só tristeza, é o trabalho enorme de reconstruir a vida ao redor de uma ausência.",
"Revela um dos conflitos mais comuns e mais injustos do luto: a sensação de que viver bem seria desrespeitar quem se foi ou o que se viveu. Rir de novo não apaga a história. Alegria e saudade podem morar na mesma pessoa, no mesmo dia.",
"Revela que objetos guardam vínculos, não coisas. Não conseguir mexer neles ainda não é fraqueza nem apego exagerado: é o seu tempo interno dizendo que aquela despedida ainda não pode ser feita. Ela pode esperar, e pode ser feita aos poucos, quando você estiver pronta.",
"Revela que o luto é também um processo do corpo. O estresse da perda mexe com sono, apetite, energia e imunidade, e tratar esses sinais como parte do luto, e não como frescura, é uma forma concreta de se cuidar nesse período.",
"Revela o luto pela própria identidade, que acompanha quase toda grande perda. Você não perdeu só alguém ou uma relação: perdeu o papel que ocupava, a rotina que te definia e a certeza de quem você era naquela história.",
"Revela a diferença entre esquecer e integrar. Recomeçar não exige apagar o que foi vivido: exige que a perda encontre um lugar na sua história que não ocupe a casa inteira. O recomeço costuma começar pequeno, quase sem você perceber."
],
[
"Revela que o desejo não é uma linha reta ao longo da vida: ele responde a hormônios, rotina, estresse, relação e à fase que você está vivendo. Mudança de desejo não é defeito nem fim da sua vida afetiva, é uma informação sobre o seu momento.",
"Revela o tamanho do silêncio que ainda cerca o prazer feminino. Muitas mulheres passam anos em relações sem nunca dizer o que gostam, por vergonha ou por medo da reação. Sem essa conversa, a intimidade vai sendo vivida no escuro, para os dois lados.",
"Revela a diferença entre desejar e corresponder. Quando a intimidade vira uma forma de evitar conflito ou garantir o vínculo, o corpo até participa, mas o desejo vai se afastando. Consentir não é o mesmo que querer, e perceber isso muda tudo.",
"Revela como a relação com o espelho entra na vida íntima. Quem se sente inadequada no próprio corpo tende a se esconder, evitar luz, toque e presença. O desejo precisa de uma mulher que se sinta em casa em si mesma, e essa casa pode ser reconstruída.",
"Revela que menopausa e climatério não são só uma questão hormonal: ondas de calor, noites mal dormidas e humor oscilando drenam a energia que o desejo também usa. Tratar os sintomas é cuidar da sua qualidade de vida inteira, e não vaidade.",
"Revela como a dor feminina foi normalizada por gerações. Dor na relação não é preço da idade nem obrigação do casamento: é um sintoma que merece investigação e cuidado, com profissionais que levem a sua queixa a sério.",
"Revela a origem de muita culpa atual: mensagens de que prazer era feio, de que mulher direita não deseja, de que o corpo é para agradar aos outros. Essas frases foram aprendidas, e tudo o que foi aprendido pode ser questionado e ressignificado.",
"Revela a sua relação mais íntima com o próprio prazer, aquela que não depende de ninguém. Conhecer o próprio corpo sem vergonha é parte da autonomia de uma mulher, em qualquer idade, e nenhuma fase da vida aposenta esse direito.",
"Revela como o desejo é o primeiro a ser sacrificado quando a agenda vira só função e cuidado com os outros. A mulher que deseja não desapareceu: ela foi ficando sem tempo, sem energia e sem permissão, e pode ser resgatada.",
"Revela a possibilidade de trocar a luta contra o corpo por curiosidade sobre ele. Cada fase pede um novo conhecimento de si: novos ritmos, novos cuidados, novas formas de prazer. Essa descoberta não tem prazo de validade."
]
];
/* Reflexão ampliada: segundo parágrafo do Olhar da Psi, sobre a mesma pergunta, na mesma ordem */
var EXPANDE = [
[
"Perceba também o que você faz nesse intervalo: quantas vezes abre a conversa, quantas desculpas inventa para mandar outra mensagem. Na terapia, a gente aprende a atravessar essa espera sem se abandonar, respirando, voltando para a sua rotina e lembrando que um atraso não é uma sentença sobre o seu valor.",
"Isso não significa que você não possa ficar triste ou sentir falta; sentir falta é humano. O sinal de alerta é quando não sobra nenhum bem-estar possível sem a aprovação ou a presença dele, como se a sua vida entrasse em pausa até ele voltar.",
"Pense nas pequenas escolhas: a roupa, o horário, o que falar, para onde ir. Quando até o simples vira cálculo para evitar um conflito ou uma cara feia, você vai perdendo a espontaneidade e, com ela, a sensação de ser dona da própria vida. Recuperar essas decisões, uma a uma, é parte do caminho de volta para si.",
"Faça a lista sem se julgar: amizades que esfriaram, cursos adiados, hobbies esquecidos, momentos com a família. Não é sobre culpa, é sobre clareza. Cada item dessa lista é um pedaço seu pedindo para ser retomado, no seu tempo.",
"A pergunta assusta porque toca no medo de não saber quem você é fora da relação. Mas ela também revela uma verdade libertadora: rotina, planos e identidade podem ser reconstruídos e, na terapia, a gente começa essa reconstrução antes de qualquer término, para que você nunca mais dependa de alguém para existir.",
"Na escolha, existe desejo e liberdade; na necessidade, existe medo e urgência. Quando estar com alguém vira necessidade, qualquer sinal de distância parece ameaça de sobrevivência emocional. Aprender a ficar por escolha, e não por pânico, muda completamente a qualidade do vínculo.",
"Observe sem se criticar: a checagem constante não é falta de controle, é uma tentativa de acalmar uma dor. Só que ela cobra um preço alto: atenção fragmentada, ansiedade que volta minutos depois e a sensação de viver em alerta. Existem outros jeitos de se acalmar, e eles podem ser aprendidos.",
"Com o tempo, discordar em silêncio vira hábito, e você começa a duvidar da própria percepção. Voltar a confiar no que você pensa, mesmo quando ele pensa diferente, é um exercício de autoestima que se treina, conversa após conversa.",
"Estar sozinha por escolha não é solidão: é companhia de si mesma. Resgatar um café sem pressa, um passeio, um filme só seu, parece pequeno, mas é assim que você volta a se reconhecer como alguém inteira, e não apenas como metade de uma relação.",
"Isso não faz de você fraca; mostra o quanto você aprendeu a ler o outro para se sentir segura. Na terapia, a gente trabalha essa leitura constante para que o seu dia volte a ser medido pelo que você sente, precisa e deseja, e não pelo humor de outra pessoa."
],
[
"Repare no roteiro que sua mente cria em segundos: acidente, desinteresse, outra pessoa, término. Na TCC, chamamos isso de pensamentos automáticos: eles parecem fatos, mas são hipóteses nascidas do medo. Aprender a questioná-los, em vez de obedecê-los, devolve calma ao corpo e à relação.",
"É como procurar uma prova definitiva num lugar que nunca vai entregá-la. Na terapia, você aprende a tolerar a incerteza sem precisar investigar o tempo todo, porque confiança não nasce da vigilância, nasce da segurança que você constrói dentro de si.",
"Não é só tempo perdido: é presença perdida. Você pode estar no trabalho, com amigas ou com a família, mas por dentro continua presa à mesma preocupação. Perceber esse custo é o primeiro passo para devolver sua atenção à sua própria vida.",
"O sono interrompido pela ansiedade cobra no dia seguinte: cansaço, irritação, dificuldade de pensar com clareza, e mais ansiedade. Cuidar desse sinal é cuidar da sua saúde, não é exagero nem drama.",
"Por trás desse medo, muitas vezes está a crença de que, longe de você, ele vai perceber que não precisa de você. Essa crença fala de insegurança, não de realidade, e ela pode ser trabalhada até o espaço do outro deixar de parecer ameaça.",
"Não há nada de errado em querer ouvir que é amada. O problema é quando a confirmação vira uma dose que precisa ser repetida todos os dias para a ansiedade não voltar. Na terapia, a gente fortalece a sua própria voz interna, para que ela também saiba te dizer: você é amada e suficiente.",
"Observe o que você faz com esses pensamentos: manda mensagem, espera acordada, imagina o pior. Nomear esse ciclo ajuda a interrompê-lo. Ele ter vida própria não diminui o seu lugar. Relações saudáveis respiram fora um do outro.",
"É como viver uma despedida antecipada dentro de um momento feliz. Aprender a estar presente, sem ensaiar a perda, é um dos presentes que o trabalho sobre a ansiedade pode te dar.",
"Perto, o medo pode virar medo de falar algo errado, de incomodar, de não ser suficiente. Perceber isso mostra que o alívio não está na presença dele, mas no cuidado com o que acontece dentro de você.",
"Controlar cansa porque é uma tarefa impossível: ninguém controla o sentimento, o humor ou as escolhas de outra pessoa. Soltar esse controle não é desistir da relação, é parar de carregar um peso que nunca foi seu.",
"Guarde essa resposta com carinho: ela aponta para a vida que você quer viver. Cada hora devolvida da vigilância para os seus projetos, descanso e prazeres é uma hora de liberdade emocional conquistada."
],
[
"Às vezes o medo é da casa vazia, às vezes é de não ser amada de novo, às vezes é de recomeçar do zero. Cada medo pede um cuidado diferente, e nenhum deles precisa ser enfrentado de uma vez, nem sozinha.",
"Amor traz escolha, leveza e desejo de ficar; medo traz urgência, tensão e sensação de não ter saída. Se a sua resposta for medo, isso não é um fracasso: é uma informação importante sobre o que precisa ser cuidado em você.",
"Se a memória é distante, não se cobre por isso. A paz na própria companhia se constrói aos poucos, com pequenos momentos escolhidos, e cada um deles prova para você que estar só não é o mesmo que ser abandonada.",
"Essa dúvida costuma nascer de mensagens antigas: de que você é demais, de menos, difícil de amar. Na terapia, a gente questiona essas mensagens com calma, porque elas são aprendidas, e tudo o que foi aprendido pode ser desaprendido.",
"A resposta revela a sua história: quem foi deixada cedo, quem só foi vista quando agradava, aprende a temer o silêncio. Ressignificar a solidão é transformar um lugar de medo em um lugar de encontro com você.",
"Reconhecer isso dói, mas também liberta: você não ficou porque era fraca, ficou porque o medo parecia maior do que você. Hoje, com apoio, esse medo pode ficar menor, e você, maior do que ele.",
"Aquela versão sua não desapareceu; ela foi ficando em segundo plano. Lembrar do que você gostava, sonhava e fazia é um mapa de retorno, não para voltar a ser quem era, mas para não se perder de novo.",
"Você provavelmente diria a ela que merece mais, que não está sozinha, que existe vida depois. Experimente guardar essas palavras: elas também foram feitas para você, mesmo que ainda seja difícil acreditar.",
"Por trás dessa resposta estão escolhas adiadas: viagens, estudos, mudanças, paz. O medo não precisa desaparecer por completo para você começar. Ele pode ir diminuindo enquanto você caminha."
],
[
"Depois desse sim, o que você sentiu? Raiva de si, cansaço, vontade de chorar? Esses sentimentos são o custo do limite ultrapassado. Percebê-los na hora, e não dias depois, é uma habilidade que se aprende e que muda a forma de se relacionar.",
"Um limite saudável pode gerar desconforto no outro, e isso não significa que você fez algo errado. Quem se beneficia do seu silêncio pode estranhar a sua voz no começo, mas uma relação que só funciona sem os seus limites cobra um preço alto demais de você.",
"Explodir depois de guardar tanto não faz de você exagerada; faz de você humana e sobrecarregada. Na terapia, a gente encontra palavras para o incômodo ainda pequeno, antes que ele precise virar grito para ser ouvido.",
"Descanso, atenção, carinho, tempo, desejo: quando tudo o que é seu fica para depois, a mensagem que você recebe de si mesma é de que importa menos. Inverter essa ordem, aos poucos, é um ato de cuidado e de justiça com você.",
"Essa paz é frágil porque depende do seu silêncio. Paz de verdade não pede que você se machuque para existir. Perceber essa diferença ajuda a parar de chamar de tranquilidade aquilo que, no fundo, é medo de conflito.",
"A culpa aparece porque, por muito tempo, ser boa foi sinônimo de não incomodar. Mas dizer não para o outro, muitas vezes, é dizer sim para a sua saúde, seu tempo e seu respeito. Culpa não é sinal de erro, às vezes é só o desconforto de fazer diferente.",
"Quando o limite depende do dia do outro, você vive pisando em ovos. Limite firme não é rigidez nem frieza: é constância. É você saber, antes de qualquer conversa, o que aceita e o que não aceita mais, independente do humor de quem ouve.",
"Talvez seja: “você não está sendo má, está se cuidando”; ou: “quem te ama de verdade aguenta ouvir um não”. Escrever essa frase e relê-la nos momentos difíceis pode ser um apoio concreto enquanto a sua segurança interna se fortalece.",
"Pode ter sido em casa, em relações anteriores ou numa cultura que elogia a mulher que se anula. Entender essa origem tira a culpa dos seus ombros: você aprendeu a sobreviver agradando. Agora pode aprender a viver se respeitando.",
"Aprenda a escutar esses sinais como um alarme amigo, não como fraqueza. O corpo avisa antes da exaustão chegar. Na terapia, esse aviso vira bússola para você se posicionar mais cedo, com mais calma e menos custo."
],
[
"Quando a atenção dele some, o que você pensa sobre si mesma? É aí que a autoestima precisa de raízes próprias: qualidades, história e valor que continuam existindo mesmo nos dias em que ele está distante.",
"Não é só sobre aparência; é sobre identidade. Você pode sentir falta do brilho, da leveza, da confiança de antes. Esse sentimento não é vaidade, é o sinal de que partes importantes suas estão pedindo atenção.",
"Faça um exercício simples: liste o que pessoas que te amam dizem sobre você. A comparação apaga essas vozes; resgatá-las ajuda a lembrar que você nunca foi a soma dos seus piores dias.",
"A forma como você fala consigo mesma depois de um erro revela muito. Se a sua voz interna só critica, ela não nasceu com você: foi aprendida. E pode ser substituída, aos poucos, por uma voz mais justa e acolhedora.",
"Pode ser seu trabalho, seu humor, seu cuidado com as pessoas, um talento antigo. Reconectar-se com isso não é se afastar do relacionamento, é lembrar que você já era alguém inteira antes dele, e continua sendo.",
"Isso acontece porque a crítica encontra uma crença antiga pronta para recebê-la. Na TCC, a gente trabalha justamente essa crença, para que o elogio também tenha onde morar, e a crítica volte a ser só uma opinião, não uma verdade sobre você.",
"Essas medidas costumam aparecer quando você tenta caber no que imagina que o outro espera. Você não precisa diminuir sua intensidade nem aumentar o que não é seu: precisa de espaço para ser do seu tamanho, sem pedir desculpas por isso.",
"Pode ser uma opinião, um desejo, uma tristeza, um lado seu que você julga feio. Esconder protege no curto prazo, mas cobra em solidão: ninguém pode amar por inteiro quem só se mostra pela metade.",
"Experimente escrever três coisas que essa pessoa diria sobre você. Nos dias difíceis, reler esse olhar pode ser um lembrete concreto de que a sua visão ansiosa não é a única, e nem a mais verdadeira.",
"Talvez descansasse mais, arriscasse mais, cobrasse menos de si. Essa pergunta não é fantasia: é um convite para viver hoje, em pequenas escolhas, como quem já sabe o próprio valor, porque ele não depende de prova."
],
[
"Aos poucos, sem perceber, o gosto dele vira o seu critério, e o seu próprio gosto vai ficando sem uso. Voltar a escolher por você, nas coisas pequenas, é um treino poderoso de autonomia.",
"Se a aprovação não vem, surgem a dúvida, a ansiedade e a vontade de voltar atrás. Isso mostra o quanto a sua segurança foi terceirizada. Na terapia, ela vai sendo devolvida para onde sempre deveria estar: dentro de você.",
"Pedir opinião é saudável; depender dela para existir é diferente. Observe quantas vezes você já sabia a resposta, mas precisou que ele confirmasse. Essa sabedoria sua merece ser ouvida primeiro.",
"Discordar não é brigar, nem deixar de amar. É existir dentro da relação com pensamento próprio. Se sustentar uma opinião parece arriscado demais, vale perguntar: o que você acredita que perde quando discorda?",
"Na hora, pedir desculpas parece resolver; depois, fica a sensação de ter se traído um pouco. Aprender a diferenciar responsabilidade de medo, “eu errei” de “eu só não quero perder ele”, devolve dignidade às suas palavras e paz à sua consciência.",
"Pode ser um pai exigente, uma mãe que só elogiava o acerto, ou relações em que amor parecia prêmio. Olhar para essa história com acolhimento ajuda a entender por que a aprovação dele pesa tanto hoje, e a não se culpar por isso.",
"A resposta costuma vir rápida e cheia de vida, porque, no fundo, você sabe o que quer. O trabalho é diminuir a distância entre essa vida imaginada e as suas escolhas reais, um passo de cada vez.",
"Amor acolhe e permanece; alívio é a ansiedade respirando por um instante. Se a maior parte do que você sente é alívio, a relação está alimentando mais o seu medo do que o seu coração, e isso merece ser olhado com carinho.",
"Enquanto a autorização não vem, a vida fica em espera. Pergunte-se: quem, de fato, tem o poder de autorizar a sua vida? Retomar esse poder não é rebeldia, é maturidade emocional."
],
[
"Coração acelerado, estômago apertado, vontade de verificar tudo. O corpo entra em alerta como se houvesse um perigo real. Aprender a acalmar esse alarme, antes de agir por impulso, protege você e a relação de desgastes desnecessários.",
"Mesmo quando não encontra nada, o alívio dura pouco, porque a dúvida volta. E quando encontra qualquer coisa fora de contexto, a dor aumenta. A saída não está em vigiar melhor, mas em cuidar da insegurança que pede vigilância.",
"Separar essas duas coisas é essencial: se ele deu motivos reais, a conversa é sobre o comportamento dele; se o medo é antigo, o cuidado é com a sua história. Confundir os dois faz você cobrar do presente uma dívida do passado.",
"A comparação quase nunca é justa: você compara o seu bastidor com o palco da outra. Cada vez que isso acontece, sua autoestima paga a conta. Trabalhar a comparação é também trabalhar a forma como você se enxerga.",
"Nomear o pedido muda tudo: em vez de acusar, você pode dizer “preciso me sentir segura” ou “senti sua falta hoje”. Pedidos claros têm muito mais chance de serem atendidos do que crises de ciúme.",
"No fundo, provocar ciúme é pedir uma prova de amor com medo de pedir diretamente. Só que prova obtida por jogo não gera segurança, gera mais jogo. A conversa honesta, embora mais vulnerável, constrói de verdade.",
"Talvez você relaxasse o corpo, soltasse o celular, voltasse a dormir em paz. Essa imagem não é ingenuidade: é o retrato da segurança que a terapia ajuda a construir por dentro, independente do que o outro faça.",
"O arrependimento mostra que existe uma parte sua que não concorda com o que a ansiedade fez. É com essa parte que a gente trabalha: fortalecendo-a para que, na próxima crise, você tenha escolha, e não só impulso.",
"Evitar a conversa parece proteger a relação, mas o não-dito continua agindo em forma de vigilância e desconfiança. Falar, com calma e no momento certo, pode ser o começo de uma intimidade mais verdadeira."
],
[
"Quando falar do que dói vira risco de abandono, você aprende a sofrer em silêncio. Mas silêncio também distancia: ele não tem como cuidar de uma dor que nunca foi dita. Expressar-se é um direito seu dentro de qualquer relação.",
"Quando vencer vira o objetivo, os dois perdem: um sai por cima e o outro, machucado. Mudar o foco de “quem está certo” para “como resolvemos isso juntos” transforma a briga em conversa, e a conversa, em aproximação.",
"A ruminação repete a cena mil vezes, sempre com o pior desfecho. Dizer na hora, com palavras simples, pode interromper esse ciclo. Você não precisa de um discurso perfeito: precisa de coragem para começar.",
"Ouvir de verdade exige pausar a própria resposta por alguns segundos, e isso se treina. Quando ele se sente ouvido, a defensividade dele também diminui, e a conversa finalmente sai do campo de batalha.",
"Cobrar é, muitas vezes, um pedido que esperou demais para ser feito. E esperar que adivinhem gera uma frustração injusta para os dois. Pedir de forma direta e gentil não é fraqueza: é clareza.",
"O reparo pode ser simples: reconhecer o tom, pedir desculpas pela parte que foi sua, retomar o assunto com calma. Casais não se fortalecem por nunca brigar, mas por saber voltar um para o outro depois da briga.",
"Escreva essa frase, leia em voz alta sozinha, sinta o que ela mexe em você. Muitas vezes, ensaiar em um espaço seguro, como a terapia, é o que transforma coragem imaginada em conversa real.",
"Se a resposta é não, observe o que acontece quando você tenta: ele se cala, se irrita, se afasta? Ou é o seu medo que fala mais alto? Entender isso ajuda a separar o risco real da ameaça que a ansiedade imagina.",
"Esse ouvido treinado pelo medo traduz qualquer apontamento como rejeição. Na terapia, a gente aprende a ouvir a frase como ela é, nem maior, nem mais definitiva, e a responder a partir do presente, não da ferida."
],
[
"Viver assim é exaustivo: por fora, a rotina de casal; por dentro, um luto solitário. Dar nome a esse término interno não obriga você a decidir hoje, mas devolve honestidade à sua própria história.",
"Cada apego pede um adeus diferente: gratidão pelo que foi bom, luto pelo que não foi, coragem para atravessar o vazio. Quando você sabe o que te prende, o caminho para se soltar fica mais claro.",
"Não se trata de contar para se culpar, mas para enxergar: promessa sem mudança é só adiamento da mesma dor. Seus limites podem aprender com essa contagem, em vez de esperar a próxima decepção.",
"Se a imagem dói, ela também pode mover. Você não precisa ter todas as respostas hoje; precisa apenas levar a sério o que essa projeção te mostra sobre o que você não quer mais viver.",
"A ideia não sente sua falta, não te abraça, não muda. Amar uma possibilidade mantém você presa a um futuro que nunca chega. Olhar para quem ele é hoje, não para quem poderia ser, é um ato de lucidez e de amor-próprio.",
"Aceitar, por exemplo, que você fez o que pôde, que amar não foi suficiente, que algumas histórias terminam mesmo com sentimento. Aceitação não apaga a dor, mas impede que ela vire prisão.",
"Imagine a rotina, o humor, a leveza dessa versão sua. Ela não nasce pronta depois do fim: vai sendo construída nas pequenas escolhas de cuidado que você faz desde já, ainda dentro do processo.",
"Anote esses aprendizados como quem anota um compromisso: “não aceito mais sumiços”, “não aceito ser segredo”, “não aceito migalhas”. São esses critérios que protegem o seu próximo capítulo.",
"Se ainda não consegue, tudo bem: desapego não é um botão, é um processo com dias bons e dias de saudade. Cada dia em que você escolhe não voltar para o que te feria é um dia de reconstrução."
],
[
"Pode ser dizer não sem se explicar tanto, marcar um compromisso seu e não desmarcar por qualquer urgência do outro, cuidar do corpo e do descanso. Prioridade se prova na prática, nas escolhas repetidas, não só na intenção.",
"Escolha algo simples e coloque dia e hora, como um compromisso com alguém importante, porque é. Cumprir esse pequeno combinado com você mesma reconstrói a confiança de que a sua vida também te inclui.",
"Retomar um sonho não exige largar tudo de uma vez. Um curso pesquisado, uma conversa, um primeiro passo pequeno já muda a sensação interna: de vida em espera para vida em movimento.",
"Repare no que aparece primeiro: mais calma, mais tempo, mais você. Essa rotina imaginada é um projeto possível, e cada elemento dela pode começar a entrar, aos poucos, na rotina real.",
"Paz, segurança, reciprocidade, leveza: o que você listar vira critério, não só desejo. Critério protege: ele te ajuda a reconhecer cedo o que não merece a sua entrega.",
"Aproxime-se delas, aceite o convite, peça companhia nos dias difíceis. Rede de apoio não é fraqueza: é parte do cuidado com a vida. Quem te conhece de verdade enxerga você mesmo quando você só enxerga a relação.",
"Escreva esse compromisso em uma frase curta e deixe-o visível. Nos dias em que a saudade, a culpa ou o medo apertarem, ele será a sua própria voz te chamando de volta para si.",
"Talvez você dissesse: “vai doer, mas você vai se reencontrar” ou “não era amor tudo aquilo”. Escrever com compaixão para quem você foi é também prometer, para quem você será, um cuidado que não se negocia mais.",
"Como o começo da virada, como o capítulo difícil que te ensinou a se escolher. Essa memória futura não apaga a dor de hoje, ela dá sentido a ela, e força para atravessá-la sem se abandonar."
],
[
"Na terapia, a gente aprende a separar o gatilho da história: o assunto pequeno de hoje pode ser só ele, mas a sensação de não ser ouvida há meses é uma história inteira. Quando você nomeia a história, a briga diminui de tamanho e a conversa ganha chance de resolver.",
"Observe o que acontece com você nesses intervalos: ansiedade, vontade de pedir desculpas por tudo, medo de que ele vá embora. Aprender a atravessar esse tempo sem se anular para encurtar o silêncio é parte importante do cuidado com você dentro da relação.",
"Um exercício simples é perceber o seu corpo quando discorda: se o coração dispara e a voz some, o seu sistema entendeu a divergência como perigo. Com prática e segurança, discordar pode voltar a ser só discordar, sem virar ameaça para o vínculo.",
"Muitas vezes, trocar a acusação pelo pedido muda tudo: em vez de dizer que ele nunca está presente, dizer que você sentiu falta dele naquela semana. Pedido claro não garante que o outro atenda, mas dá à relação uma chance real de responder.",
"Perguntar, em vez de concluir, pode ser um começo: saber se ele está calado porque está cansado ou porque está magoado evita horas de interpretação solitária. A pergunta direta, feita com calma, costuma doer menos do que a certeza imaginada.",
"Reparar também é combinar como vocês querem brigar daqui para a frente: sem gritos, sem sumiços, sem trazer o passado inteiro para a mesa. Acordos feitos fora da briga protegem os dois quando a próxima tensão chegar.",
"Anote, só para você, os temas que você mais evita. Essa lista costuma mostrar exatamente onde a relação precisa de conversa e onde você mais precisa de apoio para sustentar o que sente, sem transformar cada fala em um risco.",
"Na próxima conversa, experimente resumir o que ele disse antes de responder. Esse gesto pequeno sinaliza escuta de verdade e costuma baixar a defensividade dos dois lados, porque ninguém precisa gritar para provar que existe.",
"Você pode honrar o que aprendeu em casa e, ao mesmo tempo, escolher outro caminho: pausar antes de explodir, falar antes de guardar, reparar antes de virar as costas. Padrões aprendidos podem ser desaprendidos, um conflito de cada vez.",
"Guarde essa verdade com carinho: ela não precisa ser dita hoje, nem de uma vez. Na terapia, a gente prepara essa conversa com calma, fortalecendo a sua segurança para que você consiga dizer o que sente sem se perder no medo da resposta."
],
[
"Dividir uma tarefa grande em passos pequenos, com começo visível e recompensa curta, costuma funcionar melhor do que confiar na força de vontade. Na terapia, a gente monta essas estratégias a partir da sua rotina real, e não de um ideal de organização que nunca coube em você.",
"Um esquecimento não resume quem você é. Registrar o que importa fora da cabeça, em um único lugar confiável, alivia a memória e devolve energia para o que só você pode fazer. O objetivo não é virar outra pessoa, é sofrer menos com o seu funcionamento.",
"Perceber os sinais cedo ajuda: inquietação, vontade de chorar, dificuldade de escolher por onde começar. Pausas curtas, movimento e redução de estímulos podem evitar que a aceleração vire uma crise de exaustão no fim do dia.",
"Simplificar também é cuidado: menos sistemas competindo entre si e um método só, mesmo imperfeito, costuma ajudar mais do que dez aplicativos abandonados. A organização que funciona para você é a que você consegue manter nos seus piores dias.",
"Se esses rótulos começaram na infância, eles podem ter moldado a forma como você se enxerga até hoje. Na terapia, a gente revisita essas frases com um olhar novo, separando quem você é do que disseram sobre o seu jeito de funcionar.",
"Nos dias difíceis, experimente trocar a pergunta: em vez de se perguntar por que você não dá conta, pergunte do que o seu cérebro está precisando hoje. Sono, pausa, ajuda e menos estímulos também são respostas legítimas.",
"Criar um ritual de encerramento do dia, anotando o que ficou para amanhã em um lugar só, pode ensinar à sua mente que ela pode soltar. Descanso sem culpa não é prêmio por produtividade: é necessidade básica de qualquer cérebro.",
"Você pode aprender a usar o hiperfoco a seu favor, com alarmes para comer, pausar e encerrar, sem perder a profundidade que ele te dá. Conhecer o próprio ritmo é o que transforma um traço difícil em uma ferramenta conhecida.",
"Falar sobre isso com pessoas seguras, e buscar avaliação profissional quando a suspeita se repete, tira você do lugar solitário do disfarce. Você não precisa provar sofrimento para merecer compreensão e cuidado.",
"Guarde essa resposta: ela é o começo de uma relação mais justa com você mesma. Compreender o seu funcionamento não apaga os desafios, mas devolve a eles o tamanho real, e a você, o direito de se tratar com a gentileza que sempre mereceu."
],
[
"Anote como você acorda por uma semana, sem tentar resolver nada. Esse registro simples ajuda a enxergar o padrão e tira a discussão do campo da impressão: você não está exagerando, está esgotada de forma mensurável.",
"Trate esses sinais como trataria os de uma amiga querida: com preocupação e cuidado, não com cobrança. Na terapia, a gente investiga há quanto tempo eles estão aí e o que mudou na sua vida até eles aparecerem.",
"Faça as contas sem se culpar: horas de trabalho, de cuidado com a casa, com filhos, com a família, com as emoções dos outros. Ver o tamanho real da sua carga ajuda a parar de chamar de incapacidade o que, na verdade, é excesso.",
"Experimente pausas pequenas e programadas, antes da exaustão, como compromisso inegociável do dia. Descansar por prevenção é muito diferente de descansar por colapso, e o seu corpo aprende essa diferença com a repetição.",
"Esses sinais merecem atenção e, quando persistem, avaliação de saúde. Cuidar do corpo e da mente ao mesmo tempo não é exagero: é o caminho mais curto para não transformar esgotamento em um problema maior.",
"Se ninguém percebe o seu limite porque você não deixa transparecer, talvez seja hora de deixar alguém saber. Pedir ajuda quando ainda há alguma reserva é muito mais fácil do que pedir quando ela acaba.",
"Escolha uma fonte só para começar: delegar uma tarefa, renegociar um prazo, encerrar o dia em um horário firme. Recuperação de burnout não acontece com uma grande folga, e sim com mudanças sustentáveis na rotina que te adoeceu.",
"Comece pequeno e sem meta: uma caminhada sem celular, uma música, um café sem pressa. O prazer precisa voltar sem precisar justificar a própria existência, porque uma vida só de obrigações não se sustenta.",
"Cada não que você sustenta protege a sua recuperação. No começo ele vem com culpa e desconforto, depois vira respeito por você. Quem se beneficia do seu sim infinito pode estranhar, mas a sua saúde não é negociável.",
"Guarde esse pedido como um compromisso: ele pode ser o primeiro passo de uma reorganização inteira. Na terapia, a gente transforma esse pedido em plano, com calma e apoio, para você não precisar chegar ao limite de novo para ser ouvida por você mesma."
],
[
"Criar um momento de descarrego antes da cama, anotando em um papel o que ficou pendente e o que preocupa, pode ensinar à mente que ela não precisa guardar tudo para a madrugada. O papel segura o que a sua cabeça pode soltar.",
"Quando acordar no meio da noite, evite transformar a cama em lugar de luta com o sono: luz baixa, nada de relógio, nada de celular. Se o sono não volta em algum tempo, levantar por alguns minutos e voltar com o corpo mais calmo costuma ajudar mais do que insistir tensa.",
"Trocar a cobrança por curiosidade ajuda: em vez de calcular quantas horas restam, observe a respiração e o peso do corpo na cama. O sono não responde bem a ordens, ele chega quando o sistema entende que não há perigo.",
"Leve esse impacto a sério ao organizar o seu dia depois de uma noite ruim: menos cobrança, pausas reais e, se possível, luz natural pela manhã. Um dia mais gentil depois de uma noite difícil também faz parte do cuidado com o sono.",
"Experimente uma última hora do dia sem telas, com luz mais baixa e um ritual repetido: banho, chá, leitura leve. O cérebro aprende por repetição, e um ritual constante vira, com o tempo, um sinal de que é hora de desligar.",
"Escolha uma dessas preocupações para olhar durante o dia, com calma e, se precisar, com apoio. Quando um tema ganha espaço acordado, ele costuma perder força na madrugada, porque já não precisa gritar para ser ouvido.",
"Desacelerar precisa começar antes da cama: diminuir o ritmo no fim da tarde, encerrar pendências possíveis e avisar ao corpo, com gestos repetidos, que o expediente interno acabou. Sono bom se prepara ao longo do dia, não só na última hora.",
"Ajustes pequenos e constantes funcionam melhor do que soluções radicais: horário regular para levantar, cochilos curtos e cedo, café só até o começo da tarde. Se a insônia persistir por semanas, buscar avaliação profissional é cuidado, não exagero.",
"Avise a quem convive com você que as suas noites têm sido difíceis. Ser compreendida nos dias de exaustão diminui a culpa e evita que o cansaço vire conflito com quem você mais quer bem.",
"Guarde essa resposta como motivação concreta: recuperar o sono não é só dormir mais horas, é recuperar a sua vida acordada. Na terapia, a gente olha para a ansiedade e para as emoções que alimentam as suas noites, para o descanso voltar a ser seu."
],
[
"Nomear cada camada ajuda a não se cobrar por uma dor que parece maior do que o esperado: ela é maior mesmo, porque são várias despedidas ao mesmo tempo. Na terapia, a gente olha para cada uma no seu ritmo, sem pressa de fechar o que ainda está aberto.",
"Desconfie de frases como já era para você estar melhor. Quem diz isso geralmente quer ajudar, mas o efeito é silenciar a sua dor. O seu luto não precisa de permissão para durar o tempo que ele durar.",
"Nos dias de data difícil, planejar algum cuidado pode ajudar: companhia, um ritual simples, um momento reservado para lembrar. Antecipar o dia com carinho não evita a saudade, mas impede que ela te encontre totalmente desprotegida.",
"Escolha uma pessoa segura para começar, nem que seja com uma frase curta sobre como você realmente está. Se falar for difícil demais por agora, escrever também é uma forma de tirar a dor do peito e colocar em palavras.",
"Liste o que ainda está desorganizado sem tentar resolver tudo de uma vez. Uma gaveta, uma conta, um compromisso por semana. Reconstrução de vida depois de uma perda é trabalho de formiga, e cada passo pequeno conta.",
"Quando a culpa aparecer em um momento bom, lembre-se do que você desejaria para alguém que você ama na sua situação: você não chamaria a alegria dela de traição. Aplique a você a mesma generosidade que você teria com qualquer pessoa enlutada.",
"Não há pressa nem obrigação de decidir o destino de nada agora. Quando e se você quiser mexer, pode fazer acompanhada, um item de cada vez, parando quando a dor apertar. Despedidas materiais também merecem o seu tempo.",
"Sono, comida e descanso viram prioridade real nesse período, não detalhe. Se os sintomas persistirem ou piorarem, buscar apoio profissional é cuidado básico. Você não precisa atravessar a fase mais dura do luto sem suporte.",
"Essa pergunta não é sobre voltar a ser quem você era: aquela versão pertencia a outra vida. É sobre descobrir, aos poucos, quem você está se tornando depois de tudo, com a sua história inteira incluída, e não apesar dela.",
"Guarde essa ideia: recomeçar pode ser um café com uma amiga, um plano pequeno para o mês que vem, uma manhã em que a dor pesou um pouco menos. Na terapia, a gente cuida da despedida e do recomeço ao mesmo tempo, no ritmo que o seu coração aguenta."
],
[
"Observe o contexto da mudança antes de se culpar: sono, estresse, medicação, relação, saúde. Na terapia, a gente separa essas camadas com calma, porque cada uma pede um cuidado diferente, e nenhuma delas faz de você menos mulher.",
"A conversa pode começar pequena e fora da cama, em um momento tranquilo, falando do que você sente falta e do que gostaria de experimentar. Falar de desejo com naturalidade é uma construção, e ela começa com uma frase dita sem pedir desculpas.",
"Perceber esse padrão já é um passo enorme: o próximo é recuperar a sua voz dentro da intimidade, podendo dizer hoje não, hoje sim, hoje de outro jeito. Limite dito com carinho não afasta quem te respeita, aproxima a relação da verdade.",
"O trabalho aqui não é voltar ao corpo de antes: é fazer as pazes com o corpo de agora, que carrega a sua história inteira. Roupas que te abraçam, movimento que te dá prazer e um olhar menos cruel no espelho fazem parte desse caminho.",
"Buscar acompanhamento médico para os sintomas e conversar sobre as opções de cuidado é um direito seu. Com sono melhor, menos desconforto e energia de volta, o desejo costuma encontrar espaço para reaparecer no seu ritmo.",
"Anote quando a dor aparece, como ela é e o que você sente depois. Levar essa informação organizada a uma consulta ajuda você a ser ouvida. E, na terapia, a gente cuida da parte emocional que anos de dor silenciosa deixam em uma mulher.",
"Pergunte-se de quem é cada frase que você repete sobre si: da sua família, da sua criação, de relações antigas? Devolver o que não é seu e ficar só com o que faz sentido hoje é um dos trabalhos mais libertadores dessa fase.",
"Se a vergonha aparecer, trate-a como uma visitante antiga, não como uma verdade. O seu corpo é seu, a sua história é sua, e se conhecer com respeito é uma forma de cuidado que ninguém pode fazer por você.",
"Resgatar esse espaço pode começar fora da vida íntima: um tempo só seu, algo que te devolva a sensação de ser mulher além das funções. Desejo floresce onde existe uma pessoa inteira, e não só uma lista de tarefas cumpridas.",
"Guarde essa pergunta como um convite aberto: a sua vida afetiva e o seu prazer não terminaram em nenhuma idade. Na terapia, esse tema é recebido com sigilo, respeito e nenhum julgamento, para você se conhecer de novo, no seu tempo."
]
];
var TODAS = [];
TEMAS.forEach(function(t, ti){
t.perguntas.forEach(function(q, qi){ TODAS.push({ n: TODAS.length + 1, tema: t.nome, temaIdx: ti, texto: q, resposta: (RESPOSTAS[ti] && RESPOSTAS[ti][qi]) || "", extra: (EXPANDE[ti] && EXPANDE[ti][qi]) || "" }); });
});
/* a última pergunta de cada tema é a que vai mais fundo: ela ganha destaque no cartão */
var ULTIMAS = new Set();
TEMAS.forEach(function(t, ti){
var ult = null;
TODAS.forEach(function(q){ if (q.temaIdx === ti) ult = q; });
if (ult) ULTIMAS.add(ult.n);
});
/* os temas 12 a 17 do carrossel têm perguntas próprias em TEMAS,
nos índices 10 a 15, como os demais temas principais */
var STORAGE_KEY_REFLETIDAS = 'vitoria-refletidas-v1';
function carregarRefletidas(){
try {
var raw = window.localStorage.getItem(STORAGE_KEY_REFLETIDAS);
if (!raw) return new Set();
var arr = JSON.parse(raw);
if (!Array.isArray(arr)) return new Set();
return new Set(arr.filter(function(n){ return typeof n === 'number' && isFinite(n) && Math.floor(n) === n && n >= 1 && n <= TODAS.length; }));
} catch (e) { return new Set(); }
}
function salvarRefletidas(){
try { window.localStorage.setItem(STORAGE_KEY_REFLETIDAS, JSON.stringify(Array.from(refletidas))); } catch (e) {}
}
var refletidas = carregarRefletidas();
/* o blog abre no primeiro banner, o de Ansiedade no relacionamento (tema 1):
abaixo dele aparecem só as perguntas desse tema, e não as 95 */
var temaAtivo = 1;
var busca = "";
var grid = document.getElementById('qGrid');
var emptyState = document.getElementById('emptyState');
var depState = document.getElementById('depState');
var resultLine = document.getElementById('resultLine');
var chipsBox = document.getElementById('chips');
var checkSvg = '<svg viewBox="0 0 24 24" fill="none" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12.5 9.5 18 20 6.5"/></svg>';
function normalizar(s){
return s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
}
function visiveis(){
return TODAS.filter(function(q){
/* temas dos 306 (deep:) nao usam a lista das 95: as perguntas deles
sao montadas pelo script dos 306 temas, no mesmo #qGrid */
if (!busca && typeof temaAtivo === 'string' && temaAtivo.indexOf('deep:') === 0) return false;
/* Depressão mostra as 9 perguntas de Escolher a si mesma (tema 9),
que já existem no blog, cada uma com o seu Olhar da Psi */
if (!busca && temaAtivo === 'dep') return q.temaIdx === 9;
if (!busca && typeof temaAtivo === 'number' && temaAtivo >= 0 && q.temaIdx !== temaAtivo) return false;
if (busca) return false; /* na busca quem aparece e o card do tema, nao a pergunta */
return true;
});
}
/* os antigos chips de tema viraram o carrossel de banners:
renderChips agora só sincroniza o banner com o tema ativo */
function renderChips(){ sincronizarCarrossel(); }
var abertas = new Set();
var waSvg = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" style="width:16px;height:16px;flex:none"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.9-4.45 9.9-9.91A9.86 9.86 0 0 0 12.04 2Zm0 18.13h-.01a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24a8.2 8.2 0 0 1 8.24 8.25c0 4.54-3.7 8.23-8.24 8.23Zm4.52-6.16c-.25-.13-1.47-.72-1.69-.81-.22-.08-.37-.12-.53.13-.16.24-.62.8-.76.97-.14.16-.28.18-.53.06-.25-.13-1.05-.39-2-1.23-.73-.66-1.23-1.47-1.38-1.72-.13-.25-.01-.38.11-.51.11-.11.25-.28.37-.43.12-.14.16-.25.25-.41.08-.16.04-.31-.02-.43-.06-.13-.53-1.29-.74-1.78-.2-.48-.4-.42-.55-.43h-.47c-.16 0-.43.06-.66.31-.22.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.13.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.6.19 1.13.16 1.56.1.48-.07 1.46-.6 1.79-1.22.33-.62.33-1.15.23-1.26-.1-.1-.23-.16-.48-.29Z"/></svg>';
function cardPara(q){
var card = document.createElement('article');
card.className = 'q-card' + (refletidas.has(q.n) ? ' reflected' : '');
var ehFinal = ULTIMAS.has(q.n);
if (ehFinal) card.classList.add('final-q');
var top = document.createElement('div'); top.className = 'qtop';
var num = document.createElement('span'); num.className = 'qnum'; num.textContent = 'pergunta ' + q.n;
var th = document.createElement('span'); th.className = 'qtheme'; th.textContent = q.tema;
top.appendChild(num); top.appendChild(th);
var txt = document.createElement('p'); txt.className = 'qtext'; txt.textContent = q.texto;
var actions = document.createElement('div'); actions.className = 'q-actions';
var revealBtn = document.createElement('button');
revealBtn.type = 'button'; revealBtn.className = 'reveal';
var aberta = abertas.has(q.n);
revealBtn.setAttribute('aria-expanded', aberta ? 'true' : 'false');
revealBtn.innerHTML = '<span>Ler o olhar da Psi</span><span class="chev" aria-hidden="true">▾</span>';
var btn = document.createElement('button');
btn.type = 'button'; btn.className = 'reflect';
btn.setAttribute('aria-pressed', refletidas.has(q.n) ? 'true' : 'false');
btn.innerHTML = checkSvg + '<span>' + (refletidas.has(q.n) ? 'Refletida' : 'Já refleti sobre essa') + '</span>';
btn.addEventListener('click', function(){ alternar(q.n); });
actions.appendChild(revealBtn); actions.appendChild(btn);
var detail = document.createElement('div');
detail.className = 'q-detail';
detail.hidden = !aberta;
var ansBox = document.createElement('div');
var ansLabel = document.createElement('span'); ansLabel.className = 'ans-label'; ansLabel.textContent = 'O olhar da Psi';
var ansText = document.createElement('p'); ansText.className = 'ans-text'; ansText.textContent = q.resposta;
ansBox.appendChild(ansLabel); ansBox.appendChild(ansText);
if (q.extra){
var ansExtra = document.createElement('p'); ansExtra.className = 'ans-text'; ansExtra.textContent = q.extra;
ansBox.appendChild(ansExtra);
}
detail.appendChild(ansBox);
var invite = document.createElement('div'); invite.className = 'invite';
var invTop = document.createElement('div'); invTop.className = 'invite-top';
var foto = document.createElement('img');
foto.className = 'invite-photo'; foto.loading = 'lazy'; foto.src = '/assets/vitoria.webp';
foto.alt = 'Vitória Ribeiro, psicóloga';
var invTxt = document.createElement('div');
var invB = document.createElement('b'); invB.textContent = 'Essa pergunta tocou em você?';
var invS = document.createElement('span'); invS.textContent = 'Na terapia, a gente olha para isso juntas, com calma e sem julgamentos. Sou a Vitória Ribeiro, psicóloga · CRP 11/22075.';
invTxt.appendChild(invB); invTxt.appendChild(invS);
invTop.appendChild(foto); invTop.appendChild(invTxt);
var wa = document.createElement('a');
wa.className = 'btn small'; wa.target = '_blank'; wa.rel = 'noopener';
wa.href = 'https://wa.me/5547996203867?text=' + encodeURIComponent('Olá, Vitória! A pergunta ' + q.n + ' do programa, “' + q.texto + '”, me tocou, e quero conversar sobre terapia.');
wa.innerHTML = waSvg + '<span>Falar comigo no WhatsApp</span>';
invite.appendChild(invTop); invite.appendChild(wa);
detail.appendChild(invite);
revealBtn.addEventListener('click', function(){
var open = detail.hidden;
detail.hidden = !open;
revealBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
if (open) abertas.add(q.n); else abertas.delete(q.n);
});
card.appendChild(top);
if (ehFinal){
var fb = document.createElement('span'); fb.className = 'final-badge'; fb.textContent = 'A pergunta mais profunda do tema';
card.appendChild(fb);
}
card.appendChild(txt);
if (ehFinal){
var fn = document.createElement('p'); fn.className = 'final-note'; fn.textContent = 'Guarde esta para o fim: é a pergunta que costuma mexer mais fundo neste tema. Responda sem pressa, no seu tempo.';
card.appendChild(fn);
}
card.appendChild(actions); card.appendChild(detail);
return card;
}
function alternar(n){
if (refletidas.has(n)) refletidas.delete(n); else refletidas.add(n);
salvarRefletidas();
render();
}
/* ---------- indicador de reflexão por tema ----------
Conta, para cada tema, quantas perguntas a visitante já refletiu e quais
(pela posição da pergunta dentro do tema). As marcas ficam salvas no
navegador (localStorage, chave vitoria-refletidas-v1) e voltam ao
recarregar a página, já indexadas por tema. */
function statsTema(ti){
var total = 0, feitas = [];
TODAS.forEach(function(q){
if (q.temaIdx === ti){
total++;
if (refletidas.has(q.n)) feitas.push(total);
}
});
return { total: total, feitas: feitas };
}
function listarPosicoes(arr){
if (arr.length <= 1) return arr.join('');
return arr.slice(0, -1).join(', ') + ' e ' + arr[arr.length - 1];
}
function atualizarIndicadoresTema(){
document.querySelectorAll('.bc-ref').forEach(function(el){
var ti = parseInt(el.getAttribute('data-ref'), 10);
if (isNaN(ti)) return;
var st = statsTema(ti);
var txt = el.querySelector('.bc-ref-txt');
var bar = el.querySelector('.bc-ref-bar i');
if (txt){
if (!st.feitas.length) txt.textContent = 'Você ainda não refletiu sobre nenhuma pergunta deste tema.';
else txt.textContent = 'Você já refletiu sobre ' + st.feitas.length + ' de ' + st.total + ' perguntas deste tema: ' + (st.feitas.length === 1 ? 'a pergunta ' : 'as perguntas ') + listarPosicoes(st.feitas) + '.';
}
if (bar) bar.style.width = (st.total ? (st.feitas.length / st.total * 100) : 0) + '%';
});
}
/* cada tema abre com 4 perguntas visiveis; se tiver mais, a linha
"Mostrar mais perguntas" expande a lista do tema do jeito que ela
ja era. Comecando com 4, o bloco de artigos relacionados sobe na
pagina e aparece mais cedo. Busca e "todas as perguntas" mostram
tudo, sem corte. Trocar de tema recolhe de novo. */
var PERGUNTAS_VISIVEIS = 4;
var perguntasExpandidas = false;
var chavePerguntas = null;
var qMoreBox = document.getElementById('qMore');
var qMoreBtn = document.getElementById('qMoreBtn');
if (qMoreBtn){
qMoreBtn.addEventListener('click', function(){
perguntasExpandidas = !perguntasExpandidas;
render();
if (!perguntasExpandidas && qMoreBox){
var redQ = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
window.setTimeout(function(){ qMoreBox.scrollIntoView({ behavior: redQ ? 'auto' : 'smooth', block: 'center' }); }, 40);
}
});
}
function render(){
renderChips();
var chaveAtual = busca ? 'busca' : String(temaAtivo);
if (chaveAtual !== chavePerguntas){ chavePerguntas = chaveAtual; perguntasExpandidas = false; }
var lista = visiveis();
var ehTema = !busca && temaAtivo !== -1;
var cortar = ehTema && !perguntasExpandidas && lista.length > PERGUNTAS_VISIVEIS;
grid.innerHTML = '';
(cortar ? lista.slice(0, PERGUNTAS_VISIVEIS) : lista).forEach(function(q){ grid.appendChild(cardPara(q)); });
grid.style.display = '';
if (depState) depState.hidden = true;
var totalVis = lista.length;
if (!busca && typeof temaAtivo === 'string' && temaAtivo.indexOf('deep:') === 0 && window.__renderDeepTema){
totalVis += window.__renderDeepTema(temaAtivo.slice(5), grid, (ehTema && !perguntasExpandidas) ? PERGUNTAS_VISIVEIS : 0);
}
/* busca de cards: montada pelo script do catalogo, em #nfBuscaCards */
if (qMoreBox && qMoreBtn){
var temMais = ehTema && totalVis > PERGUNTAS_VISIVEIS;
qMoreBox.hidden = !temMais;
if (temMais){
qMoreBtn.setAttribute('aria-expanded', perguntasExpandidas ? 'true' : 'false');
qMoreBtn.textContent = perguntasExpandidas
? 'Mostrar menos perguntas'
: 'Mostrar mais perguntas (mais ' + (totalVis - PERGUNTAS_VISIVEIS) + ')';
}
}
emptyState.hidden = totalVis > 0;
/* o indicador de reflexão fica só nos cartões do carrossel (.bc-ref),
atualizado por atualizarIndicadoresTema() abaixo */
var allBtn2 = document.getElementById('allQuestionsBtn');
if (allBtn2) allBtn2.classList.toggle('on', temaAtivo === -1 && !busca);
atualizarIndicadoresTema();
if (window.__atualizarRefsDeep) window.__atualizarRefsDeep();
if (window.__syncTemasPanel) window.__syncTemasPanel();
if (window.__atualizarArtigosDoTema) window.__atualizarArtigosDoTema();
}
document.getElementById('searchInput').addEventListener('input', function(e){
busca = normalizar(e.target.value.trim());
render();
});
/* ---------- blog: carrossel de banners por tema ---------- */
var bcTrack = document.getElementById('bcTrack');
var bcSlides = bcTrack ? Array.prototype.slice.call(bcTrack.querySelectorAll('.bc-slide')) : [];
var bcDotsBox = document.getElementById('bcDots');
var bcCounter = document.getElementById('bcCounter');
var bcAllBtn = document.getElementById('bcAllBtn');
var bcDots = [];
function temaDoSlide(i){
var v = bcSlides[i].getAttribute('data-tema');
if (v === 'dep') return 'dep';
if (v && v.indexOf('deep:') === 0) return v;
return parseInt(v, 10);
}
function indiceDoTema(t){
for (var i = 0; i < bcSlides.length; i++){ if (temaDoSlide(i) === t) return i; }
return -1;
}
/* a esteira acompanha a altura do tema que esta na tela: sem isso, ela
fica com a altura do cartao mais alto entre os 324 e sobra um vao em
branco embaixo dos temas mais curtos, antes da barra de progresso */
function ajustarAlturaCarrossel(){
if (!bcTrack || !bcSlides.length) return;
var idx = busca ? -1 : indiceDoTema(temaAtivo);
if (idx < 0){
var alvoBc = bcTrack.scrollLeft, menorBc = Infinity;
idx = 0;
bcSlides.forEach(function(s, i){
var dist = Math.abs((s.offsetLeft - bcTrack.offsetLeft) - alvoBc);
if (dist < menorBc){ menorBc = dist; idx = i; }
});
}
var slide = bcSlides[idx];
if (!slide) return;
var h = slide.offsetHeight;
if (h > 0) bcTrack.style.height = h + 'px';
else bcTrack.style.height = '';
}
function sincronizarCarrossel(){
if (!bcSlides.length) return;
var idx = busca ? -1 : indiceDoTema(temaAtivo);
bcSlides.forEach(function(s, i){ s.classList.toggle('on', i === idx); });
var bcBar = document.getElementById('bcProgressBar');
var bcProg = document.getElementById('bcProgress');
if (bcBar) bcBar.style.width = (idx >= 0 ? ((idx + 1) / bcSlides.length * 100) : 0) + '%';
if (bcProg && idx >= 0) bcProg.setAttribute('aria-valuenow', String(idx + 1));
if (bcCounter){
if (busca) bcCounter.textContent = 'Busca em todos os temas';
else if (temaAtivo === -1) bcCounter.textContent = 'Todas as 155 perguntas';
else if (idx >= 0){
var tSlide = temaDoSlide(idx);
var nPerg = tSlide === 'dep' ? TEMAS[9].perguntas.length : (typeof tSlide === 'number' && TEMAS[tSlide] ? TEMAS[tSlide].perguntas.length : (typeof tSlide === 'string' && tSlide.indexOf('deep:') === 0 && window.__deepCount ? window.__deepCount(tSlide) : 0));
bcCounter.textContent = 'Tema ' + (idx + 1) + ' de ' + bcSlides.length + ' · ' + nPerg + ' perguntas abaixo';
}
else bcCounter.textContent = '';
}
if (bcAllBtn) bcAllBtn.classList.toggle('on', temaAtivo === -1 && !busca);
ajustarAlturaCarrossel();
/* mede de novo no quadro seguinte: o texto do indicador de reflexao
do cartao e preenchido depois, na mesma renderizacao, e pode
mudar a altura do tema ativo */
window.requestAnimationFrame(function(){ ajustarAlturaCarrossel(); });
}
/* ---------- endereços próprios por tema (/tema/<slug>) ----------
Cada tema do carrossel ganha um endereço estável gerado do título:
minúsculas, sem acento, palavras separadas por hífen, no formato
/tema/<slug> (ex.: /tema/ansiedade-no-relacionamento). Se dois
títulos gerarem o mesmo endereço, o desempate é pelo pilar do tema
e, se ainda assim repetir, pelo número do tema no carrossel, então
nenhum endereço se repete. A lista é calculada na hora, a partir dos
cartões que estiverem no carrossel, na ordem deles.
sincronizarEnderecoTema() é chamada em toda troca de tema (setas,
dedo, painel Temas, sugestão da busca, botões dos cartões) e atualiza
a barra de endereços e o título da aba. O botão voltar do navegador
é tratado no script de navegação, com estas mesmas funções. */
var TITULO_DO_SITE = document.title;
var ultimoSlugTema = null;
function slugificarTema(texto){
return String(texto || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
}
function slugsDosTemas(){
var usados = {}, lista = [];
bcSlides.forEach(function(s, i){
var base = slugificarTema(s.getAttribute('data-nome')) || ('tema-' + (i + 1));
var slug = base;
if (usados[slug]){
var kickEl = s.querySelector('.bc-kicker');
var kickTxt = kickEl ? kickEl.textContent : '';
var mPilar = kickTxt.match(/Pilar\s+\d+\s*·\s*([^·]+)/);
var porPilar = mPilar ? slugificarTema(mPilar[1].trim()) : '';
if (porPilar && !usados[base + '-' + porPilar]) slug = base + '-' + porPilar;
else slug = base + '-' + (i + 1);
var n = 2;
while (usados[slug]){ slug = base + '-' + (i + 1) + '-' + n; n++; }
}
usados[slug] = true;
lista.push(slug);
});
return lista;
}
function indiceDoSlugTema(slug){
if (!slug) return -1;
var lista = slugsDosTemas();
for (var i = 0; i < lista.length; i++){ if (lista[i] === slug) return i; }
return -1;
}
function slugDaUrlTema(){
var m = String(window.location.pathname || '').match(/\/tema\/([a-z0-9-]+)\/?$/);
if (m) return m[1];
var h = String(window.location.hash || '').match(/^#\/tema\/([a-z0-9-]+)\/?$/);
return h ? h[1] : null;
}
/* Atualiza endereço e título da aba para o tema de índice idx.
empurrar=true cria uma entrada nova no histórico (troca feita pela
visitante); com window.__temaSemPush ligado (abertura direta do link
ou navegação pelo botão voltar/avançar), só substitui a entrada
atual, para o histórico não ganhar entradas duplicadas. */
function sincronizarEnderecoTema(idx, empurrar){
if (idx < 0 || idx >= bcSlides.length) return;
var slug = slugsDosTemas()[idx];
if (!slug) return;
var nome = bcSlides[idx].getAttribute('data-nome') || '';
if (nome) document.title = nome + ' | Vitória Ribeiro, Psicóloga Online';
var alvo = '/tema/' + slug;
if (window.location.pathname !== alvo){
try {
if (empurrar && !window.__temaSemPush && ultimoSlugTema !== slug) history.pushState({ temaSlug: slug }, '', alvo);
else history.replaceState({ temaSlug: slug }, '', alvo);
} catch(e){}
}
ultimoSlugTema = slug;
}
window.__slugDaUrlTema = slugDaUrlTema;
window.__slugsDosTemas = slugsDosTemas;
window.__indiceDoSlugTema = indiceDoSlugTema;
window.__sincronizarEnderecoTema = sincronizarEnderecoTema;
window.__tituloDoSite = TITULO_DO_SITE;
window.__resetSlugTema = function(){ ultimoSlugTema = null; };
function ativarImagem(img, prioridade){
if (!img) return;
if (img.complete && img.naturalWidth){ img.classList.add('carregada'); return; }
img.loading = 'eager';
try { img.fetchPriority = prioridade || 'high'; } catch(e){}
var ds = img.getAttribute('data-src');
var s = img.getAttribute('src') || ds;
if (ds && !img.getAttribute('src')){ img.removeAttribute('srcset'); img.removeAttribute('sizes'); }
if (s && !img.dataset.ativada){ img.dataset.ativada = '1'; img.src = s; }
}
window.__ativarImagem = ativarImagem;
function ativarSlide(idx){
[idx - 1, idx, idx + 1].forEach(function(j){
if (j < 0 || j >= bcSlides.length) return;
ativarImagem(bcSlides[j].querySelector('.bc-media img'), j === idx ? 'high' : 'low');
});
}
function irParaSlide(i, imediato){
if (!bcSlides.length || !bcTrack) return;
var idx = ((i % bcSlides.length) + bcSlides.length) % bcSlides.length;
var slide = bcSlides[idx];
ativarSlide(idx);
var reduz = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
bcTrack.scrollTo({ left: slide.offsetLeft - bcTrack.offsetLeft, behavior: (imediato || reduz) ? 'auto' : 'smooth' });
var t = temaDoSlide(idx);
if (t !== temaAtivo){ temaAtivo = t; render(); } else { sincronizarCarrossel(); }
sincronizarEnderecoTema(idx, true);
}
function posicionarCarrossel(){
if (!bcSlides.length || !bcTrack) return;
var idx = indiceDoTema(temaAtivo);
if (idx < 0) idx = 0;
var slide = bcSlides[idx];
ativarSlide(idx);
bcTrack.scrollTo({ left: slide.offsetLeft - bcTrack.offsetLeft, behavior: 'auto' });
ajustarAlturaCarrossel();
}
/* recalcula a altura da esteira quando a janela muda de tamanho, quando
a pagina termina de carregar e quando as fontes chegam (o texto pode
mudar de altura com a troca da fonte) */
window.addEventListener('resize', ajustarAlturaCarrossel);
window.addEventListener('load', ajustarAlturaCarrossel);
if (document.fonts && document.fonts.ready) document.fonts.ready.then(function(){ ajustarAlturaCarrossel(); });
/* sem bolinhas individuais: com 324 temas, o rodape do carrossel usa a
barra de progresso atualizada em sincronizarCarrossel() */
var bcPrev = document.getElementById('bcPrev');
var bcNext = document.getElementById('bcNext');
if (bcPrev) bcPrev.addEventListener('click', function(){ var i = indiceDoTema(temaAtivo); irParaSlide((i < 0 ? 0 : i) - 1, false); });
if (bcNext) bcNext.addEventListener('click', function(){ var i = indiceDoTema(temaAtivo); irParaSlide((i < 0 ? -1 : i) + 1, false); });
if (bcAllBtn) bcAllBtn.addEventListener('click', function(){ temaAtivo = -1; render(); });
var allQuestionsBtn = document.getElementById('allQuestionsBtn');
if (allQuestionsBtn) allQuestionsBtn.addEventListener('click', function(){
temaAtivo = -1; busca = '';
var si = document.getElementById('searchInput');
if (si) si.value = '';
render();
var g = document.getElementById('qGrid');
if (g){
var red = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
window.setTimeout(function(){ g.scrollIntoView({ behavior: red ? 'auto' : 'smooth', block: 'start' }); }, 60);
}
});
var depAllBtn = document.getElementById('depAllBtn');
if (depAllBtn) depAllBtn.addEventListener('click', function(){ temaAtivo = -1; render(); });
if (bcTrack){
var bcTimer = null;
bcTrack.addEventListener('scroll', function(){
if (bcTimer) clearTimeout(bcTimer);
bcTimer = setTimeout(function(){
var alvo = bcTrack.scrollLeft, melhor = 0, menor = Infinity;
bcSlides.forEach(function(s, i){
var dist = Math.abs((s.offsetLeft - bcTrack.offsetLeft) - alvo);
if (dist < menor){ menor = dist; melhor = i; }
});
var t = temaDoSlide(melhor);
ativarSlide(melhor);
if (t !== temaAtivo){ temaAtivo = t; render(); } else { sincronizarCarrossel(); }
/* troca de tema pelo dedo: o endereço e o título acompanham */
sincronizarEnderecoTema(melhor, true);
}, 110);
}, { passive: true });
}
/* botão convidativo de cada cartão de tema: seleciona o tema e desce
até as perguntas dele, já estendidas abaixo do carrossel */
document.querySelectorAll('[data-ver-perguntas]').forEach(function(b){
b.addEventListener('click', function(){
var slide = b.closest('.bc-slide');
var i = bcSlides.indexOf(slide);
if (i >= 0) irParaSlide(i, false);
var alvo = document.getElementById('qHead') || document.getElementById('qGrid');
if (alvo){
var red = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
window.setTimeout(function(){ alvo.scrollIntoView({ behavior: red ? 'auto' : 'smooth', block: 'start' }); }, 80);
}
});
});
render();