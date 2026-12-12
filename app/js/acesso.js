// Entrega pela Cakto com código de acesso. PREPARADO E DESLIGADO (ativo: false).
// Como funciona quando ligado: a Cakto envia ao comprador, no e-mail "Pagamento Confirmado",
// o link do app com o código (…/index.html?codigo=XXXX-XXXX-XXXX) ou só o código.
// O app compara o resumo SHA-256 do código com a lista abaixo e guarda no aparelho apenas
// "liberado: sim". Nenhum dado da criança nem do comprador passa por aqui.
// Limite honesto: é uma trava simples no aparelho (quem tiver o código entra).
// Código individual por comprador exige servidor + webhook (ver docs/INTEGRACAO-CAKTO.md, fase 2).
import { icon } from './icons.js';
import { pandora } from './pandora.js';

export const ACESSO = {
  ativo: true,             // ligado em 12/12 com OK do CEO (produto Cakto 1443c782)
  edicao: 'natal-2026',
  // Resumos SHA-256 dos códigos válidos (gerar com tests/gerar-codigo.mjs). Nunca o código em texto.
  hashes: ['df22710e4ecda4a1a11ce4d896818eecffbe2e2bee3700cf32925874c4542aca'],
  suporte: 'Responda o e-mail da sua compra.'
};

const CHAVE = 'mc-natal-acesso-v1';
export const normalizar = c => String(c || '').toUpperCase().replace(/[^A-Z0-9]/g, '');

export async function resumo(codigo) {
  const dados = new TextEncoder().encode(ACESSO.edicao + ':' + normalizar(codigo));
  const h = await crypto.subtle.digest('SHA-256', dados);
  return [...new Uint8Array(h)].map(b => b.toString(16).padStart(2, '0')).join('');
}

export async function codigoValido(codigo) {
  if (!normalizar(codigo) || !crypto?.subtle) return false;
  return ACESSO.hashes.includes(await resumo(codigo));
}

const liberado = () => { try { return localStorage.getItem(CHAVE) === ACESSO.edicao; } catch { return false; } };
const marcar = () => { try { localStorage.setItem(CHAVE, ACESSO.edicao); } catch { } };

// Resolve quando o app pode abrir. Com ativo:false resolve na hora.
export async function exigirAcesso(main) {
  if (!ACESSO.ativo || liberado()) return;
  const url = new URL(location.href);
  const daUrl = url.searchParams.get('codigo');
  if (daUrl) { url.searchParams.delete('codigo'); history.replaceState(null, '', url.pathname + url.search + url.hash); }
  if (daUrl && await codigoValido(daUrl)) { marcar(); return; }
  document.body.classList.add('com-porta');
  return new Promise(resolve => {
    main.innerHTML = `<section class="porta-acesso" aria-labelledby="ac-t">
      <div style="width:150px;margin:0 auto">${pandora({ pose: 'bust', expr: 'happy', label: '' })}</div>
      <h1 id="ac-t">Bem-vindos!</h1>
      <p>Para abrir o Natal do Meu Jeito, digite o código de acesso que chegou no e-mail da compra.</p>
      <form id="ac-f" novalidate>
        <label for="ac-c">Código de acesso</label>
        <input id="ac-c" name="codigo" autocomplete="off" autocapitalize="characters" spellcheck="false" inputmode="text" value="${daUrl ? daUrl.replace(/[^A-Za-z0-9-]/g, '') : ''}">
        <button class="btn" type="submit">${icon('check')}<span>Entrar</span></button>
        <p class="retorno" id="ac-r" aria-live="polite">${daUrl ? 'Esse código não abriu. Confira as letras e tente de novo.' : ''}</p>
      </form>
      <p class="nota">O código fica só neste aparelho. Não pedimos nome, foto nem dados da criança.${ACESSO.suporte ? ` Precisa de ajuda? ${ACESSO.suporte}` : ''}</p>
    </section>`;
    const f = main.querySelector('#ac-f');
    f.onsubmit = async e => {
      e.preventDefault();
      const c = f.codigo.value;
      if (await codigoValido(c)) { marcar(); document.body.classList.remove('com-porta'); resolve(); }
      else { main.querySelector('#ac-r').textContent = 'Esse código não abriu. Confira as letras e tente de novo.'; f.codigo.focus(); }
    };
    main.querySelector('#ac-c').focus();
  });
}
