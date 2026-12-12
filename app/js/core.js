// Núcleo: preferências (só no aparelho), voz/narração, avisos acessíveis, impressão e utilidades.
import { icon } from './icons.js';

// ---------- preferências ----------
// Guardamos SOMENTE configurações não identificadoras (som, movimento, texto, contraste...) e
// rotinas editadas pelo adulto. Nada sobre o uso da criança (cartões tocados, tempo, escolhas) é gravado.
const KEY = 'mc-natal-prefs-v1';
const DEFAULTS = { voz: false, volume: .8, movimento: 'auto', contraste: false, textoMaior: false, numeros: true, nivel: 'simples', boasVindas: false, rotinas: null };
let prefs = { ...DEFAULTS };
let persist = true;
try { const raw = localStorage.getItem(KEY); if (raw) prefs = { ...DEFAULTS, ...JSON.parse(raw) }; } catch { persist = false; }
export const getPrefs = () => prefs;
export function setPref(k, v) {
  prefs[k] = v;
  if (persist) try { localStorage.setItem(KEY, JSON.stringify(prefs)); } catch { /* armazenamento indisponível: segue só na sessão */ }
  applyPrefs();
}
export function clearPrefs() {
  try { localStorage.removeItem(KEY); } catch { }
  prefs = { ...DEFAULTS }; applyPrefs();
}
export function reducedMotion() {
  if (prefs.movimento === 'reduzido' || prefs.movimento === 'estatico') return true;
  return matchMedia('(prefers-reduced-motion: reduce)').matches;
}
export function applyPrefs() {
  const h = document.documentElement;
  h.classList.toggle('contraste', !!prefs.contraste);
  h.classList.toggle('texto-maior', !!prefs.textoMaior);
  h.classList.toggle('sem-movimento', prefs.movimento === 'reduzido' || prefs.movimento === 'estatico');
  document.querySelectorAll('[data-voz-toggle]').forEach(b => {
    b.setAttribute('aria-pressed', String(prefs.voz));
    b.querySelector('.lbl').textContent = prefs.voz ? 'Voz ligada' : 'Voz desligada';
    b.querySelector('.ic').innerHTML = icon(prefs.voz ? 'alto_on' : 'alto');
  });
}

// ---------- voz ----------
// 1º: narração pré-gravada (audio/manifest.json → arquivos .mp3 locais, voz sintética PT-BR gerada offline).
// 2º: voz do navegador (speechSynthesis) em pt-BR, se existir. 3º: só texto. Áudio nunca toca sozinho.
let manifest = null, current = null;
fetch('audio/manifest.json').then(r => r.ok ? r.json() : null).then(m => { manifest = m; }).catch(() => { });
export function hash(t) { let h = 5381; for (const c of t) h = ((h * 33) ^ c.codePointAt(0)) >>> 0; return h.toString(36); }
export function stopVoice() {
  if (current) { current.pause(); current = null; }
  if ('speechSynthesis' in window) speechSynthesis.cancel();
}
export function voiceAvailable() { return !!manifest || ('speechSynthesis' in window); }
export function say(text, { force = false } = {}) {
  if (!prefs.voz && !force) return false;
  stopVoice();
  const file = manifest && manifest[hash(text)];
  if (file) {
    current = new Audio('audio/' + file); current.volume = prefs.volume;
    current.play().catch(() => fallbackSpeak(text));
    return true;
  }
  return fallbackSpeak(text);
}
function fallbackSpeak(text) {
  if (!('speechSynthesis' in window)) return false;
  const u = new SpeechSynthesisUtterance(text); u.lang = 'pt-BR'; u.rate = .9; u.volume = prefs.volume;
  const v = speechSynthesis.getVoices().find(v => v.lang && v.lang.toLowerCase().startsWith('pt'));
  if (v) u.voice = v;
  speechSynthesis.speak(u); return true;
}

// ---------- avisos para leitor de tela (sem anunciar cada segundo) ----------
export function announce(msg) {
  const el = document.getElementById('aviso');
  if (!el) return;
  el.textContent = '';
  setTimeout(() => { el.textContent = msg; }, 60);
}

// ---------- utilidades ----------
export const $ = (s, r = document) => r.querySelector(s);
export const $$ = (s, r = document) => [...r.querySelectorAll(s)];
export const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
export function shuffle(a) { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
export const back = (href = '#/inicio', txt = 'Início') => `<a class="voltar" href="${href}">${icon('seta_esq')}${txt}</a>`;
export function tip(text) { return `<p class="dica">${icon('ajuda_adulto')}<span><b>Para o adulto:</b> ${text}</span></p>`; }

// Diálogo de escolha (lista de opções com pictograma). Retorna Promise com o id escolhido ou null.
export function pick(title, options) {
  return new Promise(resolve => {
    const d = document.createElement('dialog');
    d.setAttribute('aria-labelledby', 'dl-t');
    d.innerHTML = `<div class="dl-cab"><h2 id="dl-t">${esc(title)}</h2><button class="mini" data-x aria-label="Fechar">${icon('fechar')}</button></div>
      <div class="dl-corpo"><div class="opcoes">${options.map(o => `<button class="opcao" data-id="${o.id}">${icon(o.icone || o.id)}<span>${esc(o.rotulo)}</span></button>`).join('')}</div></div>`;
    document.body.append(d);
    const done = v => { d.close(); d.remove(); resolve(v); };
    d.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) { if (e.target === d) done(null); return; } if (b.dataset.x !== undefined) done(null); else done(b.dataset.id); });
    d.addEventListener('cancel', e => { e.preventDefault(); done(null); });
    d.showModal();
    d.querySelector('.opcao')?.focus();
  });
}

// ---------- impressão A4 ----------
export function printHTML(html) {
  const root = document.getElementById('imprimir');
  root.innerHTML = html;
  document.body.classList.add('imprimindo');
  const end = () => { document.body.classList.remove('imprimindo'); root.innerHTML = ''; removeEventListener('afterprint', end); };
  addEventListener('afterprint', end);
  setTimeout(() => { window.print(); setTimeout(() => { if (!matchMedia('print').matches) end(); }, 1500); }, 80);
}
export function printHeader(title, sub = 'Mundo Conecta · Natal do Meu Jeito') {
  return `<div class="cab-imp">${icon('pandora_pata')}<div><b>${esc(title)}</b><small>${esc(sub)}</small></div></div>`;
}
export const printFooter = () => `<p class="rodape">Material de apoio para uso familiar. Não é tratamento nem substitui acompanhamento profissional. Não escreva dados pessoais da criança neste papel se for compartilhá-lo.</p>`;
