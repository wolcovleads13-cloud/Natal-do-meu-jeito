// Conteúdo do Mundo Conecta — Natal do Meu Jeito. Texto em português do Brasil.
// Regras: sem diagnóstico, sem promessa clínica, sem presumir religião ou clima; escolhas sem resposta certa.

// ---------- 30 cartões de comunicação ----------
export const CARD_GROUPS = [
  { id: 'resp', nome: 'Responder', cor: 'g1' },
  { id: 'prec', nome: 'Eu preciso', cor: 'g2' },
  { id: 'amb', nome: 'Como está aqui', cor: 'g3' },
  { id: 'part', nome: 'Participar', cor: 'g4' },
  { id: 'perg', nome: 'Perguntar', cor: 'g5' },
  { id: 'sent', nome: 'Como me sinto', cor: 'g6' }
];
export const CARDS = [
  ['sim', 'Sim', 'resp'], ['nao', 'Não', 'resp'], ['nao_sei', 'Não sei', 'resp'], ['mais_tarde', 'Mais tarde', 'resp'], ['outra', 'Quero outra coisa', 'resp'],
  ['ajuda', 'Quero ajuda', 'prec'], ['parar', 'Quero parar', 'prec'], ['pausa', 'Quero uma pausa', 'prec'], ['agua', 'Quero água', 'prec'], ['comer', 'Quero comer', 'prec'], ['banheiro', 'Quero ir ao banheiro', 'prec'], ['dor', 'Algo dói ou incomoda', 'prec'], ['calor', 'Estou com calor', 'prec'],
  ['alto', 'Está muito alto', 'amb'], ['claro', 'Está muito claro', 'amb'], ['sozinho', 'Quero ficar sozinho um pouco', 'amb'], ['descansar', 'Quero descansar', 'amb'], ['ir_embora', 'Quero ir embora', 'amb'],
  ['observar', 'Quero só observar', 'part'], ['participar', 'Quero participar', 'part'], ['brincar', 'Quero brincar', 'part'], ['brinquedo', 'Quero meu brinquedo', 'part'], ['historia', 'Quero uma história', 'part'], ['familia', 'Quero ficar com minha família', 'part'],
  ['depois', 'O que vem depois?', 'perg'], ['tempo', 'Quanto tempo falta?', 'perg'], ['mudou', 'O plano mudou?', 'perg'],
  ['feliz', 'Estou feliz', 'sent'], ['preocupado', 'Estou preocupado', 'sent'], ['cansado', 'Estou cansado', 'sent']
].map(([id, rotulo, grupo]) => ({ id, rotulo, grupo }));
export const QUICK = ['sim', 'nao', 'ajuda', 'pausa', 'parar'];

// ---------- atividades (Agora e Depois, Rotina, Timer) ----------
export const ACTIVITIES = [
  ['esperar', 'Esperar um pouco'], ['presente', 'Abrir presentes'], ['ceia', 'Hora da ceia'], ['visita', 'Receber visitas'], ['arvore', 'Ver a árvore'],
  ['brincar', 'Brincar'], ['historia', 'Ler uma história'], ['carro', 'Ir de carro'], ['casa', 'Voltar para casa'], ['descansar', 'Descansar'],
  ['maos', 'Lavar as mãos'], ['roupa', 'Trocar de roupa'], ['mesa', 'Arrumar a mesa'], ['ola', 'Dizer oi do meu jeito'], ['musica', 'Ouvir música'],
  ['foto', 'Hora da foto (se eu quiser)'], ['cama', 'Dormir'], ['banheiro', 'Ir ao banheiro'], ['comer', 'Comer'], ['agua', 'Beber água'], ['mudou', 'O plano mudou']
].map(([id, rotulo]) => ({ id, rotulo }));
export const actById = id => ACTIVITIES.find(a => a.id === id) || { id, rotulo: id };

// ---------- 4 rotinas prontas ----------
export const ROUTINES = {
  ceia: { nome: 'Ceia em casa', passos: ['maos', 'roupa', 'mesa', 'ola', 'ceia', 'descansar', 'presente', 'cama'] },
  visita: { nome: 'Visita a outra casa', passos: ['roupa', 'carro', 'ola', 'brincar', 'ceia', 'descansar', 'carro', 'casa'] },
  dia: { nome: 'Dia de Natal', passos: ['comer', 'presente', 'brincar', 'historia', 'descansar', 'ceia', 'musica', 'cama'] },
  mudou: { nome: 'O plano mudou', passos: ['mudou', 'esperar', 'descansar', 'historia', 'comer', 'casa'] }
};

