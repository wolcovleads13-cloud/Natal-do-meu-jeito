// Pandora — personagem original do Mundo Conecta (Natal do Meu Jeito).
// Arte vetorial autoral, gerada em código: a mesma fonte alimenta app, impressos e vídeos.
// Ficha: husky fêmea, pelagem cinza e branca, DOIS olhos azuis, cachecol tricô verde/vermelho,
// medalha dourada com patinha. Proporção: cabeça ~46% da altura sentada.

let uid = 0;

export const PANDORA_COLORS = {
  furDark: '#5B6673', furMid: '#7D8996', furLight: '#A9B3BE', white: '#FBFAF7', whiteShade: '#E4E2DD',
  earPink: '#E8A9A4', irisLight: '#8FD0F2', iris: '#4FA6DB', irisDark: '#1E5F93', pupil: '#14202B',
  nose: '#232A31', tongue: '#E57D7A', scarfRed: '#B54848', scarfRedDark: '#8E3333',
  scarfGreen: '#315D49', scarfGreenDark: '#21402F', gold: '#D9B262', goldDark: '#A9823A', goldLight: '#F4DE9C'
};

function defs(p, simple) {
  const c = PANDORA_COLORS;
  return `<defs>
  <radialGradient id="${p}fur" cx="50%" cy="35%" r="70%"><stop offset="0" stop-color="${c.furLight}"/><stop offset=".55" stop-color="${c.furMid}"/><stop offset="1" stop-color="${c.furDark}"/></radialGradient>
  <radialGradient id="${p}body" cx="50%" cy="20%" r="85%"><stop offset="0" stop-color="${c.furMid}"/><stop offset="1" stop-color="${c.furDark}"/></radialGradient>
  <radialGradient id="${p}white" cx="45%" cy="30%" r="75%"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".7" stop-color="${c.white}"/><stop offset="1" stop-color="${c.whiteShade}"/></radialGradient>
  <radialGradient id="${p}iris" cx="45%" cy="40%" r="60%"><stop offset="0" stop-color="${c.irisLight}"/><stop offset=".55" stop-color="${c.iris}"/><stop offset="1" stop-color="${c.irisDark}"/></radialGradient>
  <radialGradient id="${p}ear" cx="50%" cy="70%" r="70%"><stop offset="0" stop-color="#F5C9C3"/><stop offset="1" stop-color="${c.earPink}"/></radialGradient>
  <linearGradient id="${p}gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c.goldLight}"/><stop offset=".5" stop-color="${c.gold}"/><stop offset="1" stop-color="${c.goldDark}"/></linearGradient>
  <linearGradient id="${p}nose" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4A535C"/><stop offset="1" stop-color="${c.nose}"/></linearGradient>
  <pattern id="${p}knitR" width="10" height="9" patternUnits="userSpaceOnUse"><rect width="10" height="9" fill="${c.scarfRed}"/><path d="M0 0l5 7 5-7" fill="none" stroke="${c.scarfRedDark}" stroke-width="1.6" opacity=".55"/></pattern>
  <pattern id="${p}knitG" width="10" height="9" patternUnits="userSpaceOnUse"><rect width="10" height="9" fill="${c.scarfGreen}"/><path d="M0 0l5 7 5-7" fill="none" stroke="${c.scarfGreenDark}" stroke-width="1.6" opacity=".6"/></pattern>
  ${simple ? '' : `<filter id="${p}soft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="3"/></filter>`}
</defs>`;
}

// Olhos por expressão. (x,y) = centro do olho.
function eye(p, x, y, expr, flip) {
  const c = PANDORA_COLORS;
  if (expr === 'happy') {
    return `<path d="M${x - 17} ${y + 3}Q${x} ${y - 16} ${x + 17} ${y + 3}" fill="none" stroke="${c.pupil}" stroke-width="5.5" stroke-linecap="round"/>`;
  }
  if (expr === 'sleepy') {
    return `<path d="M${x - 17} ${y}Q${x} ${y + 12} ${x + 17} ${y}" fill="none" stroke="${c.pupil}" stroke-width="5" stroke-linecap="round"/>
    <path d="M${x - 14} ${y + 9}l-4 5M${x} ${y + 12}v6M${x + 14} ${y + 9}l4 5" stroke="${c.pupil}" stroke-width="2.5" stroke-linecap="round" opacity=".6"/>`;
  }
  const look = expr === 'curious' ? (flip ? -3 : 3) : 0;
  return `<g>
    <ellipse cx="${x}" cy="${y}" rx="19" ry="21" fill="#fff"/>
    <ellipse cx="${x + look}" cy="${y + 1}" rx="15.5" ry="17.5" fill="url(#${p}iris)"/>
    <ellipse cx="${x + look}" cy="${y + 2}" rx="8" ry="9.5" fill="${c.pupil}"/>
    <circle cx="${x + look - 6}" cy="${y - 7}" r="5.2" fill="#fff"/>
    <circle cx="${x + look + 6}" cy="${y + 8}" r="2.3" fill="#fff" opacity=".85"/>
    <path d="M${x - 21} ${y - 6}Q${x} ${y - 27} ${x + 21} ${y - 6}" fill="none" stroke="${c.pupil}" stroke-width="4" stroke-linecap="round"/>
    <path d="M${flip ? x - 21 : x + 21} ${y - 6}l${flip ? -6 : 6} -4" stroke="${c.pupil}" stroke-width="3.5" stroke-linecap="round"/>
  </g>`;
}

function mouth(expr) {
  const c = PANDORA_COLORS;
  if (expr === 'happy' || expr === 'open') {
    return `<path d="M181 238Q200 270 219 238Z" fill="#7A3B3B"/><path d="M188 249Q200 266 212 249Q200 244 188 249Z" fill="${c.tongue}"/>
    <path d="M176 234Q188 244 200 234Q212 244 224 234" fill="none" stroke="${c.pupil}" stroke-width="4" stroke-linecap="round"/>`;
  }
  if (expr === 'sleepy') return `<path d="M188 238Q200 245 212 238" fill="none" stroke="${c.pupil}" stroke-width="3.5" stroke-linecap="round"/>`;
  return `<path d="M178 234Q189 246 200 236Q211 246 222 234" fill="none" stroke="${c.pupil}" stroke-width="4" stroke-linecap="round"/>`;
}

// Cabeça centrada em (200,185), largura ~250.
// Contorno com tufos desenhados à mão (sem ruído), para pelagem limpa em qualquer tamanho.
function tufts(cx, cy, rx, ry, n, depth, a0 = 0, a1 = Math.PI * 2) {
  let d = '';
  for (let i = 0; i <= n; i++) {
    const a = a0 + (a1 - a0) * i / n, am = a0 + (a1 - a0) * (i - .5) / n;
    const x = cx + Math.cos(a) * rx, y = cy + Math.sin(a) * ry;
    if (i === 0) { d += `M${x.toFixed(1)} ${y.toFixed(1)}`; continue; }
    const qx = cx + Math.cos(am) * (rx + depth), qy = cy + Math.sin(am) * (ry + depth);
    d += `Q${qx.toFixed(1)} ${qy.toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)}`;
  }
  return d;
}

function head(p, expr, simple) {
  const c = PANDORA_COLORS;
  const ruff = tufts(200, 206, 132, 98, 14, 16, -Math.PI * .02, Math.PI * 1.02) + 'Z';
  return `<g class="pd-head">
  <!-- orelhas -->
  <g class="pd-ear-l"><path d="M92 140Q78 62 104 28Q114 22 124 30Q158 58 170 100Z" fill="url(#${p}fur)"/><path d="M106 118Q98 70 112 46Q140 70 150 102Z" fill="url(#${p}ear)"/><path d="M108 116q12-10 10-34M118 112q10-8 10-26M110 120q18-4 26-16" stroke="#fff" stroke-width="3.5" stroke-linecap="round" fill="none" opacity=".9"/></g>
  <g class="pd-ear-r"><path d="M308 140Q322 62 296 28Q286 22 276 30Q242 58 230 100Z" fill="url(#${p}fur)"/><path d="M294 118Q302 70 288 46Q260 70 250 102Z" fill="url(#${p}ear)"/><path d="M292 116q-12-10-10-34M282 112q-10-8-10-26M290 120q-18-4-26-16" stroke="#fff" stroke-width="3.5" stroke-linecap="round" fill="none" opacity=".9"/></g>
  <!-- juba das bochechas (tufos) -->
  <path d="${ruff}" fill="url(#${p}fur)"/>
  <!-- crânio cinza -->
  <ellipse cx="200" cy="180" rx="122" ry="108" fill="url(#${p}fur)"/>
  <path d="M110 120Q150 86 200 84Q250 86 290 120" fill="none" stroke="#D5DCE2" stroke-width="5" stroke-linecap="round" opacity=".22"/>
  <!-- máscara branca: bochechas, focinho e faixa sob os olhos -->
  <path d="M82 196Q86 164 122 160Q150 158 170 172Q186 184 192 196Q200 176 200 176Q200 176 208 196Q214 184 230 172Q250 158 278 160Q314 164 318 196Q320 240 290 270Q252 300 200 300Q148 300 110 270Q80 240 82 196Z" fill="url(#${p}white)"/>
  <path d="M${tufts(200, 262, 84, 40, 10, 9, Math.PI * .05, Math.PI * .95).slice(1)}" fill="url(#${p}white)"/>
  <!-- marcação central (pico de viúva) -->
  <path d="M200 96Q178 118 182 150Q188 176 200 192Q212 176 218 150Q222 118 200 96Z" fill="${c.furDark}" opacity=".55"/>
  <!-- pintas brancas das sobrancelhas -->
  <ellipse cx="156" cy="146" rx="14" ry="9" fill="#fff" transform="rotate(-14 156 146)"/>
  <ellipse cx="244" cy="146" rx="14" ry="9" fill="#fff" transform="rotate(14 244 146)"/>
  <!-- bochechas -->
  <ellipse cx="132" cy="234" rx="19" ry="10" fill="#F2B0A8" opacity=".42"/>
  <ellipse cx="268" cy="234" rx="19" ry="10" fill="#F2B0A8" opacity=".42"/>
  ${eye(p, 154, 192, expr, true)}${eye(p, 246, 192, expr, false)}
  <!-- focinho -->
  <ellipse cx="200" cy="236" rx="42" ry="30" fill="#fff"/>
  <path d="M182 212Q200 203 218 212Q222 223 207 231Q200 235 193 231Q178 223 182 212Z" fill="url(#${p}nose)"/>
  <ellipse cx="194" cy="213" rx="7" ry="3.4" fill="#fff" opacity=".6"/>
  <path d="M200 232V240" stroke="${c.pupil}" stroke-width="3.5" stroke-linecap="round"/>
  <g transform="translate(0 6)">${mouth(expr)}</g>
  <circle cx="176" cy="230" r="1.8" fill="${c.furMid}"/><circle cx="170" cy="238" r="1.8" fill="${c.furMid}"/><circle cx="224" cy="230" r="1.8" fill="${c.furMid}"/><circle cx="230" cy="238" r="1.8" fill="${c.furMid}"/>
