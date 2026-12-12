// Os dez módulos do Mundo Conecta — Natal do Meu Jeito.
import { pandora } from './pandora.js';
import { icon } from './icons.js';
import { storyScene, timerScene, updateTimerScene, quietScene } from './scenes.js';
import * as C from './content.js';
import { getPrefs, setPref, clearPrefs, say, stopVoice, announce, $, $$, esc, shuffle, back, tip, pick, printHTML, printHeader, printFooter, reducedMotion, voiceAvailable } from './core.js';

const listenBtn = text => `<button class="btn sec" data-say="${esc(text)}" ${getPrefs().voz ? '' : 'hidden'}>${icon('alto_on')}Ouvir</button>`;
function wireSay(root) { root.addEventListener('click', e => { const b = e.target.closest('[data-say]'); if (b) say(b.dataset.say, { force: true }); }); }

// ======================= INÍCIO =======================
export function inicio(main) {
  const T = [
    ['tempo', 'esperar', 'Hora da Pandora', 'Ver quanto tempo falta', 'c3', true],
    ['agora', 'depois', 'Agora e depois', 'O que é agora e o que vem depois', 'c4'],
    ['dizer', 'ajuda', 'Quero dizer', 'Cartões para escolher e pedir', 'c2'],
    ['rotina', 'mesa', 'Minha rotina', 'Os passos do dia', 'c1'],
    ['historias', 'historia', 'Histórias', 'Seis histórias com a Pandora', 'c5'],
    ['arvore', 'arvore', 'Minha árvore', 'Enfeitar do meu jeito', 'c1'],
    ['brincar', 'brincar', 'Brincadeiras', 'Memória, pares e cores', 'c2'],
    ['cantinho', 'lua', 'Cantinho tranquilo', 'Um lugar calmo para pausar', 'c4'],
    ['cartinha', 'cartinha', 'Minha cartinha', 'Escolher desejos e imprimir', 'c3']
  ];
  main.innerHTML = `
    <section class="ola" aria-labelledby="t-ola">
      <div class="txt"><h1 id="t-ola" tabindex="-1">Oi! Eu sou a Pandora.</h1><p>Aqui cada um vive o Natal do seu jeito. O que você quer fazer?</p>${listenBtn('Oi! Eu sou a Pandora. Aqui cada um vive o Natal do seu jeito. O que você quer fazer?')}</div>
      ${pandora({ pose: 'bust', expr: 'happy' })}
    </section>
    <nav aria-label="Atividades"><div class="grade">
      ${T.map(([r, ic, t, d, c, big]) => `<a class="tile ${c} ${big ? 'destaque' : ''}" href="#/${r}"><span class="art">${icon(ic)}</span><span><b>${t}</b><br><small>${d}</small></span></a>`).join('')}
    </div></nav>
    <p class="previa">Prévia de produção V1 · conteúdo aguardando revisão profissional · não é tratamento nem diagnóstico.</p>`;
  wireSay(main);
}

// ======================= 1. HISTÓRIAS =======================
export function historias(main) {
  main.innerHTML = `<div class="cab">${back()}<h1 tabindex="-1">Histórias da Pandora</h1></div>
    <p class="sub">Escolha uma história. Pode ler, ouvir ou só olhar as figuras. Pode parar quando quiser.</p>
    <div class="grade">${C.STORIES.map((s, i) => `<a class="tile c${(i % 5) + 1}" href="#/historia/${s.id}/0"><span class="art">${icon(s.capa === 'pausa' ? 'pausa' : s.capa)}</span><span><b>${s.titulo}</b><br><small>${s.paginas.length} páginas</small></span></a>`).join('')}</div>`;
}
export function historia(main, [id, pg]) {
  const s = C.STORIES.find(x => x.id === id) || C.STORIES[0];
  let i = Math.max(0, Math.min(s.paginas.length - 1, +pg || 0));
  const p = s.paginas[i];
  main.innerHTML = `<div class="cab">${back('#/historias', 'Histórias')}<h1 tabindex="-1">${s.titulo}</h1></div>
    <article class="livro" aria-roledescription="história">
      <div class="palco">${storyScene(p.cena, 'Ilustração: ' + p.texto)}</div>
      <p class="texto" id="txt">${esc(p.texto)}</p>
      ${p.escolhas ? `<div class="escolhas" role="group" aria-label="O que a Pandora faz? Todas as escolhas valem.">${p.escolhas.map(([ic, rot], k) => `<button class="escolha" data-k="${k}" aria-pressed="false">${icon(ic)}${esc(rot)}</button>`).join('')}</div><p class="resposta" id="resp" hidden aria-live="polite"></p>` : ''}
      <div class="linha-btn">${voiceAvailable() ? `<button class="btn sec" id="ouvir">${icon('alto_on')}Ouvir</button><button class="btn sec" id="parar-voz">${icon('stop_ui')}Parar voz</button>` : ''}</div>
      <div class="nav">
        ${i > 0 ? `<a class="btn sec" href="#/historia/${s.id}/${i - 1}">${icon('seta_esq')}Voltar</a>` : '<span></span>'}
        <div class="paginas"><span class="sr">Página ${i + 1} de ${s.paginas.length}</span>${s.paginas.map((_, k) => `<i aria-hidden="true" class="${k === i ? 'on' : ''}"></i>`).join('')}</div>
        ${i < s.paginas.length - 1 ? `<a class="btn" href="#/historia/${s.id}/${i + 1}">Avançar${icon('seta_dir')}</a>` : `<a class="btn" href="#/historias">Fim · outra história</a>`}
      </div>
    </article>`;
  if (getPrefs().voz) say(p.texto);
  $('#ouvir', main)?.addEventListener('click', () => say(p.texto, { force: true }));
  $('#parar-voz', main)?.addEventListener('click', stopVoice);
  $$('.escolha', main).forEach(b => b.addEventListener('click', () => {
    $$('.escolha', main).forEach(x => x.setAttribute('aria-pressed', String(x === b)));
    const r = p.escolhas[+b.dataset.k][2]; const el = $('#resp', main); el.hidden = false; el.textContent = r; say(r);
  }));
  return stopVoice;
}