// ---------- 6 histórias ----------
// Cada página: cena (spec para scenes.js), texto, e opcionalmente escolhas (todas válidas, nenhuma errada).
export const STORIES = [
  { id: 'arvore', titulo: 'Pandora e a árvore', capa: 'arvore', paginas: [
    { cena: 'sala-arvore-vazia', texto: 'Na casa da Pandora, alguém trouxe uma árvore. Ela ainda está sem enfeites.' },
    { cena: 'caixa-enfeites', texto: 'Tem uma caixa cheia de enfeites: bolas, estrelas, laços. Alguns brilham.', escolhas: [
      ['observar', 'Olhar a caixa', 'Pandora olhou cada enfeite com calma. Olhar também é participar.'],
      ['participar', 'Escolher um enfeite', 'Pandora escolheu uma bola azul, da cor dos olhos dela.']] },
    { cena: 'sala-arvore-meia', texto: 'A família coloca os enfeites. Cada pessoa coloca do seu jeito. Não existe jeito errado.' },
    { cena: 'sofa-pandora', texto: 'Quando cansou, Pandora deitou no tapete para descansar. A árvore continuou lá, bonita, esperando.' },
    { cena: 'sala-arvore-cheia', texto: 'Algumas famílias enfeitam árvores. Outras celebram de outros jeitos. Todo jeito pode ser bom.' }
  ] },
  { id: 'visita', titulo: 'Chegou visita', capa: 'visita', paginas: [
    { cena: 'porta-fechada', texto: 'Ding-dong. Alguém tocou a campainha da casa da Pandora.' },
    { cena: 'porta-aberta', texto: 'Chegaram a tia e o primo. Eles falam alto de alegria.', escolhas: [
      ['ola', 'Acenar de longe', 'Pandora acenou com a pata, de longe. Foi um oi do jeito dela.'],
      ['sozinho', 'Ficar um pouco no quarto', 'Pandora foi para o quarto um pouquinho. Depois voltou quando quis.']] },
    { cena: 'sala-visitas', texto: 'Ninguém precisa abraçar se não quiser. Dá para dizer oi com a mão, com um sorriso ou com um cartão.' },
    { cena: 'brincar-primo', texto: 'Mais tarde, Pandora mostrou o brinquedo favorito para o primo. Ou só ficou perto. Os dois jeitos valem.' }
  ] },
  { id: 'ceia', titulo: 'A hora da ceia', capa: 'ceia', paginas: [
    { cena: 'mesa-posta', texto: 'A mesa está pronta. Tem muitos pratos, cheiros e cores.' },
    { cena: 'mesa-pandora', texto: 'Pandora pode escolher o que quer comer. Pode comer só o que já conhece.', escolhas: [
      ['comer', 'Comer o que conheço', 'Pandora pegou arroz, que ela já conhece e gosta.'],
      ['observar', 'Só olhar os pratos', 'Pandora olhou os pratos novos. Talvez prove outro dia. Talvez não. Tudo bem.']] },
    { cena: 'mesa-barulho', texto: 'Se ficar barulhento, Pandora pode mostrar o cartão "Está muito alto" ou pedir uma pausa.' },
    { cena: 'sofa-pandora', texto: 'Depois da ceia, cada um descansa do seu jeito. Pandora escolheu o cantinho tranquilo.' }
  ] },
  { id: 'presentes', titulo: 'Os presentes', capa: 'presente', paginas: [
    { cena: 'presentes-arvore', texto: 'Embaixo da árvore tem pacotes coloridos. Pandora quer saber o que tem dentro.' },
    { cena: 'pandora-espera', texto: 'Às vezes é preciso esperar. A Hora da Pandora mostra quanto tempo falta.' },
    { cena: 'presente-aberto', texto: 'Quando chegou a hora, Pandora abriu o presente. Era um cachecol novo!', escolhas: [
      ['feliz', 'Gostei', 'Pandora balançou o rabo. Ela gostou.'],
      ['nao_sei', 'Não sei se gostei', 'Pandora não sabia se tinha gostado. Pode demorar para saber. Tudo bem.']] },
    { cena: 'pandora-cachecol', texto: 'Ganhar presente pode dar alegria, surpresa ou nenhuma dessas coisas. Todo sentimento cabe aqui.' }
  ] },
  { id: 'mudou', titulo: 'O plano mudou', capa: 'mudou', paginas: [
    { cena: 'janela-espera', texto: 'Pandora esperava a vovó chegar às seis horas.' },
    { cena: 'telefone', texto: 'A família avisou: a vovó vai chegar mais tarde. O plano mudou.' },
    { cena: 'pandora-pensa', texto: 'Quando o plano muda, Pandora pode perguntar o que vem depois.', escolhas: [
      ['depois', 'Perguntar o que vem depois', 'A família mostrou o quadro Agora e Depois: agora, história. Depois, a vovó chega.'],
      ['descansar', 'Descansar enquanto espera', 'Pandora deitou no tapete. Esperar descansando também é um jeito.']] },
    { cena: 'carro-chega', texto: 'Mais tarde, o carro da vovó chegou. Planos mudam. A gente pode fazer um plano novo junto.' }
  ] },
  { id: 'pausa', titulo: 'Uma pausa para a Pandora', capa: 'pausa', paginas: [
    { cena: 'festa-luzes', texto: 'Na festa tem luzes que piscam, música e muita gente falando ao mesmo tempo.' },
    { cena: 'pandora-orelhas', texto: 'Pandora sentiu que era coisa demais para as orelhas dela.' },
    { cena: 'cantinho', texto: 'Ela mostrou o cartão "Quero uma pausa" e foi para um lugar mais calmo.', escolhas: [
      ['brinquedo', 'Abraçar o brinquedo', 'Pandora abraçou o urso de pelúcia.'],
      ['descansar', 'Deitar quietinha', 'Pandora deitou e ficou quietinha, olhando a lua.']] },
    { cena: 'pandora-volta', texto: 'Quando quis, Pandora voltou para a festa. Ou ficou mais um pouco. Ela escolhe.' }
  ] }
];

