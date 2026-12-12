// Cenas ilustradas (vetor autoral, em camadas): histórias, timer, cantinho e árvore.
// Todas compõem a mesma Pandora de pandora.js, para a personagem nunca mudar.
import { pandora } from './pandora.js';
import { ICONS } from './icons.js';

let sid = 0;
const W = 800, H = 500;
const pd = (x, y, w, o = {}) => pandora({ label: '', ...o }).replace('<svg ', `<svg x="${x}" y="${y}" width="${w}" height="${w * 1.32}" `);
const ic = (name, x, y, s) => `<g transform="translate(${x} ${y}) scale(${s / 128})">${ICONS[name]}</g>`;

// ---------- fundos ----------
function room(p, { night = true, lamp = true, garland = true } = {}) {
  return `<defs>
    <linearGradient id="${p}wall" x2="0" y2="1"><stop offset="0" stop-color="#F3E2C6"/><stop offset="1" stop-color="#E9CFA8"/></linearGradient>
    <linearGradient id="${p}floor" x2="0" y2="1"><stop offset="0" stop-color="#B98257"/><stop offset="1" stop-color="#8E5E3C"/></linearGradient>
    <linearGradient id="${p}sky" x2="0" y2="1"><stop offset="0" stop-color="${night ? '#1F3550' : '#9FD3EE'}"/><stop offset="1" stop-color="${night ? '#3D5A7A' : '#DDF0F8'}"/></linearGradient>
    <radialGradient id="${p}glow" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#FFE7A8" stop-opacity=".75"/><stop offset="1" stop-color="#FFE7A8" stop-opacity="0"/></radialGradient>
    <radialGradient id="${p}vig" cx="50%" cy="45%" r="75%"><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#3A2414" stop-opacity=".28"/></radialGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#${p}wall)"/>
  <path d="M0 0H${W}V40H0Z" fill="#E6C99E" opacity=".6"/>
  <g transform="translate(70 70)"><rect width="190" height="180" rx="8" fill="url(#${p}sky)"/>
    ${night ? '<circle cx="140" cy="46" r="20" fill="#F7E7B4"/><g fill="#fff"><circle cx="40" cy="30" r="2"/><circle cx="80" cy="60" r="1.6"/><circle cx="160" cy="110" r="1.8"/><circle cx="30" cy="100" r="1.5"/><circle cx="110" cy="20" r="1.4"/></g>' : '<circle cx="140" cy="46" r="22" fill="#FFF1B8"/><ellipse cx="60" cy="60" rx="34" ry="12" fill="#fff" opacity=".8"/>'}
    <path d="M0 150Q50 128 95 146Q140 126 190 144V180H0Z" fill="${night ? '#2D4A3E' : '#7FB28F'}"/>
    <path d="M95 0V180M0 90H190" stroke="#F8EBD3" stroke-width="10"/><rect width="190" height="180" rx="8" fill="none" stroke="#F8EBD3" stroke-width="12"/>
    <rect x="-12" y="176" width="214" height="14" rx="5" fill="#D9B98E"/></g>
  ${garland ? `<path d="M0 26Q100 70 200 28T400 30T600 28T800 26" fill="none" stroke="#3E7D5F" stroke-width="12" stroke-linecap="round"/>
  <g>${[60, 140, 230, 320, 410, 500, 590, 680, 760].map((x, i) => `<circle cx="${x}" cy="${36 + (i % 2) * 10}" r="7" fill="${['#E9C46A', '#C24B45', '#8FD0F2'][i % 3]}"/><circle cx="${x}" cy="${36 + (i % 2) * 10}" r="16" fill="url(#${p}glow)"/>`).join('')}</g>` : ''}
  <rect y="370" width="${W}" height="130" fill="url(#${p}floor)"/>
  <path d="M0 370H${W}" stroke="#6E4529" stroke-width="4"/>
  <g stroke="#7A4E31" stroke-width="2" opacity=".35">${[410, 450, 490].map(y => `<path d="M0 ${y}H${W}"/>`).join('')}</g>
  <ellipse cx="420" cy="440" rx="300" ry="42" fill="#C9675C" opacity=".85"/><ellipse cx="420" cy="440" rx="270" ry="32" fill="none" stroke="#F4DE9C" stroke-width="4" stroke-dasharray="10 8" opacity=".7"/>
  ${lamp ? `<circle cx="690" cy="170" r="140" fill="url(#${p}glow)"/><path d="M668 360V200M650 360H686" stroke="#5B4130" stroke-width="7" stroke-linecap="round"/><path d="M646 200L660 150H676L690 200Z" fill="#F4DE9C" stroke="#C8A35D" stroke-width="3"/>` : ''}`;
}
const vignette = p => `<rect width="${W}" height="${H}" fill="url(#${p}vig)" pointer-events="none"/>`;