// ======================= 2. HORA DA PANDORA (timer) =======================
// Relógio de parede (Date.now) com "decorrido acumulado": pausa exata, sobrevive a aba em segundo plano
// e a celular bloqueado (recalcula ao voltar). Um único estado global: trocar de tela não zera o tempo.
const T = { dur: 60, acc: 0, start: 0, run: false, fim: false, cena: 'gift', depois: null, avisos: {} };
const left = () => Math.max(0, T.dur * 1000 - (T.acc + (T.run ? Date.now() - T.start : 0)));
const fmt = ms => { const s = Math.ceil(ms / 1000); return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`; };
let wake = null;
async function lockWake(on) {
  try {
    if (on && 'wakeLock' in navigator && !wake) { wake = await navigator.wakeLock.request('screen'); wake.addEventListener('release', () => { wake = null; }); }
    if (!on && wake) { await wake.release(); wake = null; }
  } catch { wake = null; }
}
function tStart() { if (T.run) return; if (T.fim || left() <= 0) { T.acc = 0; T.fim = false; T.avisos = {}; } T.start = Date.now(); T.run = true; lockWake(true); announce(`Começou. Faltam ${humano(left())}.`); }
function tPause() { if (!T.run) return; T.acc += Date.now() - T.start; T.run = false; lockWake(false); announce(`Pausado. Faltam ${humano(left())}.`); }
function tStop() { T.run = false; T.acc = 0; T.fim = false; T.avisos = {}; lockWake(false); announce('Parado. O tempo voltou ao começo.'); }
function humano(ms) { const s = Math.ceil(ms / 1000), m = Math.floor(s / 60), r = s % 60; return [m ? `${m} minuto${m > 1 ? 's' : ''}` : '', r ? `${r} segundo${r > 1 ? 's' : ''}` : ''].filter(Boolean).join(' e ') || '0 segundos'; }
document.addEventListener('visibilitychange', () => { if (!document.hidden && T.run) lockWake(true); });

let timerCleanup = null;
export function tempo(main) {
  if (timerCleanup) timerCleanup();
  const P = getPrefs(), estatico = P.movimento === 'estatico';
  const DUR = [[10, '10 s'], [30, '30 s'], [60, '1 min'], [120, '2 min'], [300, '5 min'], [600, '10 min']];
  const CEN = [['gift', 'Presente', 'presente'], ['tree', 'Árvore', 'arvore'], ['walk', 'Passeio', 'estrela']];
  main.innerHTML = `<div class="cab">${back()}<h1 tabindex="-1">Hora da Pandora</h1></div>
  <div class="timer">
    <div>
      <div class="palco" id="palco">${estatico ? `<div class="cena-parada">${pandora({ pose: 'sit', expr: 'calm', label: '' })}</div>` : timerScene(T.cena)}<span class="tempo-num" id="num" aria-hidden="true"></span></div>
      <div class="barra" role="progressbar" aria-label="Tempo que já passou" aria-valuemin="0" aria-valuemax="100" id="barra"><div class="enche" id="enche"></div><span class="marcador" id="marc">${icon('pandora_pata')}</span><span class="fim">${icon(T.depois || 'estrela')}</span></div>
      <div class="fatias" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
    </div>
    <div style="display:grid;gap:10px">
      <p class="estado" id="estado" aria-live="off"></p>
      <div class="controles"><button class="btn grande" id="play"></button><button class="btn grande sec" id="stop">${icon('stop_ui')}Parar</button></div>
      <div id="fim" class="fim-msg" hidden><b>O tempo da Pandora terminou.</b><p style="margin:.3em 0 .6em">Agora vamos ver o que acontece. Se ainda não deu, tudo bem: o plano pode mudar.</p><div class="linha-btn" style="justify-content:center"><a class="btn" href="#/agora">Ver agora e depois</a><button class="btn sec" id="de-novo">Começar de novo</button></div></div>
      ${T.depois ? `<div class="depois-mini">${icon(T.depois)}<span>Depois: ${esc(C.actById(T.depois).rotulo)}</span></div>` : ''}
      <details class="ajustes panel"><summary>Ajustar tempo e cenário</summary>
        <div class="grupo"><span class="t" id="l-cen" style="font-weight:850">Cenário</span><div class="chips" role="radiogroup" aria-labelledby="l-cen">${CEN.map(([v, n, ic]) => `<button class="chip" role="radio" aria-checked="${T.cena === v}" data-cena="${v}">${icon(ic)}${n}</button>`).join('')}</div></div>
        <div class="grupo"><span class="t" id="l-dur" style="font-weight:850">Duração</span><div class="chips" role="radiogroup" aria-labelledby="l-dur">${DUR.map(([v, n]) => `<button class="chip" role="radio" aria-checked="${T.dur === v}" data-dur="${v}">${n}</button>`).join('')}</div>
          <label class="t" for="dur-livre" style="margin-top:10px">Outro tempo: <output id="dur-out">${fmt(T.dur * 1000)}</output></label><input id="dur-livre" type="range" min="10" max="600" step="10" value="${T.dur}"></div>
        <div class="grupo"><button class="chip" id="depois-btn">${icon(T.depois || 'mais')}${T.depois ? 'Trocar o que vem depois' : 'Mostrar o que vem depois (opcional)'}</button></div>
        <div class="grupo"><button class="chip" role="switch" aria-checked="${P.numeros}" id="nums">Mostrar números</button> <button class="chip" role="switch" aria-checked="${estatico}" id="estat">Cena parada (sem animação)</button></div>
        ${tip(C.ADULT_TIPS.timer)}
      </details>
    </div>
  </div>`;
  const svg = () => $('.timer-scene', main);
  let raf = 0, iv = 0, lastShown = '';
  const draw = () => {
    const ms = left(), f = 1 - ms / (T.dur * 1000);
    if (T.run && ms <= 0) { T.run = false; T.acc = T.dur * 1000; T.fim = true; lockWake(false); announce('O tempo da Pandora terminou.'); }
    // avisos discretos: metade e último minuto (sem anunciar cada segundo)
    if (T.run && T.dur >= 60 && f >= .5 && !T.avisos.meio) { T.avisos.meio = 1; announce(`Metade do tempo. Faltam ${humano(ms)}.`); }
    if (T.run && T.dur > 90 && ms <= 60000 && !T.avisos.min) { T.avisos.min = 1; announce('Falta 1 minuto.'); }
    const s = fmt(ms);
    if (s !== lastShown) {
      lastShown = s;
      const num = $('#num', main); num.textContent = s; num.hidden = !getPrefs().numeros;
      const b = $('#barra', main); b.setAttribute('aria-valuenow', Math.round(f * 100)); b.setAttribute('aria-valuetext', `Faltam ${humano(ms)}`);
      $$('.fatias i', main).forEach((el, k) => el.classList.toggle('on', f >= (k + 1) / 4 - 1e-9));
      $('#estado', main).textContent = T.fim ? 'Terminou' : T.run ? `Faltam ${humano(ms)}` : T.acc > 0 ? `Pausado · faltam ${humano(ms)}` : `Pronto para começar · ${humano(ms)}`;
      const play = $('#play', main); play.innerHTML = T.run ? `${icon('pause_ui')}Pausar` : `${icon('play')}${T.acc > 0 && !T.fim ? 'Continuar' : 'Começar'}`;
      $('#fim', main).hidden = !T.fim;
    }
    $('#enche', main).style.width = (f * 100) + '%'; $('#marc', main).style.left = (f * 100) + '%';
    if (svg()) updateTimerScene(svg(), reducedMotion() ? Math.floor(f * 20) / 20 : f);
  };
  const loop = () => { draw(); if (!reducedMotion()) raf = requestAnimationFrame(loop); };
  iv = setInterval(draw, 250); loop();
  const vis = () => { lastShown = ''; draw(); };
  document.addEventListener('visibilitychange', vis);
  const rerender = () => { cleanup(); tempo(main); };
  $('#play', main).onclick = () => { T.run ? tPause() : tStart(); lastShown = ''; draw(); };
  $('#stop', main).onclick = () => { tStop(); lastShown = ''; draw(); };
  $('#de-novo', main).onclick = () => { tStop(); tStart(); lastShown = ''; draw(); };
  $$('[data-cena]', main).forEach(b => b.onclick = () => { T.cena = b.dataset.cena; rerender(); $('details', main).open = true; });
  const setDur = v => { tStop(); T.dur = v; };
  $$('[data-dur]', main).forEach(b => b.onclick = () => { setDur(+b.dataset.dur); rerender(); $('details', main).open = true; });
  $('#dur-livre', main).oninput = e => { $('#dur-out', main).textContent = fmt(e.target.value * 1000); };
  $('#dur-livre', main).onchange = e => { setDur(+e.target.value); rerender(); $('details', main).open = true; };
  $('#nums', main).onclick = () => { setPref('numeros', !getPrefs().numeros); rerender(); $('details', main).open = true; };
  $('#estat', main).onclick = () => { setPref('movimento', getPrefs().movimento === 'estatico' ? 'auto' : 'estatico'); rerender(); $('details', main).open = true; };
  $('#depois-btn', main).onclick = async () => { const v = await pick('O que vem depois?', C.ACTIVITIES); if (v) { T.depois = v; rerender(); } };
  function cleanup() { cancelAnimationFrame(raf); clearInterval(iv); document.removeEventListener('visibilitychange', vis); if (timerCleanup === cleanup) timerCleanup = null; }
  timerCleanup = cleanup;
  return () => timerCleanup && timerCleanup();
}
export const _timerState = T; // exposto para testes automatizados

// ======================= 3. AGORA E DEPOIS =======================
const AD = { agora: 'ceia', depois: 'presente' };
export function agora(main) {
  const card = (k, cls, rot) => {
    const a = AD[k] ? C.actById(AD[k]) : null;
    return `<div class="ad-card ${cls}"><span class="rot">${rot}</span><div class="fig">${a ? icon(a.id, { label: a.rotulo }) : ''}</div><b>${a ? esc(a.rotulo) : 'Ainda não sei'}</b><button class="btn sec" data-trocar="${k}">Trocar</button></div>`;
  };
  main.innerHTML = `<div class="cab">${back()}<h1 tabindex="-1">Agora e depois</h1></div>
    <div class="ad" aria-live="polite">${card('agora', 'agora', 'AGORA')}<div class="seta" aria-hidden="true">${icon('seta_grande')}</div>${card('depois', 'depois', 'DEPOIS')}</div>
    <div class="linha-btn" style="margin-top:14px;justify-content:center">
      <button class="btn grande" id="prox">${icon('check')}Terminou, próximo</button>
      <button class="btn grande sec" id="mudou">${icon('mudou')}O plano mudou</button>
    </div>
    <div class="linha-btn" style="margin-top:12px;justify-content:center"><button class="btn sec" id="limpar">${icon('desfazer')}Começar de novo</button><button class="btn sec" id="imp">${icon('imprimir')}Imprimir</button><a class="btn sec" href="#/tempo">${icon('esperar')}Hora da Pandora</a></div>
    ${tip(C.ADULT_TIPS.agora + ' Necessidades como água, banheiro e descanso nunca dependem do cartão "agora".')}`;
  const re = () => agora(main);
  $$('[data-trocar]', main).forEach(b => b.onclick = async () => { const v = await pick(b.dataset.trocar === 'agora' ? 'O que é agora?' : 'O que vem depois?', C.ACTIVITIES); if (v) { AD[b.dataset.trocar] = v; re(); $(`[data-trocar="${b.dataset.trocar}"]`, main).focus(); } });
  $('#prox', main).onclick = async () => { AD.agora = AD.depois; AD.depois = null; re(); announce(`Agora: ${AD.agora ? C.actById(AD.agora).rotulo : 'ainda não sei'}.`); const v = await pick('E depois?', C.ACTIVITIES); if (v) { AD.depois = v; re(); } };
  $('#mudou', main).onclick = async () => { announce('O plano mudou. Vamos escolher o que vem depois.'); const v = await pick('O plano mudou. O que vem depois agora?', C.ACTIVITIES); if (v) { AD.depois = v; re(); } };
  $('#limpar', main).onclick = () => { AD.agora = null; AD.depois = null; re(); };
  $('#imp', main).onclick = () => {
    const cel = (r, id) => `<div>${r}${id ? icon(id) : '<div class="vazio-imp"></div>'}${id ? esc(C.actById(id).rotulo) : '&nbsp;'}</div>`;
    printHTML(`<section class="folha">${printHeader('Agora e depois')}<div class="ad-imp">${cel('AGORA', AD.agora)}${cel('DEPOIS', AD.depois)}</div>
      <h2 style="margin-top:8mm">Quadro em branco para recortar e montar</h2><div class="ad-imp">${cel('AGORA')}${cel('DEPOIS')}</div>${printFooter()}</section>`);
  };
}

// ======================= 4. COMUNICAÇÃO =======================
export function dizer(main, [grupo]) {
  const g = grupo || 'todos';
  const lista = C.CARDS.filter(c => g === 'todos' || c.grupo === g);
  const cardBtn = c => `<button class="card ${C.CARD_GROUPS.find(x => x.id === c.grupo).cor}" data-card="${c.id}"><span class="fig">${icon(c.id)}</span>${esc(c.rotulo)}</button>`;
  main.innerHTML = `<div class="cab">${back()}<h1 tabindex="-1">Quero dizer</h1></div>
    <p class="sub">Toque em um cartão para mostrar em tamanho grande. Não precisa falar.</p>
    <div class="rapidos" role="group" aria-label="Atalhos">${C.QUICK.map(id => cardBtn(C.CARDS.find(c => c.id === id))).join('')}</div>
    <div class="abas" role="tablist" aria-label="Grupos de cartões"><a class="chip" role="tab" aria-selected="${g === 'todos'}" href="#/dizer">Todos (30)</a>${C.CARD_GROUPS.map(x => `<a class="chip" role="tab" aria-selected="${g === x.id}" href="#/dizer/${x.id}">${x.nome}</a>`).join('')}</div>
    <div class="cartoes">${lista.map(cardBtn).join('')}</div>
    <div style="margin-top:16px">${tip(C.ADULT_TIPS.comunicacao)}</div>`;
  main.onclick = e => { const b = e.target.closest('[data-card]'); if (b) mostrarCartao(b.dataset.card, b); };
}
export function mostrarCartao(id, origem) {
  const c = C.CARDS.find(x => x.id === id);
  const d = document.createElement('div'); d.className = 'mostrar'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true'); d.setAttribute('aria-label', c.rotulo);
  d.innerHTML = `<div class="grande"><div class="fig">${icon(c.id)}</div><b>${esc(c.rotulo)}</b><div class="linha-btn" style="justify-content:center">${voiceAvailable() ? `<button class="btn sec" id="falar">${icon('alto_on')}Falar</button>` : ''}<button class="btn" id="ok">${icon('check')}Fechar</button></div></div>`;
  document.body.append(d);
  const close = () => { stopVoice(); d.remove(); document.removeEventListener('keydown', key); origem?.focus(); };
  const key = e => { if (e.key === 'Escape') close(); if (e.key === 'Tab') { e.preventDefault(); const f = $$('button', d); const i = f.indexOf(document.activeElement); f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus(); } };
  document.addEventListener('keydown', key);
  d.onclick = e => { if (e.target === d || e.target.closest('#ok')) close(); if (e.target.closest('#falar')) say(c.rotulo, { force: true }); };
  $('#ok', d).focus(); announce(c.rotulo); say(c.rotulo);
}

// ======================= 5. ROTINA =======================
const R = { modelo: 'ceia', passos: null, feitos: new Set() };
function rotinaSalva() { const r = getPrefs().rotinas || {}; return r[R.modelo] ? [...r[R.modelo]] : [...C.ROUTINES[R.modelo].passos]; }
function salvaRotina() { const r = { ...(getPrefs().rotinas || {}) }; r[R.modelo] = R.passos; setPref('rotinas', r); }
export function rotina(main) {
  if (!R.passos) R.passos = rotinaSalva();
  const n = R.passos.length;
  main.innerHTML = `<div class="cab">${back()}<h1 tabindex="-1">Minha rotina</h1></div>
    <div class="abas" role="radiogroup" aria-label="Modelo de rotina">${Object.entries(C.ROUTINES).map(([k, v]) => `<button class="chip" role="radio" aria-checked="${R.modelo === k}" data-modelo="${k}">${v.nome}</button>`).join('')}</div>
    <ol class="passos" aria-label="Passos da rotina ${esc(C.ROUTINES[R.modelo].nome)}">${R.passos.map((id, i) => { const a = C.actById(id), f = R.feitos.has(i); return `<li class="passo ${f ? 'feito' : ''}"><span class="n">${i + 1}</span><span class="fig">${icon(id)}</span><b>${esc(a.rotulo)}</b>
      <span class="acoes"><button class="mini" aria-pressed="${f}" data-feito="${i}" aria-label="${f ? 'Desmarcar' : 'Marcar como feito'}: ${esc(a.rotulo)}">${icon('check')}</button><button class="mini" data-up="${i}" ${i === 0 ? 'disabled' : ''} aria-label="Subir ${esc(a.rotulo)}">${icon('subir')}</button><button class="mini" data-down="${i}" ${i === n - 1 ? 'disabled' : ''} aria-label="Descer ${esc(a.rotulo)}">${icon('descer')}</button><button class="mini" data-del="${i}" aria-label="Tirar ${esc(a.rotulo)}">${icon('lixo')}</button></span></li>`; }).join('')}</ol>
    <div class="linha-btn" style="margin-top:14px"><button class="btn" id="add">${icon('mais')}Adicionar passo</button><button class="btn sec" id="imp">${icon('imprimir')}Imprimir A4</button><button class="btn sec" id="reset">${icon('desfazer')}Voltar ao modelo</button></div>
    <div style="margin-top:14px">${tip(C.ADULT_TIPS.rotina + ' As mudanças ficam salvas só neste aparelho; marcar como feito não é salvo.')}</div>`;
  const re = (focusSel) => { rotina(main); if (focusSel) $(focusSel, main)?.focus(); };
  main.onclick = async e => {
    const b = e.target.closest('button'); if (!b || b.disabled) return;
    if (b.dataset.modelo) { R.modelo = b.dataset.modelo; R.passos = rotinaSalva(); R.feitos.clear(); return re(`[data-modelo="${R.modelo}"]`); }
    if (b.dataset.feito) { const i = +b.dataset.feito; R.feitos.has(i) ? R.feitos.delete(i) : R.feitos.add(i); return re(`[data-feito="${i}"]`); }
    const mv = (i, j) => { [R.passos[i], R.passos[j]] = [R.passos[j], R.passos[i]]; const fi = R.feitos.has(i), fj = R.feitos.has(j); R.feitos.delete(i); R.feitos.delete(j); if (fi) R.feitos.add(j); if (fj) R.feitos.add(i); salvaRotina(); };
    if (b.dataset.up) { const i = +b.dataset.up; mv(i, i - 1); announce(`${C.actById(R.passos[i - 1]).rotulo} agora é o passo ${i}.`); return re(`[data-up="${i - 1}"]`); }
    if (b.dataset.down) { const i = +b.dataset.down; mv(i, i + 1); announce(`${C.actById(R.passos[i + 1]).rotulo} agora é o passo ${i + 2}.`); return re(`[data-down="${i + 1}"]`); }
    if (b.dataset.del) { const i = +b.dataset.del, nome = C.actById(R.passos[i]).rotulo; R.passos.splice(i, 1); R.feitos = new Set([...R.feitos].filter(x => x !== i).map(x => x > i ? x - 1 : x)); salvaRotina(); announce(`${nome} saiu da rotina.`); return re('#add'); }
    if (b.id === 'add') { const v = await pick('Adicionar qual passo?', C.ACTIVITIES); if (v) { R.passos.push(v); salvaRotina(); announce(`${C.actById(v).rotulo} entrou no fim da rotina.`); re('#add'); } return; }
    if (b.id === 'reset') { R.passos = [...C.ROUTINES[R.modelo].passos]; R.feitos.clear(); salvaRotina(); return re('#reset'); }
    if (b.id === 'imp') printHTML(`<section class="folha">${printHeader('Minha rotina: ' + C.ROUTINES[R.modelo].nome, 'Mundo Conecta · Natal do Meu Jeito · a rotina pode mudar, e tudo bem')}<div class="rot-imp">${R.passos.map((id, i) => `<div><span>${i + 1}</span>${icon(id)}<span>${esc(C.actById(id).rotulo)}</span><i></i></div>`).join('')}</div>${printFooter()}</section>`);
  };
}

// ======================= 6. ÁRVORE =======================
const A = { sel: 'bola_vermelha', pos: {}, hist: [] };
export function arvore(main) {
  main.innerHTML = `<div class="cab">${back()}<h1 tabindex="-1">Minha árvore</h1></div>
  <p class="sub">1. Escolha um enfeite. 2. Toque num círculo da árvore. Não existe jeito certo de enfeitar.</p>
  <div class="arvore-wrap">
    <div class="arvore" id="arv">
      <svg class="bg" viewBox="0 0 400 500" aria-hidden="true" preserveAspectRatio="xMidYMid slice"><defs><radialGradient id="arvg" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#FFE7A8" stop-opacity=".8"/><stop offset="1" stop-color="#FFE7A8" stop-opacity="0"/></radialGradient></defs>
      <rect y="410" width="400" height="90" fill="#B98257"/><ellipse cx="200" cy="440" rx="170" ry="26" fill="#C9675C"/>
      <rect x="182" y="380" width="36" height="50" rx="5" fill="#7A4E31"/>
      <path d="M200 40L120 150H150L84 250H120L50 390H350L280 250H316L250 150H280Z" fill="#2F6B50"/><path d="M200 40L120 150H150L84 250H120L50 390H200Z" fill="#3E7D5F"/>
      <path d="M150 150Q200 166 250 150M120 250Q200 272 280 250M54 388Q200 410 346 388" fill="none" stroke="#235740" stroke-width="6" opacity=".55"/></svg>
      ${C.TREE_SPOTS.map(([x, y], i) => { const o = A.pos[i]; return `<button class="vaga ${o ? 'cheia' : ''}" style="left:${x}%;top:${y + 9}%" data-vaga="${i}" aria-label="${o ? `Lugar ${i + 1}: ${C.ORN_NAMES[o]}. Tocar troca pelo enfeite escolhido` : `Lugar ${i + 1}, vazio`}">${o ? icon(o) : ''}</button>`; }).join('')}
      <div style="position:absolute;left:2%;bottom:0;width:32%">${pandora({ expr: 'happy', label: '' })}</div>
    </div>
    <div class="panel">
      <h2 id="l-orn">Enfeites</h2>
      <div class="paleta" role="radiogroup" aria-labelledby="l-orn">${C.ORNAMENTS.map(o => `<button role="radio" aria-checked="${A.sel === o}" data-orn="${o}">${icon(o)}${C.ORN_NAMES[o]}</button>`).join('')}</div>
      <div class="linha-btn" style="margin-top:12px"><button class="btn" id="livre">${icon('mais')}Colocar num lugar livre</button><button class="btn sec" id="desf" ${A.hist.length ? '' : 'disabled'}>${icon('desfazer')}Desfazer</button><button class="btn sec" id="limpa">Recomeçar</button></div>
      <p class="retorno" aria-live="polite" id="ret"></p>
    </div>
  </div>`;
  const re = sel => { arvore(main); if (sel) $(sel, main)?.focus(); };
  const put = (i, sel) => { A.hist.push([i, A.pos[i]]); A.pos[i] = A.sel; re(sel); $('#ret', main).textContent = `${C.ORN_NAMES[A.sel]} no lugar ${+i + 1}.`; };
  main.onclick = e => {
    const b = e.target.closest('button'); if (!b || b.disabled) return;
    if (b.dataset.orn) { A.sel = b.dataset.orn; return re(`[data-orn="${A.sel}"]`); }
    if (b.dataset.vaga) return put(b.dataset.vaga, `[data-vaga="${b.dataset.vaga}"]`);
    if (b.id === 'livre') { const i = C.TREE_SPOTS.findIndex((_, k) => !A.pos[k]); if (i < 0) { $('#ret', main).textContent = 'A árvore está cheia. Dá para trocar um enfeite tocando nele.'; return; } return put(i, '#livre'); }
    if (b.id === 'desf') { const [i, prev] = A.hist.pop(); if (prev) A.pos[i] = prev; else delete A.pos[i]; return re(A.hist.length ? '#desf' : '#livre'); }
    if (b.id === 'limpa') { A.pos = {}; A.hist = []; return re('#limpa'); }
  };
}

// ======================= 7. BRINCADEIRAS =======================
// Sem pontos, tempo, ranking ou "errou". A Pandora acompanha com frases curtas e, no fim, comemora junto.
const J = { jogo: 'memoria', nivel: null };
const brilhos = n => Array.from({ length: n }, (_, i) => `<i class="bri" style="--x:${(i * 37 + 11) % 100}%;--y:${(i * 53 + 7) % 100}%;--d:${(i * .43 % 2.6).toFixed(2)}s"></i>`).join('');
export function brincar(main, [jogo]) {
  J.jogo = jogo || J.jogo; const nivel = J.nivel || getPrefs().nivel;
  const JOGOS = [['memoria', 'Memória', 'pandora_pata'], ['pares', 'O que combina', 'presente'], ['cores', 'Enfeites e cores', 'estrela']];
  main.innerHTML = `<div class="cab">${back()}<h1 tabindex="-1">Brincadeiras</h1></div>
    <div class="abas jogos-abas" role="tablist">${JOGOS.map(([k, n, ic]) => `<a class="chip" role="tab" aria-selected="${J.jogo === k}" href="#/brincar/${k}">${icon(ic)}${n}</a>`).join('')}</div>
    <div class="chips" role="radiogroup" aria-label="Nível" style="margin-bottom:12px"><button class="chip" role="radio" aria-checked="${nivel === 'simples'}" data-nivel="simples">Mais simples</button><button class="chip" role="radio" aria-checked="${nivel === 'mais'}" data-nivel="mais">Com mais peças</button></div>
    <div class="jogo-palco jp-${J.jogo}">
      <div class="neve-fundo" aria-hidden="true">${brilhos(14)}</div>
      <div class="guia" aria-hidden="true"><div class="guia-pd">${pandora({ pose: 'bust', expr: 'happy', label: '' })}</div><p class="balao" id="balao"></p></div>
      <div id="jogo"></div>
    </div>
    <p class="retorno sr" id="ret" aria-live="polite"></p>
    <div class="linha-btn"><button class="btn sec" id="rei">${icon('desfazer')}Começar de novo</button><a class="btn sec" href="#/inicio">Fazer outra coisa</a></div>`;
  $$('[data-nivel]', main).forEach(b => b.onclick = () => { J.nivel = b.dataset.nivel; brincar(main, [J.jogo]); });
  $('#rei', main).onclick = () => brincar(main, [J.jogo]);
  const box = $('#jogo', main);
  const ret = t => { $('#ret', main).textContent = t; const bl = $('#balao', main); bl.textContent = t; bl.classList.remove('novo'); void bl.offsetWidth; bl.classList.add('novo'); };
  const festa = t => {
    const palco = $('.jogo-palco', main);
    palco.insertAdjacentHTML('beforeend', `<div class="festa" role="status"><div class="festa-luz" aria-hidden="true">${brilhos(22)}</div><div class="festa-pd" aria-hidden="true">${pandora({ pose: 'sit', expr: 'happy', label: '' })}</div><b>${esc(t)}</b><p>A Pandora adorou brincar com você.</p><div class="linha-btn" style="justify-content:center"><button class="btn" data-de-novo>${icon('desfazer')}Brincar de novo</button><a class="btn sec" href="#/brincar/${JOGOS[(JOGOS.findIndex(x => x[0] === J.jogo) + 1) % 3][0]}">Outra brincadeira</a></div></div>`);
    $('[data-de-novo]', palco).onclick = () => brincar(main, [J.jogo]);
    $('.festa .btn', palco).focus({ preventScroll: true });
    ret(t);
  };
  const nome = id => ({ arvore: 'árvore', presente: 'presente', estrela: 'estrela', meia: 'meia', sino: 'sino', cartinha: 'cartinha', bengala: 'bengala doce', laco: 'laço' }[id] || id);
  if (J.jogo === 'memoria') {
    const n = nivel === 'mais' ? 6 : 3; const deck = shuffle([...C.MEMORY_ITEMS.slice(0, n), ...C.MEMORY_ITEMS.slice(0, n)]);
    let abertas = [], pares = new Set(), trava = false;
    box.innerHTML = `<div class="mem mem-${deck.length}">${deck.map((id, i) => `<button class="mcard" data-m="${i}" aria-label="Carta ${i + 1}, virada para baixo"><span class="mc-in"><span class="mc-back">${icon('pandora_pata')}</span><span class="mc-front">${icon(id)}<span>${nome(id)}</span></span></span></button>`).join('')}</div>`;
    ret('Vire duas cartas e procure as iguais.');
    box.onclick = e => {
      const b = e.target.closest('[data-m]'); if (!b || trava) return; const i = +b.dataset.m;
      if (pares.has(i) || abertas.includes(i)) return;
      b.classList.add('aberta'); b.setAttribute('aria-label', `Carta ${i + 1}: ${nome(deck[i])}`);
      abertas.push(i);
      if (abertas.length === 2) {
        const [a, c] = abertas;
        if (deck[a] === deck[c]) {
          pares.add(a); pares.add(c); $$(`[data-m="${a}"],[data-m="${c}"]`, box).forEach(x => x.classList.add('par')); abertas = [];
          if (pares.size === deck.length) setTimeout(() => festa('Você achou todos os pares!'), reducedMotion() ? 0 : 700);
          else ret(`Achou o par: ${nome(deck[a])}!`);
        } else {
          trava = true; ret('São diferentes. Lembra onde estavam?');
          setTimeout(() => { [a, c].forEach(k => { const x = $(`[data-m="${k}"]`, box); x.classList.remove('aberta'); x.setAttribute('aria-label', `Carta ${k + 1}, virada para baixo`); }); abertas = []; trava = false; }, reducedMotion() ? 2200 : 1500);
        }
      }
    };
  } else if (J.jogo === 'pares') {
    const n = nivel === 'mais' ? 6 : 3; const pares = C.MATCH_PAIRS.slice(0, n);
    const esq = pares.map((p, i) => ({ i, id: p[0], n: p[1] })), dir = shuffle(pares.map((p, i) => ({ i, id: p[2], n: p[3] })));
    let sel = null; const feitos = [];
    const draw = () => {
      box.innerHTML = `<div class="varal" aria-label="Pares que você juntou">${pares.map((p, k) => { const f = feitos.includes(k); return `<div class="varal-item ${f ? 'on' : ''}">${f ? `${icon(p[0])}<span class="fita"></span>${icon(p[2])}` : `<span class="vazio">${icon('mais')}</span>`}</div>`; }).join('')}</div>
      <div class="assoc"><div class="col">${esq.map(x => `<button data-l="${x.i}" aria-pressed="${sel === x.i}" class="${feitos.includes(x.i) ? 'feito' : ''}" ${feitos.includes(x.i) ? 'disabled' : ''}>${icon(x.id)}${x.n}</button>`).join('')}</div><div class="col">${dir.map(x => `<button data-r="${x.i}" class="${feitos.includes(x.i) ? 'feito' : ''}" ${feitos.includes(x.i) ? 'disabled' : ''}>${icon(x.id)}${x.n}</button>`).join('')}</div></div>`;
    };
    draw(); ret('Toque numa figura da esquerda e depois na que combina com ela.');
    box.onclick = e => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.l) { sel = +b.dataset.l; draw(); $(`[data-l="${sel}"]`, box).focus(); ret(`${pares[sel][1]}… o que combina?`); return; }
      if (b.dataset.r) {
        if (sel === null) { ret('Primeiro escolha uma figura da esquerda.'); return; }
        if (+b.dataset.r === sel) { feitos.push(sel); const k = sel; sel = null; draw(); if (feitos.length === n) setTimeout(() => festa('Você juntou todos os pares!'), reducedMotion() ? 0 : 600); else ret(`${pares[k][1]} combina com ${pares[k][3].toLowerCase()}!`); }
        else ret('Hum, esse combina com outra coisa. Quer tentar outro?');
      }
    };
  } else {
    const cores = C.COLORS.slice(0, nivel === 'mais' ? 4 : 2);
    const formas = { 'círculo': '<circle cx="64" cy="70" r="44"/>', 'triângulo': '<path d="M64 24L112 112H16Z"/>', 'quadrado': '<rect x="22" y="28" width="84" height="84" rx="10"/>', 'estrela': '<path d="M64 18L78 50L112 53L86 76L94 110L64 92L34 110L42 76L16 53L50 50Z"/>' };
    // peça = enfeite pendurado: gancho dourado + forma colorida + brilho
    const forma = (c, w = '') => `<svg class="forma ${w}" viewBox="0 0 128 128" aria-hidden="true"><path d="M64 0V22" stroke="#C8A35D" stroke-width="4"/><rect x="56" y="14" width="16" height="12" rx="3" fill="#C8A35D"/><g fill="${c.hex}" stroke="#24413A" stroke-width="4">${formas[c.forma]}</g><ellipse cx="48" cy="58" rx="10" ry="6" fill="#fff" opacity=".45" transform="rotate(-30 48 58)"/></svg>`;
    let pecas = shuffle(cores.flatMap(c => [0, 1, 2].map(k => ({ c, k, id: c.id + k })))), dentro = {}, sel = null, ultimo = null;
    const draw = () => {
      box.innerHTML = `<div class="pecas">${pecas.map(p => `<button class="peca" data-p="${p.id}" aria-pressed="${sel === p.id}" aria-label="Enfeite ${p.c.nome.toLowerCase()}, ${p.c.forma}">${forma(p.c)}</button>`).join('')}</div>
      <div class="cestos">${cores.map(c => { const d = dentro[c.id] || []; return `<button class="cesto ${d.length === 3 ? 'cheio' : ''}" data-c="${c.id}" style="--cor:${c.hex}" aria-label="Galho ${c.nome.toLowerCase()}, ${c.forma}, ${d.length} de 3 enfeites"><span class="galho" aria-hidden="true">${[0, 1, 2].map(k => `<span class="gancho ${d[k] ? 'on' : ''} ${d[k] && d[k].id === ultimo ? 'novo' : ''}">${d[k] ? forma(c) : ''}</span>`).join('')}</span><span class="rotulo">${forma(c, 'mini')}${c.nome}</span></button>`; }).join('')}</div>`;
    };
    draw(); ret('Escolha um enfeite e pendure no galho da mesma cor.');
    box.onclick = e => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.p) { sel = b.dataset.p; draw(); $(`[data-p="${sel}"]`, box).focus(); const p = pecas.find(x => x.id === sel); ret(`Enfeite ${p.c.nome.toLowerCase()}. Onde ele fica?`); return; }
      if (b.dataset.c) {
        if (!sel) { ret('Primeiro escolha um enfeite.'); return; }
        const p = pecas.find(x => x.id === sel);
        if (p.c.id === b.dataset.c) { (dentro[p.c.id] ||= []).push(p); pecas = pecas.filter(x => x !== p); sel = null; ultimo = p.id; draw(); if (!pecas.length) setTimeout(() => festa('Todos os enfeites pendurados!'), reducedMotion() ? 0 : 600); else ret(`Pendurou no galho ${p.c.nome.toLowerCase()}!`); }
        else ret(`Esse enfeite é ${p.c.nome.toLowerCase()}. Procure o galho ${p.c.nome.toLowerCase()}.`);
      }
    };
  }
}

// ======================= 8. CANTINHO TRANQUILO =======================
let audioCtx = null, somAtual = null;
function pararSom() { if (somAtual) { try { somAtual.stop(); } catch { } somAtual = null; } }
function tocarSom(tipo, vol) {
  pararSom();
  audioCtx ||= new (window.AudioContext || window.webkitAudioContext)();
  const ctx = audioCtx, len = ctx.sampleRate * 4, buf = ctx.createBuffer(2, len, ctx.sampleRate);
  for (let ch = 0; ch < 2; ch++) { const d = buf.getChannelData(ch); let last = 0; for (let i = 0; i < len; i++) { const w = Math.random() * 2 - 1; last = tipo === 'chuva' ? w : (last + .02 * w) / 1.02; d[i] = tipo === 'chuva' ? w * .5 : last * 3.5; } }
  const src = ctx.createBufferSource(); src.buffer = buf; src.loop = true;
  const filt = ctx.createBiquadFilter(); filt.type = tipo === 'chuva' ? 'bandpass' : 'lowpass'; filt.frequency.value = tipo === 'chuva' ? 2400 : tipo === 'mar' ? 500 : 900;
  const g = ctx.createGain(); g.gain.value = 0; g.gain.linearRampToValueAtTime(vol * .35, ctx.currentTime + 2.5); // entra devagar, sem susto
  src.connect(filt).connect(g).connect(ctx.destination);
  if (tipo === 'mar') { const lfo = ctx.createOscillator(), lg = ctx.createGain(); lfo.frequency.value = .09; lg.gain.value = vol * .25; lfo.connect(lg).connect(g.gain); lfo.start(); }
  src.start(); somAtual = src;
}
export function cantinho(main) {
  let cena = 'lua';
  const draw = () => {
    main.innerHTML = `<div class="cab">${back()}<h1 tabindex="-1">Cantinho tranquilo</h1></div>
    <div class="cantinho"><div class="palco">${quietScene(cena)}</div>
    <p class="texto" style="font-size:1.2rem;font-weight:750;margin:12px 0">Aqui é um lugar calmo. Pode ficar o tempo que quiser e sair quando quiser.</p>
    <h2 id="l-amb" style="font-size:1.05rem">Lugar</h2><div class="chips" role="radiogroup" aria-labelledby="l-amb">${C.QUIET_SCENES.map(s => `<button class="chip" role="radio" aria-checked="${cena === s.id}" data-cena="${s.id}">${s.nome}</button>`).join('')}</div>
    <h2 id="l-som" style="font-size:1.05rem;margin-top:14px">Som (opcional)</h2><div class="chips" role="group" aria-labelledby="l-som">${C.QUIET_SOUNDS.map(s => `<button class="chip" aria-pressed="false" data-som="${s.id}">${s.nome}</button>`).join('')}<button class="chip" id="silencio">${icon('stop_ui')}Silêncio</button></div>
    <label style="display:block;margin-top:10px;font-weight:800" for="vol">Volume</label><input type="range" id="vol" min="0" max="1" step=".05" value="${getPrefs().volume}">
    <div class="linha-btn" style="margin-top:14px"><a class="btn sec" href="#/inicio">Sair do cantinho</a></div></div>`;
  };
  draw();
  main.onclick = e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.cena) { cena = b.dataset.cena; const tocando = somAtual; draw(); $(`[data-cena="${cena}"]`, main).focus(); return; }
    if (b.dataset.som) { tocarSom(b.dataset.som, getPrefs().volume); $$('[data-som]', main).forEach(x => x.setAttribute('aria-pressed', String(x === b))); return; }
    if (b.id === 'silencio') { pararSom(); $$('[data-som]', main).forEach(x => x.setAttribute('aria-pressed', 'false')); }
  };
  main.oninput = e => { if (e.target.id === 'vol') setPref('volume', +e.target.value); };
  return pararSom;
}

// ======================= 9. CARTINHA =======================
const L = { desejos: new Set(['arvore', 'familia']), palavras: new Set(['calma']), decor: 'estrela' };
export function cartinha(main) {
  const preview = () => `<div class="carta" id="carta"><div class="decor" aria-hidden="true">${[1, 2, 3].map(() => icon(L.decor)).join('')}</div><h2>Minha cartinha de Natal</h2>
    <p style="text-align:center;margin:0">Neste Natal, eu gostaria de:</p>
    <div class="desejos">${[...L.desejos].map(id => { const w = C.LETTER_WISHES.find(x => x.id === id); return `<div>${icon(id)}${esc(w.rotulo)}</div>`; }).join('') || '<div>(escolha desejos abaixo)</div>'}</div>
    ${L.palavras.size ? `<p class="palavras">${[...L.palavras].map(esc).join(' · ')}</p>` : ''}
    <p style="margin:10px 0 0;font-size:.9rem;color:var(--tinta-2)">Espaço para desenhar ou escrever à mão, se quiser:</p><div class="linhas"></div><div class="linhas"></div>
    <div class="decor" aria-hidden="true">${[1, 2, 3].map(() => icon(L.decor)).join('')}</div></div>`;
  main.innerHTML = `<div class="cab">${back()}<h1 tabindex="-1">Minha cartinha</h1></div>
    <p class="sub">Escolha figuras e palavras. Não precisa escrever nome, nem colocar foto ou endereço.</p>
    <div style="display:grid;gap:14px" class="carta-wrap">
      <div id="prev">${preview()}</div>
      <div class="panel"><h2 id="l-des">Desejos</h2><div class="opcoes" role="group" aria-labelledby="l-des">${C.LETTER_WISHES.map(w => `<button class="opcao" aria-pressed="${L.desejos.has(w.id)}" data-des="${w.id}" style="${L.desejos.has(w.id) ? 'border-color:var(--verde);background:var(--verde-claro)' : ''}">${icon(w.id)}<span>${esc(w.rotulo)}</span></button>`).join('')}</div>
      <h2 id="l-pal" style="margin-top:14px">Palavras</h2><div class="chips" role="group" aria-labelledby="l-pal">${C.LETTER_WORDS.map(p => `<button class="chip" aria-pressed="${L.palavras.has(p)}" data-pal="${esc(p)}">${esc(p)}</button>`).join('')}</div>
      <h2 id="l-dec" style="margin-top:14px">Enfeite</h2><div class="chips" role="radiogroup" aria-labelledby="l-dec">${C.LETTER_DECOR.map(d => `<button class="chip" role="radio" aria-checked="${L.decor === d}" data-dec="${d}">${icon(d)}<span class="sr">${C.ORN_NAMES[d] || d}</span></button>`).join('')}</div>
      <div class="linha-btn" style="margin-top:14px"><button class="btn" id="imp">${icon('imprimir')}Imprimir cartinha</button><button class="btn sec" id="limpa">Começar outra</button></div></div>
    </div>`;
  main.onclick = e => {
    const b = e.target.closest('button'); if (!b) return; let sel;
    if (b.dataset.des) { L.desejos.has(b.dataset.des) ? L.desejos.delete(b.dataset.des) : L.desejos.add(b.dataset.des); sel = `[data-des="${b.dataset.des}"]`; }
    else if (b.dataset.pal) { L.palavras.has(b.dataset.pal) ? L.palavras.delete(b.dataset.pal) : L.palavras.add(b.dataset.pal); sel = `[data-pal="${b.dataset.pal}"]`; }
    else if (b.dataset.dec) { L.decor = b.dataset.dec; sel = `[data-dec="${b.dataset.dec}"]`; }
    else if (b.id === 'limpa') { L.desejos.clear(); L.palavras.clear(); sel = '#limpa'; }
    else if (b.id === 'imp') { printHTML(`<section class="folha">${$('#carta', main).outerHTML}${printFooter()}</section>`); return; }
    cartinha(main); $(sel, main)?.focus();
  };
}

// ======================= 10. FAMÍLIA (área do adulto) =======================
export function familia(main, [aba]) {
  aba = aba || 'guia';
  const P = getPrefs();
  const sw = (k, t, d, v = P[k]) => `<div class="ajuste"><span><b id="sw-${k}">${t}</b><small>${d}</small></span><button class="interruptor" role="switch" aria-checked="${!!v}" aria-labelledby="sw-${k}" data-sw="${k}"></button></div>`;
  const abas = [['guia', 'Guia da ceia'], ['materiais', 'Imprimir'], ['ajustes', 'Ajustes'], ['sobre', 'Privacidade e ajuda']];
  let corpo = '';
  if (aba === 'guia') corpo = `<div class="guia">${C.GUIDE.map(g => `<section class="panel" style="margin-bottom:12px"><h2>${g.titulo}</h2><ul>${g.itens.map(i => `<li>${esc(i)}</li>`).join('')}</ul></section>`).join('')}
    <section class="panel"><h2>Seis atividades sem tela</h2><div class="mat">${C.OFFLINE_ACTIVITIES.map(a => `<div><h3 style="display:flex;gap:8px;align-items:center"><span style="width:40px;height:40px;display:inline-block">${icon(a.icone)}</span>${a.titulo}</h3><p>${a.texto}</p></div>`).join('')}</div></section></div>`;
  if (aba === 'materiais') corpo = `<p class="sub">Tudo em A4, legível em cores ou em preto e branco. Nada de dado da criança é impresso.</p><div class="mat">
    ${[['cartoes', 'Pandora de Bolso', '30 cartões de comunicação para recortar (3 folhas).', 'ajuda'], ['rotinas', 'As 4 rotinas', 'Ceia em casa, visita, dia de Natal e plano mudou, com quadradinho para marcar.', 'mesa'], ['agora', 'Agora e depois', 'Quadro em branco + cartões de atividades para recortar.', 'depois'], ['guia', 'Guia da ceia', 'Antes, durante e depois, em uma folha.', 'historia'], ['ativ', '6 atividades sem tela', 'Ideias simples para fazer em casa.', 'estrela'], ['tudo', 'Kit completo', 'Todos os materiais acima de uma vez.', 'imprimir']].map(([k, t, d, ic]) => `<div class="panel">${icon(ic)}<h3>${t}</h3><p>${d}</p><button class="btn" data-imp="${k}">${icon('imprimir')}Imprimir</button></div>`).join('')}</div>`;
  if (aba === 'ajustes') corpo = `<section class="panel">
    ${sw('voz', 'Voz', voiceAvailable() ? 'Lê textos e cartões em voz alta. Começa desligada.' : 'Este aparelho não tem voz disponível; o texto continua na tela.')}
    <div class="ajuste"><span><b>Volume</b><small>Para voz e sons do cantinho.</small></span><input type="range" min="0" max="1" step=".05" value="${P.volume}" id="vol" style="max-width:180px" aria-label="Volume"></div>
    <div class="ajuste"><span><b id="l-mov">Movimento</b><small>"Parado" mostra o timer sem animação.</small></span><span class="chips" role="radiogroup" aria-labelledby="l-mov">${[['auto', 'Normal'], ['reduzido', 'Pouco'], ['estatico', 'Parado']].map(([v, n]) => `<button class="chip" role="radio" aria-checked="${P.movimento === v}" data-mov="${v}">${n}</button>`).join('')}</span></div>
    <div class="ajuste"><span><b id="l-niv">Brincadeiras</b><small>Quantidade de peças nos jogos.</small></span><span class="chips" role="radiogroup" aria-labelledby="l-niv">${[['simples', 'Mais simples'], ['mais', 'Mais peças']].map(([v, n]) => `<button class="chip" role="radio" aria-checked="${P.nivel === v}" data-niv="${v}">${n}</button>`).join('')}</span></div>
    ${sw('textoMaior', 'Texto maior', 'Aumenta todas as letras.')}${sw('contraste', 'Contraste alto', 'Bordas e textos mais fortes.')}${sw('numeros', 'Números no timer', 'Mostra minutos e segundos sobre a cena.')}
    <div class="ajuste"><span><b>Apagar preferências</b><small>Remove deste aparelho os ajustes e rotinas editadas.</small></span><button class="btn sec" id="apagar">${icon('lixo')}Apagar</button></div></section>`;
  if (aba === 'sobre') corpo = `<section class="panel guia"><h2>Privacidade</h2><ul>
    <li>O Mundo Conecta funciona dentro deste aparelho. Não pedimos nome, foto, idade, diagnóstico, voz ou qualquer dado da criança.</li>
    <li>Não gravamos quais cartões foram tocados, quanto tempo durou o timer ou o que a criança escolheu.</li>
    <li>Ficam salvos no aparelho apenas os ajustes desta área e as rotinas que você editar. Dá para apagar em Ajustes.</li>
    <li>Não há anúncios, chat, rastreadores ou ferramentas de publicidade dentro do aplicativo.</li></ul>
    <h2>Importante</h2><ul><li>Este é um material educativo e de apoio familiar. Não é tratamento, não faz diagnóstico e não substitui profissionais.</li>
    <li>Os cartões complementam, nunca substituem, a forma de comunicação que a criança já usa.</li>
    <li>O timer mostra a passagem do tempo. O fim do timer não garante que o próximo evento vai acontecer naquela hora.</li></ul>
    <h2>Prévia</h2><p>Versão de produção V1 em validação. Conteúdo aguardando revisão de psicóloga, fonoaudióloga e terapeuta ocupacional antes da venda.</p></section>`;
  main.innerHTML = `<div class="cab">${back()}<h1 tabindex="-1">Espaço da família</h1></div>
    <div class="abas" role="tablist">${abas.map(([k, n]) => `<a class="chip" role="tab" aria-selected="${aba === k}" href="#/familia/${k}">${n}</a>`).join('')}</div>${corpo}`;
  main.onclick = e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.sw) { setPref(b.dataset.sw, !getPrefs()[b.dataset.sw]); familia(main, [aba]); $(`[data-sw="${b.dataset.sw}"]`, main).focus(); }
    if (b.dataset.mov) { setPref('movimento', b.dataset.mov); familia(main, [aba]); $(`[data-mov="${b.dataset.mov}"]`, main).focus(); }
    if (b.dataset.niv) { setPref('nivel', b.dataset.niv); J.nivel = null; familia(main, [aba]); $(`[data-niv="${b.dataset.niv}"]`, main).focus(); }
    if (b.id === 'apagar') { clearPrefs(); R.passos = null; familia(main, [aba]); announce('Preferências apagadas deste aparelho.'); }
    if (b.dataset.imp) printHTML(kit(b.dataset.imp));
  };
  main.oninput = e => { if (e.target.id === 'vol') setPref('volume', +e.target.value); };
}

export function kit(k) {
  const parts = [];
  const add = x => parts.push(`<section class="folha">${x}${printFooter()}</section>`);
  if (k === 'cartoes' || k === 'tudo') for (let i = 0; i < 30; i += 12) add(`${printHeader(`Pandora de Bolso · cartões ${i + 1} a ${Math.min(30, i + 12)}`, 'Recorte na linha tracejada. Plastifique se quiser.')}<div class="grade-cartoes">${C.CARDS.slice(i, i + 12).map(c => `<div class="ct corte">${icon(c.id)}${esc(c.rotulo)}</div>`).join('')}</div>`);
  if (k === 'rotinas' || k === 'tudo') Object.values(C.ROUTINES).forEach(r => add(`${printHeader('Minha rotina: ' + r.nome, 'A rotina pode mudar, e tudo bem')}<div class="rot-imp">${r.passos.map((id, i) => `<div><span>${i + 1}</span>${icon(id)}<span>${esc(C.actById(id).rotulo)}</span><i></i></div>`).join('')}</div>`));
  if (k === 'agora' || k === 'tudo') { add(`${printHeader('Agora e depois', 'Cole ou desenhe uma atividade em cada quadro')}<div class="ad-imp"><div>AGORA<div class="vazio-imp"></div></div><div>DEPOIS<div class="vazio-imp"></div></div></div>`); add(`${printHeader('Cartões de atividades', 'Recorte e use no quadro Agora e depois')}<div class="grade-cartoes">${C.ACTIVITIES.slice(0, 12).map(a => `<div class="ct corte">${icon(a.id)}${esc(a.rotulo)}</div>`).join('')}</div>`); add(`${printHeader('Cartões de atividades (2)')}<div class="grade-cartoes">${C.ACTIVITIES.slice(12).map(a => `<div class="ct corte">${icon(a.id)}${esc(a.rotulo)}</div>`).join('')}</div>`); }
  if (k === 'guia' || k === 'tudo') add(`${printHeader('Guia da ceia para a família')}${C.GUIDE.map(g => `<h2 style="font-size:13pt;margin:3mm 0 1mm">${g.titulo}</h2><ul class="lista-imp" style="font-size:10.5pt;margin:0">${g.itens.map(i => `<li>${esc(i)}</li>`).join('')}</ul>`).join('')}`);
  if (k === 'ativ' || k === 'tudo') add(`${printHeader('Seis atividades sem tela')}<div class="ativ-imp">${C.OFFLINE_ACTIVITIES.map(a => `<div>${icon(a.icone)}<b>${a.titulo}</b><p>${a.texto}</p></div>`).join('')}</div>`);
  return parts.join('');
}
