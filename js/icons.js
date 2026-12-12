// Pictogramas autorais do Mundo Conecta. Estilo: formas chapadas, contorno escuro, 128×128.
// Clareza antes de efeito: um conceito por pictograma, sem texto embutido, sem emoji.
const O = '#24413A';           // contorno
const S = `stroke="${O}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`;
const skin = '#E7B98F', skin2 = '#B9805A', hair = '#4A3428';

const person = (x, y, s = 1, shirt = '#5E9C84', sk = skin) =>
  `<g transform="translate(${x} ${y}) scale(${s})"><circle cx="0" cy="-30" r="14" fill="${sk}" ${S}/><path d="M-22 22V4Q-22-12 0-12Q22-12 22 4V22Z" fill="${shirt}" ${S}/></g>`;
const face = (mouth, brows = '') =>
  `<circle cx="64" cy="64" r="46" fill="#F6D27E" ${S}/><circle cx="48" cy="56" r="5.5" fill="${O}"/><circle cx="80" cy="56" r="5.5" fill="${O}"/>${brows}<path d="${mouth}" fill="none" ${S} stroke-width="5"/>`;

export const ICONS = {

  // ---- ícones de interface (traço) ----
  seta_esq: `<path d="M78 28L42 64L78 100" fill="none" stroke="currentColor" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>`,
  seta_dir: `<path d="M50 28L86 64L50 100" fill="none" stroke="currentColor" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>`,
  seta_grande: `<path d="M16 64H104M76 34L106 64L76 94" fill="none" stroke="#24413A" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>`,
  fechar: `<path d="M34 34L94 94M94 34L34 94" stroke="currentColor" stroke-width="12" stroke-linecap="round"/>`,
  play: `<path d="M40 24L104 64L40 104Z" fill="currentColor" stroke="currentColor" stroke-width="8" stroke-linejoin="round"/>`,
  pause_ui: `<rect x="32" y="24" width="22" height="80" rx="6" fill="currentColor"/><rect x="74" y="24" width="22" height="80" rx="6" fill="currentColor"/>`,
  stop_ui: `<rect x="28" y="28" width="72" height="72" rx="12" fill="currentColor"/>`,
  subir: `<path d="M28 80L64 44L100 80" fill="none" stroke="currentColor" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>`,
  descer: `<path d="M28 48L64 84L100 48" fill="none" stroke="currentColor" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>`,
  check: `<path d="M26 66L54 94L104 36" fill="none" stroke="currentColor" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/>`,
  lixo: `<path d="M30 38H98M52 38V26H76V38M38 38L44 104H84L90 38" fill="none" stroke="currentColor" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>`,
  mais: `<path d="M64 26V102M26 64H102" stroke="currentColor" stroke-width="13" stroke-linecap="round"/>`,
  imprimir: `<path d="M36 52V20H92V52M36 92H20V52H108V92H92M36 76H92V108H36Z" fill="none" stroke="currentColor" stroke-width="9" stroke-linejoin="round"/>`,
  desfazer: `<path d="M40 50H82Q106 50 106 76Q106 102 82 102H50M54 28L30 50L54 72" fill="none" stroke="currentColor" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>`,
  inicio: `<path d="M18 62L64 22L110 62M32 52V106H54V78H74V106H96V52" fill="none" stroke="currentColor" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>`,
  adulto: `<circle cx="64" cy="40" r="18" fill="none" stroke="currentColor" stroke-width="9"/><path d="M26 108Q26 70 64 70Q102 70 102 108" fill="none" stroke="currentColor" stroke-width="9" stroke-linecap="round"/>`,
  alto_on: `<path d="M18 50H36L60 30V98L36 78H18Z" fill="#DCE8EE" stroke="#24413A" stroke-width="7" stroke-linejoin="round"/><path d="M76 44Q88 64 76 84M90 32Q110 64 90 96" fill="none" stroke="#24413A" stroke-width="8" stroke-linecap="round"/>`,
  ajuda_adulto: `<circle cx="64" cy="64" r="48" fill="#C8A35D"/><path d="M64 56V92" stroke="#fff" stroke-width="12" stroke-linecap="round"/><circle cx="64" cy="36" r="8" fill="#fff"/>`,
  // respostas
  sim: `<circle cx="64" cy="64" r="48" fill="#7FBF9A" ${S}/><path d="M40 66L57 82L90 46" fill="none" stroke="#fff" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>`,
  nao: `<circle cx="64" cy="64" r="48" fill="#E39A8E" ${S}/><path d="M45 45L83 83M83 45L45 83" stroke="#fff" stroke-width="11" stroke-linecap="round"/>`,
  nao_sei: `<circle cx="64" cy="64" r="48" fill="#C9D7E3" ${S}/><path d="M50 50Q50 34 64 34Q80 34 80 49Q80 60 66 65V74" fill="none" stroke="${O}" stroke-width="9" stroke-linecap="round"/><circle cx="66" cy="92" r="6" fill="${O}"/>`,
  outra: `<rect x="14" y="30" width="44" height="68" rx="10" fill="#B9D3C5" ${S}/><rect x="70" y="30" width="44" height="68" rx="10" fill="#F2D49B" ${S}/><path d="M48 64H80M70 54L80 64L70 74" fill="none" ${S} stroke-width="5"/>`,
  mais_tarde: `<circle cx="64" cy="64" r="46" fill="#FFF6E4" ${S}/><path d="M64 32V64L86 78" fill="none" ${S} stroke-width="7"/><path d="M104 30l6 16-17 2" fill="none" ${S} stroke-width="5"/>`,
  // necessidades
  ajuda: `${person(64, 86, 1.25, '#6FA6C6')}<path d="M86 34V14M98 40l10-14M104 54h16" stroke="#C8A35D" stroke-width="6" stroke-linecap="round"/><path d="M40 70L22 46" stroke="${O}" stroke-width="5" stroke-linecap="round"/><circle cx="20" cy="42" r="8" fill="${skin}" ${S}/>`,
  agua: `<path d="M36 28H92L84 108Q83 114 77 114H51Q45 114 44 108Z" fill="#E7F3F8" ${S}/><path d="M41 58H87L82 106Q81 110 77 110H51Q47 110 46 106Z" fill="#6FB5D8"/><path d="M52 70Q50 86 56 96" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/>`,
  comer: `<circle cx="64" cy="70" r="40" fill="#FFF8EA" ${S}/><circle cx="64" cy="70" r="26" fill="#F0E2C4" ${S} stroke-width="3"/><path d="M14 24V58M7 24V44Q14 52 21 44V24M14 58V110M114 24Q100 40 108 64H114V110" fill="none" ${S}/>`,
  banheiro: `<path d="M34 54H94V66Q94 92 64 92Q34 92 34 66Z" fill="#fff" ${S}/><rect x="40" y="18" width="48" height="34" rx="6" fill="#DCE8EE" ${S}/><path d="M50 92L46 112H82L78 92" fill="#fff" ${S}/><ellipse cx="64" cy="60" rx="24" ry="5" fill="#BFD7E3"/>`,
  dor: `${person(56, 88, 1.2, '#D68C7E')}<path d="M88 34L96 22L102 36L114 30L106 44" fill="none" stroke="#C0463A" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><path d="M74 66L92 52" stroke="${O}" stroke-width="5" stroke-linecap="round"/><circle cx="94" cy="50" r="7" fill="${skin}" ${S}/>`,
  pausa: `<circle cx="64" cy="64" r="48" fill="#A8CBB8" ${S}/><rect x="46" y="40" width="12" height="48" rx="5" fill="#fff"/><rect x="70" y="40" width="12" height="48" rx="5" fill="#fff"/>`,
  parar: `<path d="M43 14H85L114 43V85L85 114H43L14 85V43Z" fill="#C24B45" ${S}/><path d="M64 38V70M64 70V70" stroke="#fff" stroke-width="0"/><rect x="36" y="56" width="56" height="16" rx="8" fill="#fff"/>`,
  calor: `<circle cx="54" cy="56" r="22" fill="#F4C44E" ${S}/><g stroke="#E0A93A" stroke-width="6" stroke-linecap="round"><path d="M54 18V26M54 86V94M16 56H24M84 56H92M27 29l6 6M75 77l6 6M81 29l-6 6"/></g><path d="M96 70Q90 84 96 92Q104 100 110 92Q116 84 104 66Q100 62 96 70Z" fill="#6FB5D8" ${S} stroke-width="3"/>`,
  // ambiente e sentidos
  alto: `<path d="M24 50H42L66 30V98L42 78H24Z" fill="#DCE8EE" ${S}/><path d="M80 44Q92 64 80 84M92 34Q110 64 92 94" fill="none" ${S} stroke-width="6"/><path d="M100 24L116 104" stroke="#C24B45" stroke-width="7" stroke-linecap="round"/>`,
  claro: `<path d="M64 18Q86 18 92 40Q96 56 84 70Q78 78 78 88H50Q50 78 44 70Q32 56 36 40Q42 18 64 18Z" fill="#FBE29A" ${S}/><rect x="50" y="90" width="28" height="18" rx="5" fill="#C9D3D9" ${S}/><path d="M14 30L26 38M114 30L102 38M8 64H20M108 64H120" stroke="#E0A93A" stroke-width="6" stroke-linecap="round"/>`,
  sozinho: `<path d="M18 104H110" stroke="${O}" stroke-width="5" stroke-linecap="round"/>${person(64, 92, 1.3, '#9FB7C9')}<path d="M18 104V44Q18 26 36 26M110 104V44Q110 26 92 26" fill="none" stroke="#A8CBB8" stroke-width="6" stroke-linecap="round" stroke-dasharray="2 12"/>`,
  descansar: `<rect x="14" y="66" width="100" height="30" rx="10" fill="#A8CBB8" ${S}/><path d="M14 96V110M114 96V110" ${S}/><rect x="20" y="50" width="34" height="22" rx="10" fill="#fff" ${S}/><path d="M74 26h16l-16 18h16M96 14h10l-10 11h10" fill="none" ${S} stroke-width="4"/>`,
  ir_embora: `<rect x="24" y="16" width="56" height="98" rx="6" fill="#B9805A" ${S}/><path d="M24 114V16L60 26V106Z" fill="#8A5C3E" ${S}/><circle cx="50" cy="66" r="4" fill="#F4DE9C"/><path d="M88 64H118M106 52L118 64L106 76" fill="none" ${S} stroke-width="6"/>`,
  tranquilo: face('M46 80Q64 90 82 80', ''),
  feliz: face('M42 74Q64 100 86 74'),
  preocupado: face('M46 88Q64 76 82 88', `<path d="M38 42L54 46M90 42L74 46" ${S}/>`),
  cansado: `<circle cx="64" cy="64" r="46" fill="#F6D27E" ${S}/><path d="M40 58Q48 64 56 58M72 58Q80 64 88 58" fill="none" ${S}/><ellipse cx="64" cy="86" rx="8" ry="10" fill="${O}"/>`,
  // participação
  observar: `<path d="M10 64Q64 14 118 64Q64 114 10 64Z" fill="#fff" ${S}/><circle cx="64" cy="64" r="22" fill="#4FA6DB" ${S}/><circle cx="64" cy="64" r="10" fill="${O}"/><circle cx="57" cy="57" r="5" fill="#fff"/>`,
  participar: `${person(40, 92, 1.05, '#5E9C84')}${person(88, 92, 1.05, '#D68C7E', skin2)}<path d="M58 78Q64 70 70 78" fill="none" ${S} stroke-width="5"/><path d="M64 14L68 24L79 25L71 32L73 43L64 37L55 43L57 32L49 25L60 24Z" fill="#E9C46A" ${S} stroke-width="3"/>`,
  familia: `${person(30, 96, .95, '#6FA6C6', skin2)}${person(98, 96, .95, '#D68C7E')}${person(64, 104, .75, '#E9C46A')}<path d="M54 30C44 22 46 12 54 12Q60 12 64 18Q68 12 74 12C82 12 84 22 74 30L64 38Z" fill="#C24B45"/>`,
  brincar: `<rect x="22" y="44" width="84" height="64" rx="10" fill="#C24B45" ${S}/><rect x="16" y="34" width="96" height="22" rx="8" fill="#D9776E" ${S}/><path d="M58 34H70V108H58Z" fill="#F4DE9C" ${S} stroke-width="3"/><path d="M64 34C34 34 36 8 50 14Q62 20 64 34M64 34C94 34 92 8 78 14Q66 20 64 34" fill="#F4DE9C" ${S} stroke-width="3"/>`,
  brinquedo: `<circle cx="40" cy="34" r="14" fill="#B9805A" ${S}/><circle cx="88" cy="34" r="14" fill="#B9805A" ${S}/><ellipse cx="64" cy="92" rx="34" ry="26" fill="#C9966E" ${S}/><circle cx="64" cy="54" r="32" fill="#C9966E" ${S}/><ellipse cx="64" cy="66" rx="15" ry="11" fill="#EAD0B0"/><circle cx="52" cy="50" r="4.5" fill="${O}"/><circle cx="76" cy="50" r="4.5" fill="${O}"/><ellipse cx="64" cy="62" rx="5" ry="4" fill="${O}"/>`,
  historia: `<path d="M64 34Q40 16 12 26V100Q40 90 64 108Q88 90 116 100V26Q88 16 64 34Z" fill="#FFF8EA" ${S}/><path d="M64 34V108" ${S}/><path d="M24 46Q40 42 52 50M24 62Q40 58 52 66M76 50Q88 42 104 46M76 66Q88 58 104 62" fill="none" stroke="#B9AE95" stroke-width="4" stroke-linecap="round"/>`,
  // perguntas
  depois: `<rect x="8" y="34" width="44" height="60" rx="10" fill="#A8CBB8" ${S}/><rect x="76" y="34" width="44" height="60" rx="10" fill="#F2D49B" ${S}/><path d="M54 64H74M66 56L74 64L66 72" fill="none" ${S} stroke-width="5"/><path d="M90 52Q90 44 98 44Q106 44 106 52Q106 58 99 61V66" fill="none" ${S} stroke-width="5"/><circle cx="99" cy="77" r="3.5" fill="${O}"/>`,
  tempo: `<path d="M36 16H92M36 112H92M42 16Q42 50 64 64Q42 78 42 112M86 16Q86 50 64 64Q86 78 86 112" fill="#FFF8EA" ${S}/><path d="M48 36H80Q76 52 64 58Q52 52 48 36Z" fill="#E9C46A"/><path d="M50 104Q64 86 78 104Z" fill="#E9C46A"/>`,
  mudou: `<path d="M24 62A40 40 0 0 1 98 38L106 46M106 46V22M106 46H82M104 66A40 40 0 0 1 30 90L22 82M22 82V106M22 82H46" fill="none" stroke="#5E9C84" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>`,
  // rotina e atividades
  maos: `<path d="M30 100V58Q30 50 37 50Q44 50 44 58V40Q44 32 51 32Q58 32 58 40V34Q58 26 65 26Q72 26 72 34V42Q72 36 79 36Q86 36 86 44V84Q86 108 60 108Q30 108 30 100Z" fill="${skin}" ${S}/><circle cx="100" cy="30" r="9" fill="#BFE0F0" ${S} stroke-width="3"/><circle cx="110" cy="56" r="6" fill="#BFE0F0" ${S} stroke-width="3"/><circle cx="96" cy="76" r="5" fill="#BFE0F0" ${S} stroke-width="3"/>`,
  roupa: `<path d="M44 18L20 34L30 56L40 50V110H88V50L98 56L108 34L84 18Q78 30 64 30Q50 30 44 18Z" fill="#6FA6C6" ${S}/>`,
  mesa: `<path d="M10 58H118" ${S} stroke-width="6"/><path d="M22 58V110M106 58V110" ${S} stroke-width="6"/><ellipse cx="64" cy="48" rx="26" ry="8" fill="#fff" ${S}/><path d="M38 48Q40 26 64 24Q88 26 90 48" fill="#D68C7E" ${S}/>`,
  ceia: `<path d="M16 82H112" ${S} stroke-width="5"/><path d="M26 82Q26 50 64 46Q102 50 102 82Z" fill="#D9A15A" ${S}/><path d="M50 50Q52 40 64 40Q76 40 78 50" fill="#C17E3C"/><path d="M40 62Q50 58 56 66M72 66Q80 58 90 62" stroke="#F4DE9C" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M8 82Q8 98 24 98H104Q120 98 120 82" fill="none" ${S}/>`,
  ola: `${person(54, 90, 1.3, '#E9C46A')}<path d="M80 72L100 40" stroke="${O}" stroke-width="5" stroke-linecap="round"/><circle cx="102" cy="34" r="9" fill="${skin}" ${S}/><path d="M112 18q6 6 2 14M118 30q4 4 2 8" fill="none" ${S} stroke-width="3"/>`,
  visita: `<rect x="34" y="14" width="60" height="100" rx="6" fill="#C17E3C" ${S}/><rect x="44" y="26" width="40" height="34" rx="4" fill="#E9C9A2" ${S} stroke-width="3"/><circle cx="82" cy="72" r="4.5" fill="#F4DE9C"/><circle cx="64" cy="44" r="10" fill="none" stroke="#5E9C84" stroke-width="5"/><path d="M58 36l-4-6M70 36l4-6M64 34v-7" stroke="#C24B45" stroke-width="3" stroke-linecap="round"/>`,
  presente: `<rect x="22" y="48" width="84" height="62" rx="10" fill="#C24B45" ${S}/><rect x="16" y="36" width="96" height="22" rx="8" fill="#D9776E" ${S}/><path d="M58 36H70V110H58Z" fill="#F4DE9C" ${S} stroke-width="3"/><path d="M64 36C36 36 38 12 50 16Q62 22 64 36M64 36C92 36 90 12 78 16Q66 22 64 36" fill="#F4DE9C" ${S} stroke-width="3"/>`,
  arvore: `<rect x="56" y="94" width="16" height="20" rx="3" fill="#8A5C3E" ${S} stroke-width="3"/><path d="M64 18L28 62H42L20 96H108L86 62H100Z" fill="#3E7D5F" ${S}/><path d="M64 6L68 15L78 16L70 23L72 32L64 27L56 32L58 23L50 16L60 15Z" fill="#E9C46A" ${S} stroke-width="2.5"/><circle cx="50" cy="66" r="5" fill="#E9C46A"/><circle cx="78" cy="80" r="5" fill="#D9776E"/><circle cx="62" cy="48" r="4.5" fill="#8FD0F2"/>`,
  estrela: `<path d="M64 12L78 44L112 47L86 70L94 104L64 86L34 104L42 70L16 47L50 44Z" fill="#E9C46A" ${S}/>`,
  carro: `<path d="M14 84V66Q14 58 24 56L36 34Q40 28 48 28H82Q90 28 94 34L106 56Q114 58 114 66V84Z" fill="#6FA6C6" ${S}/><path d="M42 54L50 38H78L88 54Z" fill="#DCE8EE" ${S} stroke-width="3"/><circle cx="38" cy="88" r="12" fill="#4A5560" ${S}/><circle cx="90" cy="88" r="12" fill="#4A5560" ${S}/>`,
  casa: `<path d="M12 60L64 18L116 60" fill="none" ${S} stroke-width="6"/><path d="M24 54V110H104V54L64 24Z" fill="#F2D49B" ${S}/><rect x="54" y="74" width="22" height="36" rx="3" fill="#5E9C84" ${S} stroke-width="3"/><rect x="32" y="66" width="16" height="16" rx="2" fill="#FFF8EA" ${S} stroke-width="3"/>`,
  cama: `<rect x="14" y="62" width="100" height="30" rx="6" fill="#6FA6C6" ${S}/><path d="M14 40V108M114 62V108" ${S} stroke-width="6"/><rect x="20" y="48" width="32" height="18" rx="8" fill="#fff" ${S} stroke-width="3"/><path d="M80 22h14l-14 16h14" fill="none" ${S} stroke-width="4"/>`,
  musica: `<path d="M44 92V30L100 20V82" fill="none" ${S} stroke-width="6"/><ellipse cx="34" cy="94" rx="14" ry="10" fill="#5E9C84" ${S}/><ellipse cx="90" cy="84" rx="14" ry="10" fill="#5E9C84" ${S}/>`,
  sofa: `<rect x="26" y="34" width="76" height="40" rx="12" fill="#A8CBB8" ${S}/><path d="M12 62Q12 52 22 52Q32 52 32 62V74H96V62Q96 52 106 52Q116 52 116 62V96H12Z" fill="#7FAF98" ${S}/><path d="M24 96V108M104 96V108" ${S} stroke-width="5"/>`,
  foto: `<rect x="14" y="32" width="100" height="72" rx="12" fill="#C9D7E3" ${S}/><circle cx="64" cy="68" r="20" fill="#fff" ${S}/><rect x="40" y="22" width="26" height="12" rx="4" fill="#C9D7E3" ${S} stroke-width="3"/>`,
  esperar: `<circle cx="64" cy="64" r="46" fill="#FFF6E4" ${S}/><path d="M64 64V30A34 34 0 0 1 96 72Z" fill="#E9C46A"/><path d="M64 36V64L82 74" fill="none" ${S} stroke-width="6"/>`,
  cartinha: `<rect x="14" y="34" width="100" height="70" rx="10" fill="#F8E3CB" ${S}/><path d="M16 40L64 76L112 40" fill="none" ${S}/><path d="M64 60C44 46 46 30 56 30Q62 30 64 36Q66 30 72 30C82 30 84 46 64 60Z" fill="#C24B45"/>`,
  meia: `<path d="M44 14H84V64L98 78Q110 92 96 104Q84 114 70 104L46 82Q40 76 42 66Z" fill="#C24B45" ${S}/><rect x="40" y="10" width="48" height="20" rx="6" fill="#fff" ${S}/>`,
  sino: `<path d="M64 18Q36 22 34 58Q32 80 22 92H106Q96 80 94 58Q92 22 64 18Z" fill="#E9C46A" ${S}/><circle cx="64" cy="102" r="10" fill="#C8A35D" ${S}/><path d="M56 14Q64 6 72 14" fill="none" stroke="#C24B45" stroke-width="5" stroke-linecap="round"/>`,
  laco: `<path d="M64 60Q20 18 20 54Q18 88 64 60Q108 18 108 54Q110 88 64 60L42 108L34 92L20 90L56 62M64 60L86 108L94 92L108 90Z" fill="#C24B45" ${S} stroke-width="3"/><rect x="54" y="48" width="20" height="24" rx="7" fill="#D9776E" ${S} stroke-width="3"/>`,
  bengala: `<path d="M74 112V40Q74 20 56 20Q38 20 38 38" fill="none" stroke="${O}" stroke-width="20" stroke-linecap="round"/><path d="M74 112V40Q74 20 56 20Q38 20 38 38" fill="none" stroke="#fff" stroke-width="13" stroke-linecap="round"/><path d="M74 112V40Q74 20 56 20Q38 20 38 38" fill="none" stroke="#C24B45" stroke-width="13" stroke-linecap="butt" stroke-dasharray="7 9"/>`,
  floco: `<g stroke="#6FA6C6" stroke-width="7" stroke-linecap="round"><path d="M64 14V114M21 39L107 89M21 89L107 39M64 32L52 22M64 32L76 22M64 96L52 106M64 96L76 106"/></g>`,
  coracao: `<path d="M64 106C8 66 16 24 42 24Q56 24 64 40Q72 24 86 24C112 24 120 66 64 106Z" fill="#C24B45" ${S}/>`,
  bola_vermelha: `<circle cx="64" cy="70" r="40" fill="#C24B45" ${S}/><rect x="52" y="20" width="24" height="12" rx="4" fill="#C8A35D" ${S} stroke-width="3"/><path d="M42 58Q46 44 60 42" stroke="#F0A49A" stroke-width="7" fill="none" stroke-linecap="round"/>`,
  bola_azul: `<circle cx="64" cy="70" r="40" fill="#4FA6DB" ${S}/><rect x="52" y="20" width="24" height="12" rx="4" fill="#C8A35D" ${S} stroke-width="3"/><path d="M28 70H100" stroke="#fff" stroke-width="5"/><path d="M42 56Q46 44 58 42" stroke="#BFE6F8" stroke-width="7" fill="none" stroke-linecap="round"/>`,
  bola_dourada: `<circle cx="64" cy="70" r="40" fill="#E9C46A" ${S}/><rect x="52" y="20" width="24" height="12" rx="4" fill="#A9823A" ${S} stroke-width="3"/><path d="M36 80L50 66L64 80L78 66L92 80" fill="none" stroke="#fff" stroke-width="5"/>`,
  pinha: `<path d="M64 18Q98 40 92 80Q86 108 64 112Q42 108 36 80Q30 40 64 18Z" fill="#9B6A45" ${S}/><path d="M44 54Q64 64 84 54M40 74Q64 86 88 74M46 94Q64 102 82 94" fill="none" stroke="#6E4A30" stroke-width="4"/>`,
  pandora_pata: `<ellipse cx="64" cy="80" rx="26" ry="22" fill="#7D8996" ${S}/><circle cx="34" cy="50" r="11" fill="#7D8996" ${S}/><circle cx="52" cy="34" r="11" fill="#7D8996" ${S}/><circle cx="76" cy="34" r="11" fill="#7D8996" ${S}/><circle cx="94" cy="50" r="11" fill="#7D8996" ${S}/>`,
  lua: `<path d="M84 18A48 48 0 1 0 110 84A38 38 0 1 1 84 18Z" fill="#F4DE9C" ${S}/>`,
  folha: `<path d="M64 112V56M64 96Q24 96 22 56Q60 56 64 96M64 76Q104 76 106 34Q68 34 64 76" fill="#8FBE9F" ${S}/>`
};

// Remove atributos duplicados (o último vale), para SVG válido em qualquer parser.
const cache = {};
function fixAttrs(svg) {
  if (cache[svg]) return cache[svg];
  return (cache[svg] = svg.replace(/<[a-z]+\b[^>]*>/g, tag => {
    const seen = new Map();
    const re = / ([a-z-]+)="([^"]*)"/g; let m;
    while ((m = re.exec(tag))) seen.set(m[1], m[2]);
    const name = tag.match(/^<([a-z]+)/)[1];
    const close = tag.endsWith('/>') ? '/>' : '>';
    return `<${name}` + [...seen].map(([k, v]) => ` ${k}="${v}"`).join('') + close;
  }));
}

export function icon(name, { label = '', cls = 'ico' } = {}) {
  const body = fixAttrs(ICONS[name] || ICONS.estrela);
  const aria = label ? `role="img" aria-label="${label}"` : 'aria-hidden="true" focusable="false"';
  return `<svg class="${cls}" viewBox="0 0 128 128" ${aria}>${body}</svg>`;
}