</g>`;
}

function scarf(p, y = 300) {
  return `<g class="pd-scarf">
  <path d="M112 ${y - 18}Q200 ${y + 22} 288 ${y - 18}L294 ${y + 14}Q200 ${y + 58} 106 ${y + 14}Z" fill="url(#${p}knitR)"/>
  <path d="M110 ${y - 2}Q200 ${y + 38} 290 ${y - 2}" fill="none" stroke="url(#${p}knitG)" stroke-width="12"/>
  <path d="M112 ${y - 18}Q200 ${y + 22} 288 ${y - 18}" fill="none" stroke="#fff" stroke-width="2" opacity=".25"/>
  <g class="pd-scarf-end"><path d="M236 ${y + 20}L262 ${y + 24}L258 ${y + 112}L228 ${y + 106}Z" fill="url(#${p}knitR)"/>
  <rect x="231" y="${y + 52}" width="29" height="11" transform="rotate(4 245 ${y + 57})" fill="url(#${p}knitG)"/>
  <rect x="230" y="${y + 78}" width="29" height="11" transform="rotate(4 245 ${y + 83})" fill="url(#${p}knitG)"/>
  <path d="M229 ${y + 106}l-2 14M236 ${y + 107}l-1 15M243 ${y + 108}v15M250 ${y + 109}l1 14M257 ${y + 111}l2 13" stroke="#8E3333" stroke-width="4" stroke-linecap="round"/></g>