// ---------- Cantinho tranquilo ----------
export const QUIET_SCENES = [
  { id: 'lua', nome: 'Noite de lua' },
  { id: 'casinha', nome: 'Casinha quentinha' },
  { id: 'jardim', nome: 'Jardim de verão' }
];
export const QUIET_SOUNDS = [
  { id: 'chuva', nome: 'Chuva fininha' }, { id: 'mar', nome: 'Ondas do mar' }, { id: 'ruido', nome: 'Som de ventinho' }
];

// ---------- Cartinha ----------
export const LETTER_WISHES = [
  ['arvore', 'Ver a árvore'], ['historia', 'Ouvir uma história'], ['brincar', 'Brincar'], ['familia', 'Ficar com minha família'],
  ['descansar', 'Ter um tempo tranquilo'], ['musica', 'Ouvir música'], ['ceia', 'Comer o que eu gosto'], ['presente', 'Ganhar uma surpresa'],
  ['brinquedo', 'Brincar com meu brinquedo'], ['observar', 'Olhar as luzes'], ['sozinho', 'Ter um cantinho só meu'], ['estrela', 'Ver as estrelas']
].map(([id, rotulo]) => ({ id, rotulo }));
export const LETTER_WORDS = ['calma', 'alegria', 'carinho', 'silêncio', 'brincadeira', 'abraço (se eu quiser)', 'música', 'tempo', 'família', 'luz'];
export const LETTER_DECOR = ['estrela', 'floco', 'coracao', 'sino', 'laco', 'pandora_pata'];

// ---------- Brincadeiras ----------
export const MEMORY_ITEMS = ['arvore', 'presente', 'estrela', 'meia', 'sino', 'cartinha', 'bengala', 'laco'];
export const MATCH_PAIRS = [
  ['presente', 'Presente', 'laco', 'Laço'], ['arvore', 'Árvore', 'estrela', 'Estrela'], ['ceia', 'Ceia', 'mesa', 'Mesa'],
  ['agua', 'Água', 'comer', 'Prato'], ['cama', 'Cama', 'lua', 'Lua'], ['musica', 'Música', 'alto', 'Som']
];
export const COLORS = [
  { id: 'vermelho', nome: 'Vermelho', hex: '#C24B45', forma: 'círculo' },
  { id: 'verde', nome: 'Verde', hex: '#3E7D5F', forma: 'triângulo' },
  { id: 'azul', nome: 'Azul', hex: '#4FA6DB', forma: 'quadrado' },
  { id: 'amarelo', nome: 'Amarelo', hex: '#E9C46A', forma: 'estrela' }
];

