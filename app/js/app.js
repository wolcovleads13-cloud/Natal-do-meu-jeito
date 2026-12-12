// Casca do app: roteamento por hash, atalhos permanentes, porta do adulto e boas-vindas opcionais.
import * as M from './modules.js';
import { icon } from './icons.js';
import { pandora } from './pandora.js';
import { exigirAcesso } from './acesso.js';
import { applyPrefs, getPrefs, setPref, stopVoice, $, $$, shuffle, announce } from './core.js';

const ROTAS = {
  inicio: M.inicio, historias: M.historias, historia: M.historia, tempo: M.tempo, agora: M.agora, dizer: M.dizer,
  rotina: M.rotina, arvore: M.arvore, brincar: M.brincar, cantinho: M.cantinho, cartinha: M.cartinha, familia: M.familia
};
const TITULOS = { inicio: 'Início', historias: 'Histórias', historia: 'História', tempo: 'Hora da Pandora', agora: 'Agora e depois', dizer: 'Quero dizer', rotina: 'Minha rotina', arvore: 'Minha árvore', brincar: 'Brincadeiras', cantinho: 'Cantinho tranquilo', cartinha: 'Minha cartinha', familia: 'Espaço da família' };
let limpar = null, adultoLiberado = false;

function rota() {
  const [nome, ...params] = (location.hash.replace(/^#\/?/, '') || 'inicio').split('/');
  return { nome: ROTAS[nome] ? nome : 'inicio', params };
}

async function render() {
  const { nome, params } = rota();
  if (nome === 'familia' && !adultoLiberado) { const ok = await portaAdulto(); if (!ok) { history.replaceState(null, '', '#/inicio'); return render(); } }
  if (typeof limpar === 'function') limpar();
  stopVoice();
  const main = $('#app'); main.onclick = null; main.oninput = null;
  limpar = ROTAS[nome](main, params) || null;
  document.title = `${TITULOS[nome]} · Mundo Conecta`;
  $$('.atalhos a').forEach(a => { if (a.getAttribute('href') === '#/' + nome) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
  window.scrollTo(0, 0);
  const h = main.querySelector('h1'); if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); }
}

// Porta do adulto: pede tocar três números escritos por extenso. Simples para adultos, sem gesto complexo.
function portaAdulto() {
  return new Promise(resolve => {
    const NOMES = ['zero', 'um', 'dois', 'três', 'quatro', 'cinco', 'seis', 'sete', 'oito', 'nove'];
    const alvo = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 3);
    let pos = 0;
    const d = document.createElement('dialog'); d.setAttribute('aria-labelledby', 'pa-t');
    d.innerHTML = `<div class="dl-cab"><h2 id="pa-t">Área do adulto</h2><button class="mini" data-x aria-label="Fechar">${icon('fechar')}</button></div>
      <div class="dl-corpo"><p>Para entrar, toque nos números <b>${alvo.map(n => NOMES[n]).join(', ')}</b>, nessa ordem.</p>
      <div class="porta-num">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => `<button data-n="${n}">${n}</button>`).join('')}</div><p class="retorno" aria-live="polite" id="pa-r"></p></div>`;
    document.body.append(d);
    const fim = v => { d.close(); d.remove(); resolve(v); };
    d.addEventListener('cancel', e => { e.preventDefault(); fim(false); });
    d.onclick = e => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.x !== undefined) return fim(false);
      if (+b.dataset.n === alvo[pos]) { pos++; $('#pa-r', d).textContent = `${pos} de 3`; if (pos === 3) { adultoLiberado = true; fim(true); } }
      else { pos = 0; $('#pa-r', d).textContent = 'Vamos de novo, do primeiro número.'; }
    };
    d.showModal(); d.querySelector('[data-n]').focus();
  });
}

// Boas-vindas opcionais (até 3 passos, com Pular). Só ajustes do adulto; nada sobre a criança.
function boasVindas() {
  if (getPrefs().boasVindas) return;
  const passos = [
    { t: 'Bem-vindos ao Natal do Meu Jeito', d: 'Tudo já vem pronto para usar. Se quiser, ajuste três coisas rápidas. Dá para mudar depois no Espaço da família.', op: null },
    { t: 'Voz', d: 'A voz lê histórias e cartões em voz alta. Começa desligada.', op: ['voz', [[false, 'Deixar desligada'], [true, 'Ligar voz']]] },
    { t: 'Movimento', d: 'Escolha quanto as cenas se mexem.', op: ['movimento', [['auto', 'Normal'], ['reduzido', 'Pouco movimento'], ['estatico', 'Tudo parado']]] }
  ];
  let i = 0;
  const d = document.createElement('dialog'); d.setAttribute('aria-labelledby', 'bv-t');
  const draw = () => {
    const p = passos[i];
    d.innerHTML = `<div class="dl-corpo" style="text-align:center;padding-top:20px"><div style="width:140px;margin:0 auto">${pandora({ pose: 'bust', expr: 'happy', label: '' })}</div>
      <h2 id="bv-t">${p.t}</h2><p>${p.d}</p>
      ${p.op ? `<div class="chips" style="justify-content:center;margin-bottom:14px">${p.op[1].map(([v, n]) => `<button class="chip" aria-pressed="${getPrefs()[p.op[0]] === v}" data-v='${JSON.stringify(v)}'>${n}</button>`).join('')}</div>` : ''}
      <div class="linha-btn" style="justify-content:center"><button class="btn sec" data-pular>Pular</button><button class="btn" data-prox>${i < passos.length - 1 ? 'Próximo' : 'Começar'}</button></div>
      <p style="font-size:.8rem;color:var(--tinta-2);margin-top:12px">Passo ${i + 1} de ${passos.length}</p></div>`;
  };
  draw(); document.body.append(d);
  const fim = () => { setPref('boasVindas', true); d.close(); d.remove(); $('#app h1')?.focus(); };
  d.addEventListener('cancel', e => { e.preventDefault(); fim(); });
  d.onclick = e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.pular !== undefined) return fim();
    if (b.dataset.v) { setPref(passos[i].op[0], JSON.parse(b.dataset.v)); draw(); d.querySelector(`[data-v='${b.dataset.v}']`)?.focus(); return; }
    if (b.dataset.prox !== undefined) { if (++i >= passos.length) return fim(); draw(); d.querySelector('[data-prox]').focus(); }
  };
  d.showModal(); d.querySelector('[data-prox]').focus();
}

// ---------- montagem ----------
$('#marca-ic').innerHTML = pandora({ pose: 'bust', expr: 'happy', label: '' });
$('#voz').addEventListener('click', () => { setPref('voz', !getPrefs().voz); if (!getPrefs().voz) stopVoice(); announce(getPrefs().voz ? 'Voz ligada' : 'Voz desligada'); render(); });
$$('.atalhos a').forEach(a => { const ic = a.dataset.ic; a.insertAdjacentHTML('afterbegin', icon(ic)); });
$('#adulto').innerHTML = icon('adulto') + '<span>Adulto</span>';
applyPrefs();
await exigirAcesso($('#app'));
addEventListener('hashchange', render);
render();
if (!/[?&](sem-boas-vindas|captura)/.test(location.search)) boasVindas();
// Offline: registra o service worker quando o ambiente permite (não funciona dentro de iframes de prévia).
if ('serviceWorker' in navigator && location.protocol === 'https:' && window.top === window.self) navigator.serviceWorker.register('sw.js').catch(() => { });