</g>`;
}

function medal(p, x = 200, y = 352) {
  return `<g class="pd-medal"><path d="M${x} ${y - 26}V${y - 14}" stroke="#A9823A" stroke-width="4"/>
  <circle cx="${x}" cy="${y}" r="17" fill="url(#${p}gold)" stroke="#A9823A" stroke-width="2.5"/>
  <circle cx="${x}" cy="${y}" r="12" fill="none" stroke="#F4DE9C" stroke-width="1.2" opacity=".8"/>
  <g fill="#8A6A2C"><ellipse cx="${x}" cy="${y + 4}" rx="6" ry="5"/><circle cx="${x - 7}" cy="${y - 3}" r="2.6"/><circle cx="${x - 2.5}" cy="${y - 7}" r="2.6"/><circle cx="${x + 2.5}" cy="${y - 7}" r="2.6"/><circle cx="${x + 7}" cy="${y - 3}" r="2.6"/></g>
  <circle cx="${x - 6}" cy="${y - 8}" r="3" fill="#fff" opacity=".6"/></g>`;
}

function body(p, simple) {
  const c = PANDORA_COLORS;
  return `<g class="pd-body">
  <ellipse cx="205" cy="454" rx="150" ry="13" fill="#2B3A33" opacity=".16"/>
  <!-- cauda enrolada -->
  <g class="pd-tail"><path d="M292 436Q372 432 378 352Q380 312 350 306Q330 306 336 326Q356 352 340 384Q326 410 300 412Z" fill="url(#${p}body)"/>
  <path d="M378 352Q380 312 350 306Q330 306 336 326Q348 332 356 350Q368 356 378 352Z" fill="#fff"/></g>
  <!-- tronco arredondado -->
  <path d="M122 296Q92 352 100 414Q106 452 150 454H252Q296 452 302 414Q310 352 280 296Z" fill="url(#${p}body)"/>
  <!-- peito branco em tufos -->
  <path d="M142 300Q128 360 140 420Q150 452 200 452Q250 452 260 420Q272 360 258 300Q240 330 226 318Q214 340 200 326Q186 340 174 318Q160 330 142 300Z" fill="url(#${p}white)"/>
  <!-- patas dianteiras -->
  <path d="M146 368Q136 414 142 438Q146 456 168 456Q190 456 190 440Q192 404 186 368Z" fill="#fff"/>
  <path d="M254 368Q264 414 258 438Q254 456 232 456Q210 456 210 440Q208 404 214 368Z" fill="#fff"/>
  <path d="M188 372Q186 410 190 440M212 372Q214 410 210 440" stroke="${c.whiteShade}" stroke-width="3" fill="none"/>
  <path d="M158 452v-8M167 453v-9M176 452v-8M224 452v-8M233 453v-9M242 452v-8" stroke="#D6D3CC" stroke-width="2.6" stroke-linecap="round"/>
  <!-- sombra da cabeça sobre o corpo -->
  <ellipse cx="200" cy="312" rx="96" ry="16" fill="#1E2B33" opacity=".18"${simple ? '' : ` filter="url(#${p}soft)"`}/>