function tree(x, y, s = 1, fill = 'full', p = '') {
  const orn = fill === 'empty' ? [] : fill === 'half' ? [[0, -150, 'estrela'], [-40, -60, 'bola_vermelha'], [30, -20, 'bola_azul'], [-10, 30, 'laco']] :
    [[0, -150, 'estrela'], [-40, -80, 'bola_vermelha'], [36, -70, 'bola_azul'], [-60, -10, 'sino'], [10, -30, 'bola_dourada'], [56, 10, 'laco'], [-30, 40, 'bola_azul'], [30, 50, 'bola_vermelha'], [-70, 60, 'estrela'], [70, 64, 'coracao']];
  const lights = fill === 'full' ? [[-50, -100], [40, -110], [-20, -40], [60, -30], [-70, 20], [20, 10], [-40, 80], [80, 40]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="5" fill="#FFE7A8"/><circle cx="${a}" cy="${b}" r="13" fill="#FFE7A8" opacity=".35"/>`).join('') : '';
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="0" cy="118" rx="110" ry="14" fill="#3A2414" opacity=".2"/>
    <rect x="-16" y="84" width="32" height="36" rx="4" fill="#7A4E31"/>
    <path d="M0 -170L-62 -80H-38L-88 0H-58L-110 90H110L58 0H88L38 -80H62Z" fill="#2F6B50"/>
    <path d="M0 -170L-62 -80H-38L-88 0H-58L-110 90H0Z" fill="#3E7D5F"/>
    <path d="M-36 -80Q0 -66 36 -80M-60 0Q0 18 60 0M-90 88Q0 104 90 88" fill="none" stroke="#235740" stroke-width="5" opacity=".6"/>
    ${lights}
    ${orn.map(([a, b, n]) => ic(n, a - (n === 'estrela' && b === -150 ? 26 : 16), b - (n === 'estrela' && b === -150 ? 30 : 16), n === 'estrela' && b === -150 ? 52 : 32)).join('')}
  </g>`;
}
const gift = (x, y, s, c1 = '#C24B45', c2 = '#F4DE9C') => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-40" y="-50" width="80" height="60" rx="6" fill="${c1}"/><rect x="-46" y="-62" width="92" height="18" rx="5" fill="${c1}" opacity=".85"/><rect x="-46" y="-62" width="92" height="18" rx="5" fill="#fff" opacity=".12"/><rect x="-6" y="-62" width="12" height="72" fill="${c2}"/><path d="M0 -62C-30 -62 -28 -88 -14 -82Q-2 -76 0 -62M0 -62C30 -62 28 -88 14 -82Q2 -76 0 -62" fill="${c2}"/></g>`;
// Pessoas: corpo com braços, cabelo variado, olhos com brilho, bochechas e expressão. kid = criança (menor).
const HAIRS = {
  curto: '<path d="M-31 -40Q-32 -74 0 -74Q32 -74 31 -40Q24 -58 0 -56Q-22 -58 -31 -40Z"/>',
  longo: '<path d="M-33 -36Q-36 -76 0 -76Q36 -76 33 -36L36 10Q24 2 22 -30Q14 -54 0 -54Q-14 -54 -22 -30Q-24 2 -36 10Z"/>',
  coque: '<circle cx="0" cy="-78" r="14"/><path d="M-31 -40Q-32 -72 0 -72Q32 -72 31 -40Q22 -56 0 -54Q-22 -56 -31 -40Z"/>',
  cacheado: '<g>' + [[-26, -52], [-14, -66], [0, -70], [14, -66], [26, -52], [-30, -36], [30, -36]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="13"/>`).join('') + '</g>',
  grisalho: '<path d="M-31 -40Q-32 -70 0 -70Q32 -70 31 -40Q22 -54 0 -52Q-22 -54 -31 -40Z"/>'
};
const human = (x, y, s, shirt, sk = '#E7B98F', hair = '#4A3428', kid = false, o = {}) => {
  const { cabelo = 'curto', expr = 'sorri', aceno = false, oculos = false } = o;
  const h = kid ? 90 : 150, ombro = kid ? 18 : 26;
  const boca = expr === 'ri' ? `<path d="M-10 -22Q0 -8 10 -22Z" fill="#7A3B3B"/>` : expr === 'calmo' ? `<path d="M-6 -19H6" stroke="#2A2A2A" stroke-width="3" stroke-linecap="round"/>` : `<path d="M-9 -21Q0 -13 9 -21" fill="none" stroke="#2A2A2A" stroke-width="3" stroke-linecap="round"/>`;
  return `<g transform="translate(${x} ${y}) scale(${s})">
  <ellipse cx="0" cy="${h + 2}" rx="42" ry="8" fill="#3A2414" opacity=".2"/>
  ${kid ? '' : `<path d="M-18 ${h - 50}V${h}M18 ${h - 50}V${h}" stroke="#3E4A52" stroke-width="18" stroke-linecap="round"/>`}
  <path d="M-34 ${kid ? h : h - 44}V${ombro}Q-34 -6 0 -6Q34 -6 34 ${ombro}V${kid ? h : h - 44}Z" fill="${shirt}"/>
  <path d="M-12 -6L0 8L12 -6" fill="none" stroke="#fff" stroke-width="3" opacity=".6"/>
  <path d="M-32 ${ombro}Q-46 ${ombro + 30} -40 ${ombro + 58}" fill="none" stroke="${shirt}" stroke-width="15" stroke-linecap="round"/>
  ${aceno ? `<path d="M32 ${ombro}Q50 ${ombro - 20} 52 -40" fill="none" stroke="${shirt}" stroke-width="15" stroke-linecap="round"/><circle cx="53" cy="-46" r="9" fill="${sk}"/>` : `<path d="M32 ${ombro}Q46 ${ombro + 30} 40 ${ombro + 58}" fill="none" stroke="${shirt}" stroke-width="15" stroke-linecap="round"/><circle cx="40" cy="${ombro + 64}" r="8" fill="${sk}"/>`}
  <circle cx="-40" cy="${ombro + 64}" r="8" fill="${sk}"/>
  <rect x="-8" y="-14" width="16" height="12" fill="${sk}"/>
  <g fill="${hair}">${cabelo === 'longo' ? HAIRS.longo : ''}</g>
  <circle cx="0" cy="-36" r="30" fill="${sk}"/>
  <g fill="${hair}">${cabelo === 'longo' ? '<path d="M-31 -40Q-30 -72 0 -72Q30 -72 31 -40Q18 -60 -4 -56Q-20 -54 -31 -40Z"/>' : HAIRS[cabelo] || HAIRS.curto}</g>
  <ellipse cx="-17" cy="-24" rx="6" ry="3.5" fill="#E58C7E" opacity=".45"/><ellipse cx="17" cy="-24" rx="6" ry="3.5" fill="#E58C7E" opacity=".45"/>
  ${expr === 'ri' ? `<path d="M-15 -34Q-10 -40 -5 -34M5 -34Q10 -40 15 -34" fill="none" stroke="#2A2A2A" stroke-width="3" stroke-linecap="round"/>` : `<circle cx="-10" cy="-34" r="3.6" fill="#2A2A2A"/><circle cx="10" cy="-34" r="3.6" fill="#2A2A2A"/><circle cx="-9" cy="-35.4" r="1.2" fill="#fff"/><circle cx="11" cy="-35.4" r="1.2" fill="#fff"/>`}
  ${oculos ? `<g fill="none" stroke="#5B4130" stroke-width="2.5"><circle cx="-10" cy="-34" r="8"/><circle cx="10" cy="-34" r="8"/><path d="M-2 -34H2"/></g>` : ''}
  <path d="M-16 -44Q-10 -47 -5 -44M5 -44Q10 -47 16 -44" fill="none" stroke="${hair}" stroke-width="2.5" stroke-linecap="round"/>
  ${boca}</g>`;
};
const sofa = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-120" y="-90" width="240" height="70" rx="22" fill="#6E9C86"/><path d="M-150 -40Q-150 -64 -126 -64Q-104 -64 -104 -40V-10H104V-40Q104 -64 126 -64Q150 -64 150 -40V20H-150Z" fill="#5E8C76"/><rect x="-100" y="-34" width="200" height="30" rx="12" fill="#7FAF98"/><path d="M-130 20V34M130 20V34" stroke="#4A3428" stroke-width="8" stroke-linecap="round"/></g>`;
const table = (x, y, food = true) => `<g transform="translate(${x} ${y})"><ellipse cx="0" cy="0" rx="260" ry="46" fill="#F8F1E3"/><ellipse cx="0" cy="-4" rx="260" ry="46" fill="none" stroke="#D9C6A2" stroke-width="3"/><path d="M-250 4Q-250 70 -240 90M250 4Q250 70 240 90" stroke="#E9DCC2" stroke-width="20"/>
  ${food ? `<g transform="translate(-30 -40) scale(1.1)">${ICONS.ceia}</g><circle cx="-160" cy="-6" r="28" fill="#fff" stroke="#C9D3D9" stroke-width="3"/><circle cx="-160" cy="-6" r="16" fill="#F2D49B"/><circle cx="160" cy="-6" r="28" fill="#fff" stroke="#C9D3D9" stroke-width="3"/><path d="M146 -10Q160 -22 174 -10" stroke="#7FBF9A" stroke-width="8" stroke-linecap="round"/><ellipse cx="110" cy="-24" rx="30" ry="14" fill="#C24B45"/><ellipse cx="-100" cy="-24" rx="26" ry="12" fill="#E9C46A"/>` : ''}</g>`;
const door = (x, y, open) => `<g transform="translate(${x} ${y})"><rect x="-70" y="-250" width="140" height="250" fill="#5B4130"/>${open ? `<rect x="-62" y="-242" width="124" height="242" fill="#FBEFD5"/><path d="M-62 -242L-100 -230V-4L-62 0Z" fill="#9B6A45"/>` : `<rect x="-62" y="-242" width="124" height="242" fill="#9B6A45"/><rect x="-46" y="-226" width="92" height="90" rx="6" fill="#8A5C3E"/><rect x="-46" y="-120" width="92" height="100" rx="6" fill="#8A5C3E"/><circle cx="44" cy="-120" r="7" fill="#E9C46A"/><circle cx="0" cy="-190" r="30" fill="none" stroke="#3E7D5F" stroke-width="12"/><circle cx="0" cy="-160" r="6" fill="#C24B45"/>`}</g>`;
const bear = (x, y, s) => ic('brinquedo', x, y, s);
const box = (x, y) => `<g transform="translate(${x} ${y})"><path d="M-90 -40H90V40H-90Z" fill="#C9966E"/><path d="M-90 -40L-110 -70H70L90 -40Z" fill="#E0B88E"/>${['bola_vermelha', 'estrela', 'bola_azul', 'laco', 'sino'].map((n, i) => ic(n, -80 + i * 32, -78 + (i % 2) * 8, 36)).join('')}<path d="M-90 -40H90" stroke="#9B6A45" stroke-width="4"/></g>`;
const lights = () => `<g>${Array.from({ length: 14 }, (_, i) => `<circle cx="${40 + i * 56}" cy="${110 + (i % 3) * 16}" r="10" fill="${['#E9C46A', '#C24B45', '#8FD0F2', '#7FBF9A'][i % 4]}" opacity=".9"/><circle cx="${40 + i * 56}" cy="${110 + (i % 3) * 16}" r="24" fill="${['#E9C46A', '#C24B45', '#8FD0F2', '#7FBF9A'][i % 4]}" opacity=".22"/>`).join('')}</g>`;
const notes = (x, y) => `<g fill="#5B4130" opacity=".55">${ic('musica', x, y, 44)}${ic('musica', x + 60, y - 30, 34)}</g>`;
const phone = (x, y) => `<g transform="translate(${x} ${y})"><rect x="-26" y="-48" width="52" height="96" rx="10" fill="#2E3B45"/><rect x="-21" y="-38" width="42" height="72" rx="4" fill="#BFE0F0"/><path d="M40 -30q10 10 0 20M52 -40q18 20 0 40" stroke="#5E9C84" stroke-width="5" fill="none" stroke-linecap="round"/></g>`;
const bubble = (x, y, name) => `<g transform="translate(${x} ${y})"><path d="M-48 -48H48Q60 -48 60 -36V28Q60 40 48 40H-4L-24 60V40H-48Q-60 40 -60 28V-36Q-60 -48 -48 -48Z" fill="#fff" stroke="#24413A" stroke-width="3"/>${ic(name, -38, -42, 76)}</g>`;


// ---------- novos ambientes ----------
function cozinha(p) {
  return `<defs><linearGradient id="${p}cw" x2="0" y2="1"><stop offset="0" stop-color="#F6EBD6"/><stop offset="1" stop-color="#EAD6B4"/></linearGradient>
    <radialGradient id="${p}glow" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#FFE7A8" stop-opacity=".75"/><stop offset="1" stop-color="#FFE7A8" stop-opacity="0"/></radialGradient>
    <radialGradient id="${p}vig" cx="50%" cy="45%" r="75%"><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#3A2414" stop-opacity=".28"/></radialGradient>
    <pattern id="${p}az" width="40" height="40" patternUnits="userSpaceOnUse"><rect width="40" height="40" fill="#F3F6F1"/><path d="M0 0H40V40" fill="none" stroke="#D5DDD2" stroke-width="2"/><circle cx="20" cy="20" r="5" fill="none" stroke="#9FC2B0" stroke-width="2"/></pattern></defs>
  <rect width="${W}" height="${H}" fill="url(#${p}cw)"/>
  <rect x="0" y="120" width="${W}" height="150" fill="url(#${p}az)"/>
  <g fill="#7FAF98" stroke="#5E8C76" stroke-width="3">${[30, 200, 560, 640].map(x => `<rect x="${x}" y="20" width="${x > 500 ? 150 : 160}" height="96" rx="6"/>`).join('')}</g>
  <g fill="#E9C46A">${[100, 270, 630, 710].map(x => `<circle cx="${x}" cy="70" r="5"/>`).join('')}</g>
  <rect x="380" y="30" width="150" height="110" rx="8" fill="#1F3550" stroke="#F8EBD3" stroke-width="10"/><circle cx="490" cy="62" r="14" fill="#F7E7B4"/>
  <circle cx="400" cy="40" r="160" fill="url(#${p}glow)"/>
  <path d="M400 0V36" stroke="#5B4130" stroke-width="4"/><path d="M370 36H430L416 60H384Z" fill="#C24B45"/>
  <rect x="0" y="270" width="${W}" height="30" fill="#C9966E"/><rect x="0" y="300" width="${W}" height="200" fill="#B07E58"/>
  <g stroke="#8A5C3E" stroke-width="3" opacity=".5">${[160, 320, 480, 640].map(x => `<path d="M${x} 300V500"/>`).join('')}</g>
  <g transform="translate(90 250)"><rect x="0" y="0" width="40" height="24" rx="4" fill="#C24B45"/><rect x="50" y="-10" width="26" height="34" rx="4" fill="#E9C46A"/><path d="M90 24Q100 -8 110 24Z" fill="#3E7D5F"/></g>`;
}
function quintal(p) {
  return `<defs><linearGradient id="${p}sky" x2="0" y2="1"><stop offset="0" stop-color="#17304B"/><stop offset="1" stop-color="#46668A"/></linearGradient>
    <radialGradient id="${p}glow" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#FFE7A8" stop-opacity=".9"/><stop offset="1" stop-color="#FFE7A8" stop-opacity="0"/></radialGradient>
    <radialGradient id="${p}vig" cx="50%" cy="45%" r="75%"><stop offset=".6" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".3"/></radialGradient></defs>
  <rect width="${W}" height="${H}" fill="url(#${p}sky)"/>
  <g fill="#fff">${[[60, 40], [180, 90], [300, 30], [420, 70], [700, 50], [620, 120], [90, 150]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2"/>`).join('')}</g>
  <circle cx="540" cy="70" r="30" fill="#F7E7B4"/>
  <path d="M480 360V150L640 70L800 150V360Z" fill="#E9CFA0"/><path d="M460 156L640 60L820 156" fill="none" stroke="#9B4A3E" stroke-width="18" stroke-linejoin="round"/>
  <rect x="520" y="200" width="70" height="60" rx="4" fill="#FFE7A8"/><rect x="680" y="200" width="70" height="60" rx="4" fill="#FFE7A8"/><circle cx="555" cy="230" r="80" fill="url(#${p}glow)" opacity=".5"/>
  <rect x="610" y="250" width="56" height="110" fill="#7A4E31"/>
  <path d="M0 150Q120 180 240 150T480 160" fill="none" stroke="#3a3a3a" stroke-width="2"/>
  <g>${[30, 90, 150, 210, 270, 330, 390, 450].map((x, i) => { const y = 150 + Math.sin(i) * 8 + 10; const c = ['#E9C46A', '#C24B45', '#8FD0F2', '#7FBF9A'][i % 4]; return `<circle cx="${x}" cy="${y}" r="8" fill="${c}"/><circle cx="${x}" cy="${y}" r="22" fill="${c}" opacity=".25"/>`; }).join('')}</g>
  <rect y="360" width="${W}" height="140" fill="#2F5440"/><path d="M0 360H${W}" stroke="#244232" stroke-width="6"/>
  <g transform="translate(80 270)"><path d="M0 -60L-40 20H40Z" fill="#2F6B50"/><circle cx="-10" cy="-10" r="5" fill="#E9C46A"/><circle cx="12" cy="6" r="5" fill="#C24B45"/></g>`;
}
function rua(p) {
  return `<defs><linearGradient id="${p}sky" x2="0" y2="1"><stop offset="0" stop-color="#1B2F48"/><stop offset="1" stop-color="#52708F"/></linearGradient>
    <radialGradient id="${p}glow" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#FFE7A8" stop-opacity=".9"/><stop offset="1" stop-color="#FFE7A8" stop-opacity="0"/></radialGradient>
    <radialGradient id="${p}vig" cx="50%" cy="45%" r="75%"><stop offset=".6" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".3"/></radialGradient></defs>
  <rect width="${W}" height="${H}" fill="url(#${p}sky)"/><circle cx="120" cy="80" r="28" fill="#F7E7B4"/>
  <g>${[[300, 180, 140, '#D9B98E'], [450, 150, 170, '#C9D7E3'], [640, 190, 160, '#E9C9A2']].map(([x, y, w, c]) => `<rect x="${x}" y="${y}" width="${w}" height="${330 - y}" fill="${c}"/><path d="M${x - 10} ${y}L${x + w / 2} ${y - 50}L${x + w + 10} ${y}Z" fill="#9B4A3E"/><rect x="${x + 20}" y="${y + 30}" width="34" height="34" fill="#FFE7A8"/><rect x="${x + w - 54}" y="${y + 30}" width="34" height="34" fill="#FFE7A8"/>`).join('')}</g>
  <rect y="330" width="${W}" height="40" fill="#BDB6A6"/><rect y="370" width="${W}" height="130" fill="#4A4F55"/>
  <g stroke="#F4DE9C" stroke-width="6" stroke-dasharray="40 30"><path d="M0 440H${W}"/></g>
  <path d="M40 330V170" stroke="#2E3B45" stroke-width="8"/><circle cx="40" cy="166" r="12" fill="#FFE7A8"/><circle cx="40" cy="166" r="60" fill="url(#${p}glow)" opacity=".6"/>`;
}
const carro = (x, y, s, cor = '#6FA6C6') => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-130 0V-40Q-130 -56 -112 -58L-80 -100Q-72 -110 -58 -110H50Q64 -110 72 -100L104 -58Q130 -56 130 -36V0Z" fill="${cor}"/>
  <path d="M-70 -60L-50 -96H-4V-60ZM8 -60V-96H52L80 -60Z" fill="#DCE8EE"/><circle cx="-76" cy="2" r="26" fill="#2E3B45"/><circle cx="-76" cy="2" r="11" fill="#9AA5AE"/><circle cx="78" cy="2" r="26" fill="#2E3B45"/><circle cx="78" cy="2" r="11" fill="#9AA5AE"/>
  <circle cx="122" cy="-30" r="8" fill="#FFE7A8"/><path d="M130 -30L230 -60V0Z" fill="#FFE7A8" opacity=".25"/></g>`;

const FAMILY = [['#6FA6C6', '#B9805A', '#2A1E18'], ['#D68C7E', '#E7B98F', '#6B4A30'], ['#E9C46A', '#8D5A3B', '#1E1A17'], ['#9FB7C9', '#F0C9A4', '#B8862F']];

export const STORY_SCENES = {
  'carro-chega': p => rua(p) + carro(470, 420, 1, '#C24B45') + human(250, 280, .9, FAMILY[3][0], FAMILY[3][1], '#C9C9C9', false, { cabelo: 'grisalho', oculos: true, aceno: true, expr: 'ri' }) + pd(40, 260, 150, { expr: 'happy' }),
  'sala-arvore-vazia': p => room(p) + tree(480, 300, 1, 'empty') + pd(170, 250, 150, { expr: 'curious' }),
  'caixa-enfeites': p => room(p) + tree(560, 300, .9, 'empty') + box(300, 420) + pd(120, 230, 150, { expr: 'open' }),
  'sala-arvore-meia': p => room(p) + tree(470, 300, 1, 'half') + human(650, 260, 1, ...FAMILY[0], false, { cabelo: 'coque', expr: 'ri' }) + human(320, 320, .9, FAMILY[2][0], FAMILY[2][1], FAMILY[2][2], true, { cabelo: 'cacheado' }) + pd(120, 260, 130, { expr: 'happy' }),
  'sofa-pandora': p => room(p, { garland: false }) + sofa(420, 400, 1.2) + pd(330, 200, 170, { expr: 'sleepy' }) + tree(110, 290, .55, 'full'),
  'sala-arvore-cheia': p => room(p) + tree(420, 300, 1.05, 'full') + gift(560, 420, .9) + gift(300, 430, .7, '#4FA6DB', '#fff') + pd(600, 250, 140, { expr: 'happy' }),
  'porta-fechada': p => room(p, { lamp: false }) + door(560, 380, false) + pd(170, 240, 160, { expr: 'curious' }) + `<g font-family="inherit" font-weight="800" font-size="34" fill="#B54848"><text x="610" y="120">ding</text><text x="650" y="160">dong</text></g>`,
  'porta-aberta': p => room(p, { lamp: false }) + door(560, 380, true) + human(540, 280, .95, ...FAMILY[1], false, { cabelo: 'longo', aceno: true, expr: 'ri' }) + human(610, 330, .8, FAMILY[3][0], FAMILY[3][1], FAMILY[3][2], true, { cabelo: 'curto' }) + pd(150, 250, 150, { expr: 'calm' }),
  'sala-visitas': p => room(p) + human(520, 270, 1, ...FAMILY[1], false, { cabelo: 'longo', aceno: true }) + human(640, 270, 1, ...FAMILY[0], false, { oculos: true, expr: 'ri' }) + bubble(360, 150, 'ola') + pd(150, 240, 160, { expr: 'happy' }),
  'brincar-primo': p => quintal(p) + human(520, 330, .95, FAMILY[3][0], FAMILY[3][1], FAMILY[3][2], true, { expr: 'ri' }) + bear(330, 330, 90) + pd(130, 250, 160, { expr: 'happy' }),
  'mesa-posta': p => cozinha(p) + table(400, 400) + `<g opacity=".9">${tree(700, 300, .5, 'full')}</g>`,
  'mesa-pandora': p => cozinha(p) + pd(310, 150, 180, { expr: 'curious', pose: 'peek' }) + table(400, 410) + human(130, 300, 1, ...FAMILY[0], false, { oculos: true }) + human(680, 300, 1, ...FAMILY[1], false, { cabelo: 'coque', expr: 'ri' }),
  'mesa-barulho': p => cozinha(p) + human(140, 300, 1, ...FAMILY[0], false, { expr: 'ri' }) + human(660, 300, 1, ...FAMILY[2], false, { cabelo: 'cacheado', expr: 'ri' }) + pd(320, 150, 170, { expr: 'calm', pose: 'peek' }) + table(400, 420, true) + bubble(560, 120, 'alto') + notes(180, 70),
  'presentes-arvore': p => room(p) + tree(470, 300, 1, 'full') + gift(400, 430, .9) + gift(520, 440, .8, '#4FA6DB', '#fff') + gift(600, 430, .7, '#3E7D5F', '#F4DE9C') + pd(130, 250, 150, { expr: 'curious' }),
  'pandora-espera': p => room(p) + ic('esperar', 520, 120, 200) + gift(560, 430, .9) + pd(160, 240, 160, { expr: 'calm' }),
  'presente-aberto': p => room(p) + tree(620, 300, .8, 'full') + `<g transform="translate(330 330)"><rect x="-90" y="0" width="180" height="90" rx="8" fill="#C24B45"/><path d="M-90 0L-130 -40H50L90 0Z" fill="#D9776E"/><path d="M-60 -10Q0 -80 60 -10" fill="none" stroke="#B54848" stroke-width="22" stroke-linecap="round"/><path d="M-60 -10Q0 -80 60 -10" fill="none" stroke="#315D49" stroke-width="10" stroke-dasharray="14 14"/></g>` + pd(90, 250, 150, { expr: 'open' }),
  'pandora-cachecol': p => room(p) + pd(280, 110, 230, { expr: 'happy' }) + `<g opacity=".9">${ic('estrela', 160, 80, 50)}${ic('estrela', 560, 120, 40)}${ic('coracao', 600, 220, 40)}</g>`,
  'janela-espera': p => quintal(p) + pd(250, 230, 160, { expr: 'calm' }) + ic('esperar', 60, 60, 110),
  'telefone': p => cozinha(p) + human(560, 270, 1, ...FAMILY[0], false, { expr: 'calmo' }) + phone(620, 230) + pd(160, 240, 160, { expr: 'curious' }) + bubble(390, 140, 'mudou'),
  'pandora-pensa': p => room(p) + pd(300, 150, 190, { expr: 'curious' }) + bubble(570, 130, 'depois'),
  'festa-luzes': p => room(p, { lamp: false }) + lights() + human(220, 280, 1, ...FAMILY[1], false, { cabelo: 'longo', expr: 'ri' }) + human(360, 280, 1, ...FAMILY[0], false, { aceno: true, expr: 'ri' }) + human(500, 280, 1, ...FAMILY[2], false, { cabelo: 'cacheado', expr: 'ri' }) + human(640, 280, 1, FAMILY[3][0], FAMILY[3][1], '#C9C9C9', false, { cabelo: 'grisalho', oculos: true }) + notes(80, 180) + notes(680, 170),
  'pandora-orelhas': p => room(p, { lamp: false }) + lights() + pd(270, 140, 230, { expr: 'sleepy', pose: 'bust' }) + notes(120, 200) + notes(600, 220),
  'cantinho': p => quietBg(p, 'lua') + pd(300, 190, 170, { expr: 'calm' }) + bubble(600, 150, 'pausa'),
  'pandora-volta': p => quintal(p) + human(400, 290, .85, ...FAMILY[0], false, { aceno: true, expr: 'ri' }) + pd(150, 230, 170, { expr: 'happy' })
};

export function storyScene(id, label = '') {
  const p = `sc${++sid}_`;
  const body = (STORY_SCENES[id] || STORY_SCENES['sala-arvore-cheia'])(p);
  const aria = label ? `role="img" aria-label="${label}"` : 'aria-hidden="true"';
  return `<svg class="scene" viewBox="0 0 ${W} ${H}" ${aria} preserveAspectRatio="xMidYMid slice">${body}${vignette(p)}</svg>`;
}

// ---------- Cantinho tranquilo ----------
function quietBg(p, kind) {
  if (kind === 'jardim') return `<defs><linearGradient id="${p}sky" x2="0" y2="1"><stop offset="0" stop-color="#BFE3F2"/><stop offset="1" stop-color="#F4EBD3"/></linearGradient><radialGradient id="${p}vig" cx="50%" cy="45%" r="75%"><stop offset=".6" stop-opacity="0"/><stop offset="1" stop-color="#2F4A3A" stop-opacity=".2"/></radialGradient></defs>
    <rect width="${W}" height="${H}" fill="url(#${p}sky)"/><circle cx="640" cy="100" r="50" fill="#FFF1B8"/><ellipse cx="200" cy="110" rx="80" ry="20" fill="#fff" opacity=".8"/>
    <path d="M0 330Q200 280 400 320Q600 280 800 320V500H0Z" fill="#8FBE9F"/><path d="M0 380Q200 350 400 390Q600 350 800 380V500H0Z" fill="#6FA488"/>
    ${[90, 170, 620, 720].map((x, i) => `<g transform="translate(${x} ${360 + (i % 2) * 20}) scale(.5)">${ICONS.folha}</g>`).join('')}`;
  if (kind === 'casinha') return `<defs><radialGradient id="${p}in" cx="50%" cy="40%" r="70%"><stop offset="0" stop-color="#F8E4C0"/><stop offset="1" stop-color="#D9B386"/></radialGradient><radialGradient id="${p}vig" cx="50%" cy="45%" r="75%"><stop offset=".6" stop-opacity="0"/><stop offset="1" stop-color="#3A2414" stop-opacity=".3"/></radialGradient></defs>
    <rect width="${W}" height="${H}" fill="url(#${p}in)"/><path d="M80 500V200L400 40L720 200V500" fill="#EAD2AE" stroke="#B98257" stroke-width="14" stroke-linejoin="round"/>
    <ellipse cx="400" cy="440" rx="250" ry="50" fill="#C9675C" opacity=".85"/><circle cx="400" cy="160" r="40" fill="#FFF8E6"/><path d="M400 120V200M360 160H440" stroke="#B98257" stroke-width="8"/>
    <rect x="170" y="300" width="120" height="70" rx="30" fill="#A8CBB8"/><rect x="520" y="300" width="110" height="70" rx="30" fill="#F2D49B"/>`;
  return `<defs><linearGradient id="${p}sky" x2="0" y2="1"><stop offset="0" stop-color="#18304A"/><stop offset="1" stop-color="#3D5A7A"/></linearGradient><radialGradient id="${p}vig" cx="50%" cy="45%" r="75%"><stop offset=".6" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".3"/></radialGradient></defs>
    <rect width="${W}" height="${H}" fill="url(#${p}sky)"/><circle cx="620" cy="110" r="48" fill="#F7E7B4"/><circle cx="600" cy="100" r="8" fill="#EAD7A0"/>
    <g fill="#fff">${[[80, 60], [160, 140], [260, 70], [380, 120], [460, 50], [720, 220], [520, 180], [90, 220], [300, 200]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.2"/>`).join('')}</g>
    <path d="M0 360Q200 300 400 350Q600 310 800 350V500H0Z" fill="#2D4A3E"/><path d="M0 410Q200 380 400 420Q600 390 800 410V500H0Z" fill="#233C32"/>`;
}
export function quietScene(kind, expr = 'sleepy') {
  const p = `q${++sid}_`;
  return `<svg class="scene" viewBox="0 0 ${W} ${H}" aria-hidden="true" preserveAspectRatio="xMidYMid slice">${quietBg(p, kind)}${pd(300, 200, 200, { expr })}<rect width="${W}" height="${H}" fill="url(#${p}vig)"/></svg>`;
}

// Brilho de 4 pontas (cintila devagar; sem som, sem piscar rápido).
const spark = (x, y, r, d = 0, fill = '#FFF4C8') => `<path class="tm-tw" style="animation-delay:${d}s" transform="translate(${x} ${y})" d="M0 ${-r}Q${r * .18} ${-r * .18} ${r} 0Q${r * .18} ${r * .18} 0 ${r}Q${-r * .18} ${r * .18} ${-r} 0Q${-r * .18} ${-r * .18} 0 ${-r}Z" fill="${fill}"/>`;
// Raios suaves para o fim (gira bem devagar).
const rays = (x, y, r, color = '#FFE7A8') => `<g transform="translate(${x} ${y})"><g class="tm-raios">${Array.from({ length: 12 }, (_, i) => `<path d="M0 0L${(r * Math.cos((i * 30 - 4) * Math.PI / 180)).toFixed(1)} ${(r * Math.sin((i * 30 - 4) * Math.PI / 180)).toFixed(1)}L${(r * Math.cos((i * 30 + 4) * Math.PI / 180)).toFixed(1)} ${(r * Math.sin((i * 30 + 4) * Math.PI / 180)).toFixed(1)}Z" fill="${color}" opacity=".35"/>`).join('')}</g></g>`;
// Animações ambiente: só movimento lento e contínuo. Desligam com "reduzir movimento" do sistema ou do app.
const TM_CSS = `<style>
.tm-tw{animation:tmtw 2.8s ease-in-out infinite;transform-box:fill-box;transform-origin:center}
@keyframes tmtw{0%,100%{opacity:.25}50%{opacity:1}}
.tm-resp{animation:tmresp 3.4s ease-in-out infinite}
@keyframes tmresp{0%,100%{transform:translateY(0)}50%{transform:translateY(-5px)}}
.tm-neve circle{animation:tmneve linear infinite}
@keyframes tmneve{from{transform:translateY(-40px)}to{transform:translateY(540px)}}
.tm-raios{animation:tmgira 40s linear infinite}
@keyframes tmgira{to{transform:rotate(360deg)}}
.tm-at{opacity:0;transition:opacity .9s ease}
.tm-at.on{opacity:1}
.tm-luz{transition:fill .9s ease}
@media (prefers-reduced-motion: reduce){.tm-tw,.tm-resp,.tm-neve circle,.tm-raios{animation:none!important}.tm-at{transition:none}}
</style>`;
const neve = n => `<g class="tm-neve" fill="#fff" opacity=".8">${Array.from({ length: n }, (_, i) => `<circle cx="${(i * 67 + 23) % 800}" cy="0" r="${1.6 + (i % 3)}" style="animation-duration:${9 + (i % 5) * 2.2}s;animation-delay:-${(i * 1.7) % 11}s"/>`).join('')}</g>`;

// ---------- Timer: 3 cenários com progresso contínuo f ∈ [0,1] ----------
// Estrutura estável: os elementos têm ids fixos e update() só muda atributos (sem recriar DOM a cada segundo).
// A cada quarto do tempo acontece uma pequena surpresa visual (data-at), e no fim a cena "chega" com brilho.
export function timerScene(kind) {
  const p = `t${++sid}_`;
  let body = '';
  if (kind === 'gift') {
    body = room(p, { garland: true }) + `
    <g class="tm-at" data-at=".999">${rays(400, 250, 330)}</g>
    <clipPath id="${p}box"><rect x="0" y="0" width="800" height="318"/></clipPath>
    <g clip-path="url(#${p}box)"><g id="tm-pd" transform="translate(0 0)"><g class="tm-resp">${pd(290, 60, 220, { expr: 'happy', pose: 'peek' })}</g></g></g>
    <g transform="translate(400 420)"><rect x="-150" y="-120" width="300" height="160" rx="12" fill="#C24B45"/><rect x="-150" y="-120" width="300" height="160" rx="12" fill="url(#${p}glow)" opacity=".25"/><rect x="-18" y="-120" width="36" height="160" fill="#F4DE9C"/></g>
    <g class="tm-at" data-at=".25">${spark(250, 270, 14, 0)}${spark(560, 250, 10, 1.1)}</g>
    <g class="tm-at" data-at=".5">${spark(300, 200, 12, .6)}${spark(520, 180, 16, 1.8)}${spark(420, 150, 9, 2.3)}</g>
    <g class="tm-at" data-at=".75">${spark(210, 150, 11, .3)}${spark(600, 140, 13, 1.4)}${spark(360, 110, 10, 2)}${spark(470, 90, 12, .9)}</g>
    <g id="tm-lid"><g transform="translate(400 300)"><rect x="-166" y="-6" width="332" height="40" rx="10" fill="#D9776E"/><rect x="-18" y="-6" width="36" height="40" fill="#F4DE9C"/><path d="M0 -6C-70 -6 -66 -64 -32 -50Q-4 -36 0 -6M0 -6C70 -6 66 -64 32 -50Q4 -36 0 -6" fill="#F4DE9C" stroke="#C8A35D" stroke-width="4"/></g></g>
    <g class="tm-at" data-at=".999">${spark(170, 90, 18, 0)}${spark(640, 80, 20, .8)}${spark(120, 250, 12, 1.6)}${spark(690, 230, 14, 2.2)}${spark(400, 40, 16, 1.2)}</g>`;
  } else if (kind === 'tree') {
    // a estrela do topo é a última a aparecer: é a "chegada"
    const spots = [[-40, -82, 'bola_vermelha', 34], [36, -72, 'bola_azul', 34], [-62, -12, 'sino', 34], [10, -32, 'bola_dourada', 34], [56, 8, 'laco', 34], [-30, 40, 'bola_azul', 34], [30, 50, 'bola_vermelha', 34], [-74, 62, 'estrela', 34], [72, 64, 'coracao', 34], [0, 70, 'floco', 30], [-10, -112, 'coracao', 28], [0, -150, 'estrela', 56]];
    const luzes = [[-20, -120], [18, -104], [-38, -60], [44, -40], [-50, 10], [0, 0], [48, 30], [-60, 80], [20, 86], [64, 92], [-14, 40], [-80, 30]];
    const cores = ['#FFD86B', '#FF9C8A', '#9FD3FF', '#C7F0B0'];
    body = room(p) + `<g transform="translate(470 300) scale(1.1)">
      <g class="tm-at" data-at=".999">${rays(0, -150, 210)}</g>
      ${tree(0, 0, 1, 'empty')}
      <g class="tm-at" data-at=".5">${luzes.map(([a, b], i) => `<circle class="tm-tw" style="animation-delay:${(i * .37).toFixed(2)}s" cx="${a}" cy="${b}" r="5" fill="${cores[i % 4]}"/>`).join('')}</g>
      ${spots.map(([a, b, n, s], i) => `<g class="tm-orn" data-i="${i}" opacity="0">${ic(n, a - s / 2, b - s / 2, s)}</g>`).join('')}
      <g class="tm-at" data-at=".999">${spark(-120, -140, 14, 0)}${spark(120, -170, 16, .9)}${spark(-140, 20, 10, 1.7)}${spark(140, 40, 12, 2.4)}</g></g>
      <g class="tm-resp">${pd(110, 250, 150, { expr: 'happy' })}</g>`;
  } else {
    const ceu = [[60, 60], [150, 120], [260, 50], [380, 100], [470, 40], [560, 150], [90, 200], [320, 170], [210, 30], [520, 90], [420, 190], [30, 130], [600, 40], [180, 180], [340, 30], [480, 140]];
    body = `<defs><linearGradient id="${p}sky" x2="0" y2="1"><stop offset="0" stop-color="#1F3550"/><stop offset="1" stop-color="#5D7FA0"/></linearGradient><radialGradient id="${p}vig" cx="50%" cy="45%" r="75%"><stop offset=".6" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".3"/></radialGradient><radialGradient id="${p}glow" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#FFE7A8" stop-opacity=".9"/><stop offset="1" stop-color="#FFE7A8" stop-opacity="0"/></radialGradient></defs>
      <rect width="${W}" height="${H}" fill="url(#${p}sky)"/>
      <g fill="#fff">${ceu.map(([x, y], i) => `<g class="tm-at" data-at="${(i / ceu.length).toFixed(3)}"><circle class="tm-tw" style="animation-delay:${(i * .41 % 2.8).toFixed(2)}s" cx="${x}" cy="${y}" r="${i % 4 ? 2.2 : 3.2}"/></g>`).join('')}</g>
      <g class="tm-at" data-at=".999">${rays(690, 110, 260)}</g>
      <circle id="tm-star-glow" cx="690" cy="110" r="90" fill="url(#${p}glow)" opacity=".4"/>${ic('estrela', 650, 70, 80)}
      ${neve(22)}
      <path d="M0 380Q200 330 420 370Q600 320 800 300V500H0Z" fill="#2D4A3E"/><path d="M0 420Q240 390 460 420Q640 400 800 380V500H0Z" fill="#233C32"/>
      <path id="tm-path" d="M60 430Q300 400 460 400Q600 390 700 330" fill="none" stroke="#F4DE9C" stroke-width="5" stroke-dasharray="4 14" stroke-linecap="round" opacity=".7"/>
      ${[160, 300, 440, 580].map((x, i) => `<g transform="translate(${x} ${[385, 372, 360, 335][i]})"><circle class="tm-at" data-at="${((i + 1) / 5).toFixed(2)}" cx="0" cy="-20" r="22" fill="url(#${p}glow)"/><path d="M0 -40L-22 0H22Z" fill="#3E7D5F"/><circle class="tm-luz" data-luz="${((i + 1) / 5).toFixed(2)}" cx="0" cy="-20" r="4.5" fill="#6B7F72"/></g>`).join('')}
      <g id="tm-walker" transform="translate(60 430)"><g transform="translate(-55 -140)"><g class="tm-resp">${pd(0, 0, 110, { expr: 'happy' })}</g></g></g>
      <g class="tm-at" data-at=".999">${spark(610, 60, 16, 0)}${spark(760, 70, 14, .8)}${spark(740, 190, 12, 1.6)}${spark(620, 180, 10, 2.2)}</g>`;
  }
  return `<svg class="scene timer-scene" viewBox="0 0 ${W} ${H}" aria-hidden="true" preserveAspectRatio="xMidYMid meet" data-kind="${kind}">${TM_CSS}${body}<rect width="${W}" height="${H}" fill="url(#${p}vig)" pointer-events="none"/></svg>`;
}

// Atualiza a cena para a fração f (0 = início, 1 = fim). Determinístico: mesma f → mesma imagem.
export function updateTimerScene(svg, f) {
  if (!svg) return;
  f = Math.max(0, Math.min(1, f));
  const kind = svg.dataset.kind;
  svg.querySelectorAll('[data-at]').forEach(el => el.classList.toggle('on', f >= +el.dataset.at));
  svg.querySelectorAll('[data-luz]').forEach(el => el.setAttribute('fill', f >= +el.dataset.luz ? '#FFD86B' : '#6B7F72'));
  if (kind === 'gift') {
    const lid = svg.querySelector('#tm-lid'), dog = svg.querySelector('#tm-pd');
    const lf = Math.min(1, f / .8);
    lid.setAttribute('transform', `translate(${lf * 150} ${-lf * 120}) rotate(${lf * 28} 400 300)`);
    dog.setAttribute('transform', `translate(0 ${(1 - Math.min(1, f / .95)) * 280})`);
  } else if (kind === 'tree') {
    const orns = svg.querySelectorAll('.tm-orn'), n = orns.length;
    orns.forEach((o, i) => { const t = Math.max(0, Math.min(1, f * n - (n - 1 - i) * 0 - i)); o.setAttribute('opacity', t.toFixed(2)); });
  } else {
    const path = svg.querySelector('#tm-path'), w = svg.querySelector('#tm-walker');
    const L = path.getTotalLength(), pt = path.getPointAtLength(L * f);
    w.setAttribute('transform', `translate(${pt.x.toFixed(1)} ${pt.y.toFixed(1)}) scale(${(1 - f * .35).toFixed(3)})`);
    svg.querySelector('#tm-star-glow').setAttribute('opacity', (.3 + f * .7).toFixed(2));
  }
}