// ---------- Árvore ----------
export const ORNAMENTS = ['bola_vermelha', 'bola_azul', 'bola_dourada', 'estrela', 'laco', 'sino', 'bengala', 'floco', 'coracao', 'pinha', 'meia', 'pandora_pata'];
export const ORN_NAMES = { bola_vermelha: 'bola vermelha', bola_azul: 'bola azul', bola_dourada: 'bola dourada', estrela: 'estrela', laco: 'laço', sino: 'sino', bengala: 'bengala doce', floco: 'floco', coracao: 'coração', pinha: 'pinha', meia: 'meia', pandora_pata: 'patinha da Pandora' };
export const TREE_SPOTS = [[50, 12], [44, 26], [57, 27], [38, 40], [50, 39], [63, 41], [33, 54], [45, 53], [57, 55], [68, 54], [28, 68], [40, 67], [52, 69], [64, 68], [74, 69]];

// ---------- Família ----------
export const GUIDE = [
  { fase: 'Antes', titulo: 'Antes da comemoração', itens: [
    'Conte com antecedência onde vai ser, quem deve estar lá e o que pode acontecer. Use a Rotina como mapa, não como obrigação.',
    'Leia juntos a história "Chegou visita" ou "O plano mudou" nos dias anteriores, se a criança quiser.',
    'Combine um lugar calmo na casa da festa e mostre o cartão "Quero uma pausa". Ele vale sempre, sem precisar explicar.',
    'Leve o que ajuda a criança a ficar confortável: roupa conhecida, fone, brinquedo, comida que ela já aceita.',
    'Avise os parentes, se fizer sentido: ninguém precisa abraçar, beijar ou falar se a criança não quiser.'
  ] },
  { fase: 'Durante', titulo: 'Durante a ceia ou a visita', itens: [
    'Ofereça escolhas simples: ficar na mesa ou perto dela, comer o que conhece, observar em vez de participar.',
    'Use a Hora da Pandora para mostrar quanto falta para algo combinado. O fim do timer não garante que o evento aconteça na hora: se atrasar, use "O plano mudou".',
    'Água, comida, banheiro, ajuda e descanso nunca dependem de esperar o timer nem de terminar uma atividade.',
    'Se o ambiente ficar intenso, vá ao lugar calmo antes, não depois. Sair da festa não é falha de ninguém.',
    'Fale pouco e com calma. Mostrar o cartão já é uma forma completa de comunicar.'
  ] },
  { fase: 'Depois', titulo: 'Depois da comemoração', itens: [
    'Dê tempo para descansar. O dia seguinte pode ser mais tranquilo.',
    'Se a criança quiser, relembrem o dia com a Cartinha ou desenhando. Sem cobrar relato.',
    'Observe o que ajudou e o que pesou, para ajustar a rotina da próxima vez. Isso fica com você, não no aplicativo.',
    'Agradeça a participação do jeito que ela aconteceu, inclusive se foi só observar.'
  ] }
];
export const OFFLINE_ACTIVITIES = [
  { titulo: 'Caça às luzes', texto: 'Procurem juntos 5 luzes pela casa ou pela rua. Pode só apontar.', icone: 'claro' },
  { titulo: 'Caixa da calma', texto: 'Montem uma caixa com 3 objetos que acalmam: um tecido macio, um brinquedo, um fone.', icone: 'brinquedo' },
  { titulo: 'Biscoito de forma', texto: 'Recortem massa de biscoito (ou massinha) com formas de estrela e árvore. Sem precisar comer.', icone: 'estrela' },
  { titulo: 'Cartão de oi', texto: 'Desenhem um cartão para entregar às visitas no lugar do abraço, se a criança preferir.', icone: 'cartinha' },
  { titulo: 'Árvore de papel', texto: 'Recortem uma árvore de papel e colem enfeites de papel colorido. Cada um no seu ritmo.', icone: 'arvore' },
  { titulo: 'Música baixinha', texto: 'Escolham juntos 3 músicas calmas para a festa e combinem o volume.', icone: 'musica' }
];
export const ADULT_TIPS = {
  timer: 'Use para mostrar quanto falta, não para cobrar espera. Água, banheiro, comida, ajuda e descanso nunca dependem do timer.',
  comunicacao: 'Complementa, não substitui, a forma de comunicação que a criança já usa. Nada do que é tocado aqui é gravado.',
  rotina: 'A rotina é um mapa. Pular, trocar ou parar etapas é parte do plano.',
  agora: 'Mostre só duas coisas: agora e depois. Se mudar, toque em "O plano mudou".'
};