</g>`;
}

/**
 * Gera a Pandora em SVG.
 * pose: 'sit' (corpo inteiro), 'bust' (cabeça + cachecol), 'peek' (cabeça + patas na borda)
 * expr: 'calm' | 'happy' | 'curious' | 'sleepy' | 'open'
 */
export function pandora({ pose = 'sit', expr = 'calm', simple = false, label = 'Pandora, husky cinza e branca de olhos azuis', cls = '' } = {}) {
  const p = `pd${++uid}_`;
  const tilt = expr === 'curious' ? ' transform="rotate(-6 200 190)"' : '';
  const aria = label ? `role="img" aria-label="${label}"` : 'aria-hidden="true"';
  if (pose === 'bust') {
    return `<svg class="pandora ${cls}" viewBox="60 10 280 390" ${aria}>${defs(p, simple)}
      <path d="M120 300Q100 350 104 400H296Q300 350 280 300Z" fill="url(#${p}body)"/><path d="M150 300Q140 350 146 400H254Q260 350 250 300Z" fill="url(#${p}white)"/>
      <g${tilt}>${head(p, expr, simple)}</g>${scarf(p)}${medal(p)}</svg>`;
  }
  if (pose === 'peek') {
    return `<svg class="pandora ${cls}" viewBox="60 10 280 330" ${aria}>${defs(p, simple)}
      <g${tilt}>${head(p, expr, simple)}</g>${scarf(p)}
      <g class="pd-paws"><ellipse cx="150" cy="330" rx="30" ry="18" fill="#fff" stroke="#E4E2DD" stroke-width="2"/><ellipse cx="250" cy="330" rx="30" ry="18" fill="#fff" stroke="#E4E2DD" stroke-width="2"/>
      <path d="M138 326v8M150 324v10M162 326v8M238 326v8M250 324v10M262 326v8" stroke="#D6D3CC" stroke-width="2.5" stroke-linecap="round"/></g></svg>`;
  }
  return `<svg class="pandora ${cls}" viewBox="40 10 350 460" ${aria}>${defs(p, simple)}
    ${body(p, simple)}<g${tilt}>${head(p, expr, simple)}</g>${scarf(p)}${medal(p)}</svg>`;
}
