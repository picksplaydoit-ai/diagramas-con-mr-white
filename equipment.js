// Librería vectorial de material de laboratorio — Diagramas con Mr. White
window.LAB_CATEGORIES = [
  { id: 'all', label: 'Todo' },
  { id: 'cristaleria', label: 'Cristalería' },
  { id: 'calentamiento', label: 'Calor y Soporte' },
  { id: 'accesorios', label: 'Accesorios' },
  { id: 'anotaciones', label: 'Texto y Flechas' }
];

window.LIQUID_SWATCHES = [
  { name: 'Agua / Incoloro', color: '#bae6fd' },
  { name: 'Azul Cobre', color: '#2563eb' },
  { name: 'Fenolftaleína', color: '#ec4899' },
  { name: 'Permanganato', color: '#9333ea' },
  { name: 'Naranja Metilo', color: '#f97316' },
  { name: 'Amarillo Cromato', color: '#eab308' },
  { name: 'Verde Níquel', color: '#10b981' },
  { name: 'Ácido / Rojo', color: '#ef4444' }
];

function glassDefs(uid, pathD) {
  return `<defs><clipPath id="clip-${uid}"><path d="${pathD}"/></clipPath></defs>`;
}

function liquidRect(uid, level, color, x, y, w, h) {
  const pct = Math.max(0, Math.min(92, level || 0)) / 100;
  if (pct <= 0) return '';
  const lh = h * pct;
  const ly = y + h - lh;
  return `
    <g clip-path="url(#clip-${uid})">
      <rect x="${x}" y="${ly}" width="${w}" height="${lh + 2}" fill="${color}" fill-opacity="0.72"/>
      <ellipse cx="${x + w / 2}" cy="${ly}" rx="${w / 2}" ry="3.2" fill="${color}" fill-opacity="0.92"/>
    </g>`;
}

window.LAB_EQUIPMENT = [
  {
    id: 'beaker',
    name: 'Vaso de precipitados',
    category: 'cristaleria',
    w: 110,
    h: 130,
    hasLiquid: true,
    defaultLiquid: 55,
    render(p, uid) {
      const inner = 'M22,22 L22,112 Q22,118 28,118 L82,118 Q88,118 88,112 L88,22 Z';
      return `
        ${glassDefs(uid, inner)}
        ${liquidRect(uid, p.liquid, p.liquidColor, 20, 22, 70, 96)}
        <path d="M16,18 L20,22 L20,112 Q20,120 28,120 L82,120 Q90,120 90,112 L90,22 L94,18" fill="rgba(224,242,254,0.18)" stroke="#1e293b" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
        <path d="M27,32 L27,108" stroke="rgba(255,255,255,0.8)" stroke-width="3" stroke-linecap="round"/>
        <g stroke="#475569" stroke-width="1.5" stroke-linecap="round">
          <line x1="66" y1="42" x2="82" y2="42"/><line x1="72" y1="56" x2="82" y2="56"/>
          <line x1="66" y1="70" x2="82" y2="70"/><line x1="72" y1="84" x2="82" y2="84"/>
          <line x1="66" y1="98" x2="82" y2="98"/>
        </g>
        <text x="58" y="45" font-size="8" font-family="sans-serif" fill="#475569" font-weight="700" text-anchor="end">250</text>
        <text x="58" y="73" font-size="8" font-family="sans-serif" fill="#475569" font-weight="700" text-anchor="end">150</text>
        <text x="58" y="101" font-size="8" font-family="sans-serif" fill="#475569" font-weight="700" text-anchor="end">50</text>
      `;
    }
  },
  {
    id: 'erlenmeyer',
    name: 'Matraz Erlenmeyer',
    category: 'cristaleria',
    w: 110,
    h: 140,
    hasLiquid: true,
    defaultLiquid: 45,
    render(p, uid) {
      const inner = 'M44,18 L44,50 L18,118 Q15,126 24,126 L86,126 Q95,126 92,118 L66,50 L66,18 Z';
      return `
        ${glassDefs(uid, inner)}
        ${liquidRect(uid, p.liquid, p.liquidColor, 14, 48, 82, 78)}
        <path d="M40,14 L44,18 L44,50 L17,118 Q14,128 24,128 L86,128 Q96,128 93,118 L66,50 L66,18 L70,14" fill="rgba(224,242,254,0.18)" stroke="#1e293b" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
        <ellipse cx="55" cy="14" rx="15" ry="3.5" fill="none" stroke="#1e293b" stroke-width="2.2"/>
        <path d="M45,58 L27,112" stroke="rgba(255,255,255,0.8)" stroke-width="3" stroke-linecap="round"/>
        <g stroke="#475569" stroke-width="1.4">
          <line x1="68" y1="86" x2="78" y2="86"/><line x1="72" y1="100" x2="83" y2="100"/><line x1="76" y1="114" x2="87" y2="114"/>
        </g>
      `;
    }
  },
  {
    id: 'volumetric',
    name: 'Matraz aforado',
    category: 'cristaleria',
    w: 100,
    h: 155,
    hasLiquid: true,
    defaultLiquid: 60,
    render(p, uid) {
      const inner = 'M45,18 L45,74 C22,82 18,118 28,136 L72,136 C82,118 78,82 55,74 L55,18 Z';
      return `
        ${glassDefs(uid, inner)}
        ${liquidRect(uid, p.liquid, p.liquidColor, 16, 48, 68, 88)}
        <path d="M42,14 L45,18 L45,74 C20,82 16,120 27,138 Q30,142 36,142 L64,142 Q70,142 73,138 C84,120 80,82 55,74 L55,18 L58,14" fill="rgba(224,242,254,0.18)" stroke="#1e293b" stroke-width="2.5" stroke-linejoin="round"/>
        <ellipse cx="50" cy="14" rx="8" ry="2.5" fill="none" stroke="#1e293b" stroke-width="2"/>
        <line x1="43" y1="48" x2="57" y2="48" stroke="#dc2626" stroke-width="1.8"/>
        <path d="M32,100 Q26,118 33,132" fill="none" stroke="rgba(255,255,255,0.8)" stroke-width="3" stroke-linecap="round"/>
      `;
    }
  },
  {
    id: 'roundflask',
    name: 'Matraz de balón',
    category: 'cristaleria',
    w: 105,
    h: 135,
    hasLiquid: true,
    defaultLiquid: 50,
    render(p, uid) {
      const inner = 'M43,16 L43,48 A36,36 0 1,0 62,48 L62,16 Z';
      return `
        ${glassDefs(uid, inner)}
        ${liquidRect(uid, p.liquid, p.liquidColor, 14, 48, 77, 72)}
        <path d="M39,14 L43,18 L43,48 A37,37 0 1,0 62,48 L62,18 L66,14" fill="rgba(224,242,254,0.18)" stroke="#1e293b" stroke-width="2.6" stroke-linejoin="round"/>
        <ellipse cx="52.5" cy="14" rx="13.5" ry="3" fill="none" stroke="#1e293b" stroke-width="2.2"/>
        <path d="M28,72 A26,26 0 0,0 32,102" fill="none" stroke="rgba(255,255,255,0.8)" stroke-width="3" stroke-linecap="round"/>
      `;
    }
  },
  {
    id: 'cylinder',
    name: 'Probeta graduada',
    category: 'cristaleria',
    w: 65,
    h: 175,
    hasLiquid: true,
    defaultLiquid: 65,
    render(p, uid) {
      const inner = 'M22,16 L22,152 L43,152 L43,16 Z';
      return `
        ${glassDefs(uid, inner)}
        ${liquidRect(uid, p.liquid, p.liquidColor, 20, 18, 25, 134)}
        <path d="M18,12 L22,16 L22,154 L43,154 L43,16 L47,12" fill="rgba(224,242,254,0.18)" stroke="#1e293b" stroke-width="2.4" stroke-linejoin="round"/>
        <path d="M12,154 L53,154 L56,164 L9,164 Z" fill="#94a3b8" stroke="#1e293b" stroke-width="2.2" stroke-linejoin="round"/>
        <g stroke="#334155" stroke-width="1.3">
          <line x1="30" y1="30" x2="42" y2="30"/><line x1="34" y1="45" x2="42" y2="45"/>
          <line x1="30" y1="60" x2="42" y2="60"/><line x1="34" y1="75" x2="42" y2="75"/>
          <line x1="30" y1="90" x2="42" y2="90"/><line x1="34" y1="105" x2="42" y2="105"/>
          <line x1="30" y1="120" x2="42" y2="120"/><line x1="34" y1="135" x2="42" y2="135"/>
        </g>
      `;
    }
  },
  {
    id: 'testtube',
    name: 'Tubo de ensayo',
    category: 'cristaleria',
    w: 44,
    h: 145,
    hasLiquid: true,
    defaultLiquid: 50,
    render(p, uid) {
      const inner = 'M13,16 L13,116 A9,9 0 0,0 31,116 L31,16 Z';
      return `
        ${glassDefs(uid, inner)}
        ${liquidRect(uid, p.liquid, p.liquidColor, 11, 20, 22, 105)}
        <path d="M9,12 L13,16 L13,116 A9,9 0 0,0 31,116 L31,16 L35,12" fill="rgba(224,242,254,0.18)" stroke="#1e293b" stroke-width="2.3" stroke-linecap="round"/>
        <path d="M17,26 L17,112" stroke="rgba(255,255,255,0.85)" stroke-width="2.4" stroke-linecap="round"/>
      `;
    }
  },
  {
    id: 'burette',
    name: 'Bureta con llave',
    category: 'cristaleria',
    w: 50,
    h: 215,
    hasLiquid: true,
    defaultLiquid: 70,
    render(p, uid) {
      const inner = 'M19,12 L19,158 L31,158 L31,12 Z';
      return `
        ${glassDefs(uid, inner)}
        ${liquidRect(uid, p.liquid, p.liquidColor, 18, 16, 14, 142)}
        <path d="M16,10 L19,13 L19,158 L23,172 L23,202 L27,202 L27,172 L31,158 L31,13 L34,10" fill="rgba(224,242,254,0.18)" stroke="#1e293b" stroke-width="2.2" stroke-linejoin="round"/>
        <rect x="11" y="162" width="28" height="8" rx="3" fill="#0284c7" stroke="#1e293b" stroke-width="1.8"/>
        <circle cx="25" cy="166" r="4" fill="#e0f2fe" stroke="#1e293b" stroke-width="1.5"/>
        <g stroke="#475569" stroke-width="1.2">
          <line x1="24" y1="28" x2="31" y2="28"/><line x1="24" y1="48" x2="31" y2="48"/>
          <line x1="24" y1="68" x2="31" y2="68"/><line x1="24" y1="88" x2="31" y2="88"/>
          <line x1="24" y1="108" x2="31" y2="108"/><line x1="24" y1="128" x2="31" y2="128"/>
          <line x1="24" y1="148" x2="31" y2="148"/>
        </g>
      `;
    }
  },
  {
    id: 'pipette',
    name: 'Pipeta aforada',
    category: 'cristaleria',
    w: 36,
    h: 195,
    hasLiquid: false,
    render() {
      return `
        <path d="M15,10 L15,64 C8,72 8,108 15,116 L15,172 L17,188 L19,188 L21,172 L21,116 C28,108 28,72 21,64 L21,10 Z" fill="rgba(224,242,254,0.25)" stroke="#1e293b" stroke-width="2" stroke-linejoin="round"/>
        <line x1="14" y1="36" x2="22" y2="36" stroke="#dc2626" stroke-width="1.8"/>
        <path d="M15,74 C12,84 12,96 15,106" fill="none" stroke="rgba(255,255,255,0.85)" stroke-width="2" stroke-linecap="round"/>
      `;
    }
  },
  {
    id: 'funnel',
    name: 'Embudo de filtración',
    category: 'cristaleria',
    w: 96,
    h: 120,
    hasLiquid: false,
    render() {
      return `
        <polygon points="14,18 82,18 53,66 43,66" fill="rgba(224,242,254,0.22)" stroke="#1e293b" stroke-width="2.4" stroke-linejoin="round"/>
        <polygon points="22,20 74,20 51,58 45,58" fill="#f8fafc" fill-opacity="0.7" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3 2"/>
        <path d="M43,66 L43,108 L53,100 L53,66" fill="rgba(224,242,254,0.22)" stroke="#1e293b" stroke-width="2.4" stroke-linejoin="round"/>
      `;
    }
  },
  {
    id: 'sepfunnel',
    name: 'Embudo de separación',
    category: 'cristaleria',
    w: 84,
    h: 175,
    hasLiquid: true,
    defaultLiquid: 55,
    render(p, uid) {
      const inner = 'M36,22 L36,36 C16,52 14,90 36,120 L48,120 C70,90 68,52 48,36 L48,22 Z';
      return `
        ${glassDefs(uid, inner)}
        ${liquidRect(uid, p.liquid, p.liquidColor, 14, 34, 56, 86)}
        <path d="M34,18 L36,22 L36,36 C15,52 14,90 36,120 L38,136 L38,164 L46,164 L46,136 L48,120 C70,90 69,52 48,36 L48,22 L50,18 Z" fill="rgba(224,242,254,0.18)" stroke="#1e293b" stroke-width="2.3" stroke-linejoin="round"/>
        <rect x="36" y="8" width="12" height="10" rx="2" fill="#cbd5e1" stroke="#1e293b" stroke-width="1.8"/>
        <rect x="27" y="130" width="30" height="7" rx="3" fill="#0284c7" stroke="#1e293b" stroke-width="1.8"/>
      `;
    }
  },
  {
    id: 'watchglass',
    name: 'Vidrio de reloj',
    category: 'cristaleria',
    w: 110,
    h: 36,
    hasLiquid: false,
    render() {
      return `
        <path d="M10,12 Q55,34 100,12" fill="rgba(224,242,254,0.35)" stroke="#1e293b" stroke-width="2.5" stroke-linecap="round"/>
        <path d="M22,15 Q55,29 88,15" fill="none" stroke="rgba(255,255,255,0.85)" stroke-width="2" stroke-linecap="round"/>
      `;
    }
  },
  {
    id: 'petri',
    name: 'Caja de Petri',
    category: 'cristaleria',
    w: 110,
    h: 44,
    hasLiquid: true,
    defaultLiquid: 40,
    render(p, uid) {
      const inner = 'M14,18 L14,32 A41,8 0 0,0 96,32 L96,18 Z';
      return `
        ${glassDefs(uid, inner)}
        ${liquidRect(uid, p.liquid, p.liquidColor, 14, 18, 82, 22)}
        <ellipse cx="55" cy="18" rx="43" ry="8" fill="rgba(224,242,254,0.28)" stroke="#1e293b" stroke-width="2.2"/>
        <path d="M12,18 L12,32 A43,8 0 0,0 98,32 L98,18" fill="none" stroke="#1e293b" stroke-width="2.2"/>
      `;
    }
  },
  {
    id: 'bunsen',
    name: 'Mechero Bunsen',
    category: 'calentamiento',
    w: 90,
    h: 165,
    hasFlame: true,
    defaultFlame: true,
    render(p) {
      const flame = p.flame !== false ? `
        <path d="M45,10 C32,34 32,58 45,66 C58,58 58,34 45,10 Z" fill="#38bdf8" fill-opacity="0.85" stroke="#0284c7" stroke-width="1.4"/>
        <path d="M45,26 C38,42 38,56 45,64 C52,56 52,42 45,26 Z" fill="#fef08a" fill-opacity="0.95"/>
      ` : '';
      return `
        ${flame}
        <rect x="38" y="66" width="14" height="68" rx="2" fill="#94a3b8" stroke="#1e293b" stroke-width="2.2"/>
        <rect x="35" y="114" width="20" height="10" rx="2" fill="#475569" stroke="#1e293b" stroke-width="1.8"/>
        <path d="M52,126 L74,126" stroke="#1e293b" stroke-width="3.5" stroke-linecap="round"/>
        <path d="M20,134 L70,134 L78,150 L12,150 Z" fill="#334155" stroke="#1e293b" stroke-width="2.2" stroke-linejoin="round"/>
      `;
    }
  },
  {
    id: 'hotplate',
    name: 'Plancha / Agitador',
    category: 'calentamiento',
    w: 150,
    h: 72,
    hasLiquid: false,
    render() {
      return `
        <rect x="18" y="8" width="114" height="10" rx="3" fill="#e2e8f0" stroke="#1e293b" stroke-width="2.2"/>
        <path d="M14,18 L136,18 L142,58 L8,58 Z" fill="#334155" stroke="#1e293b" stroke-width="2.4" stroke-linejoin="round"/>
        <rect x="20" y="28" width="44" height="18" rx="3" fill="#0f172a" stroke="#64748b" stroke-width="1.4"/>
        <text x="42" y="40" font-size="9" font-family="monospace" fill="#38bdf8" font-weight="700" text-anchor="middle">120°C</text>
        <circle cx="96" cy="38" r="8" fill="#cbd5e1" stroke="#1e293b" stroke-width="1.8"/>
        <circle cx="120" cy="38" r="8" fill="#cbd5e1" stroke="#1e293b" stroke-width="1.8"/>
        <line x1="96" y1="38" x2="100" y2="33" stroke="#ef4444" stroke-width="2"/>
        <line x1="120" y1="38" x2="124" y2="33" stroke="#3b82f6" stroke-width="2"/>
      `;
    }
  },
  {
    id: 'stand',
    name: 'Soporte universal',
    category: 'calentamiento',
    w: 150,
    h: 250,
    hasLiquid: false,
    render() {
      return `
        <rect x="16" y="226" width="118" height="14" rx="3" fill="#334155" stroke="#0f172a" stroke-width="2.4"/>
        <rect x="34" y="16" width="8" height="210" rx="2" fill="#94a3b8" stroke="#1e293b" stroke-width="2"/>
        <rect x="29" y="82" width="18" height="14" rx="2" fill="#475569" stroke="#1e293b" stroke-width="1.8"/>
        <line x1="47" y1="89" x2="96" y2="89" stroke="#475569" stroke-width="5" stroke-linecap="round"/>
        <path d="M96,81 Q110,81 110,89 Q110,97 96,97" fill="none" stroke="#1e293b" stroke-width="3.2" stroke-linecap="round"/>
      `;
    }
  },
  {
    id: 'tripod',
    name: 'Trípode con rejilla',
    category: 'calentamiento',
    w: 130,
    h: 110,
    hasLiquid: false,
    render() {
      return `
        <rect x="16" y="10" width="98" height="7" rx="2" fill="#cbd5e1" stroke="#1e293b" stroke-width="2"/>
        <line x1="30" y1="12" x2="100" y2="12" stroke="#64748b" stroke-width="1.5" stroke-dasharray="3 3"/>
        <rect x="20" y="17" width="90" height="8" rx="2" fill="#475569" stroke="#1e293b" stroke-width="2"/>
        <line x1="28" y1="25" x2="14" y2="100" stroke="#1e293b" stroke-width="4.5" stroke-linecap="round"/>
        <line x1="65" y1="25" x2="65" y2="100" stroke="#334155" stroke-width="4" stroke-linecap="round"/>
        <line x1="102" y1="25" x2="116" y2="100" stroke="#1e293b" stroke-width="4.5" stroke-linecap="round"/>
      `;
    }
  },
  {
    id: 'balance',
    name: 'Balanza analítica',
    category: 'calentamiento',
    w: 145,
    h: 105,
    hasLiquid: false,
    render() {
      return `
        <ellipse cx="72.5" cy="24" rx="44" ry="8" fill="#cbd5e1" stroke="#1e293b" stroke-width="2.2"/>
        <rect x="66" y="30" width="13" height="14" fill="#64748b" stroke="#1e293b" stroke-width="1.8"/>
        <path d="M18,44 L127,44 L136,92 L9,92 Z" fill="#f1f5f9" stroke="#1e293b" stroke-width="2.4" stroke-linejoin="round"/>
        <rect x="34" y="54" width="77" height="22" rx="4" fill="#0f172a" stroke="#475569" stroke-width="1.6"/>
        <text x="72.5" y="69" font-size="11" font-family="monospace" fill="#4ade80" font-weight="800" text-anchor="middle">0.0000 g</text>
      `;
    }
  },
  {
    id: 'condenser',
    name: 'Condensador / Refrigerante',
    category: 'accesorios',
    w: 170,
    h: 64,
    hasLiquid: false,
    render() {
      return `
        <rect x="26" y="16" width="118" height="32" rx="6" fill="rgba(186,230,253,0.45)" stroke="#1e293b" stroke-width="2.2"/>
        <line x1="8" y1="32" x2="162" y2="32" stroke="#1e293b" stroke-width="4.5" stroke-linecap="round"/>
        <line x1="8" y1="32" x2="162" y2="32" stroke="#e0f2fe" stroke-width="2" stroke-linecap="round"/>
        <line x1="42" y1="48" x2="42" y2="60" stroke="#1e293b" stroke-width="3" stroke-linecap="round"/>
        <line x1="128" y1="4" x2="128" y2="16" stroke="#1e293b" stroke-width="3" stroke-linecap="round"/>
      `;
    }
  },
  {
    id: 'thermometer',
    name: 'Termómetro',
    category: 'accesorios',
    w: 32,
    h: 165,
    hasLiquid: false,
    render() {
      return `
        <rect x="12" y="10" width="8" height="132" rx="4" fill="#f8fafc" stroke="#1e293b" stroke-width="2"/>
        <line x1="16" y1="54" x2="16" y2="142" stroke="#ef4444" stroke-width="3.5"/>
        <circle cx="16" cy="146" r="8" fill="#ef4444" stroke="#1e293b" stroke-width="2"/>
        <g stroke="#475569" stroke-width="1.2">
          <line x1="16" y1="26" x2="21" y2="26"/><line x1="16" y1="42" x2="21" y2="42"/>
          <line x1="16" y1="58" x2="21" y2="58"/><line x1="16" y1="74" x2="21" y2="74"/>
          <line x1="16" y1="90" x2="21" y2="90"/><line x1="16" y1="106" x2="21" y2="106"/>
        </g>
      `;
    }
  },
  {
    id: 'stopper',
    name: 'Tapón de hule',
    category: 'accesorios',
    w: 44,
    h: 34,
    hasLiquid: false,
    render() {
      return `<path d="M6,6 L38,6 L33,28 L11,28 Z" fill="#475569" stroke="#0f172a" stroke-width="2.2" stroke-linejoin="round"/>`;
    }
  },
  {
    id: 'tube',
    name: 'Tubo conector',
    category: 'accesorios',
    w: 110,
    h: 70,
    hasLiquid: false,
    render() {
      return `
        <path d="M12,56 L12,24 Q12,12 24,12 L86,12 Q98,12 98,24 L98,56" fill="none" stroke="#1e293b" stroke-width="7" stroke-linecap="round"/>
        <path d="M12,56 L12,24 Q12,12 24,12 L86,12 Q98,12 98,24 L98,56" fill="none" stroke="#e2e8f0" stroke-width="3" stroke-linecap="round"/>
      `;
    }
  },
  {
    id: 'rod',
    name: 'Varilla de vidrio',
    category: 'accesorios',
    w: 24,
    h: 145,
    hasLiquid: false,
    render() {
      return `
        <line x1="12" y1="10" x2="12" y2="135" stroke="#1e293b" stroke-width="6" stroke-linecap="round"/>
        <line x1="12" y1="10" x2="12" y2="135" stroke="#e0f2fe" stroke-width="2.5" stroke-linecap="round"/>
      `;
    }
  },
  {
    id: 'mortar',
    name: 'Mortero y pistilo',
    category: 'accesorios',
    w: 110,
    h: 92,
    hasLiquid: false,
    render() {
      return `
        <path d="M68,14 L52,52" stroke="#94a3b8" stroke-width="11" stroke-linecap="round"/>
        <path d="M68,14 L52,52" stroke="#1e293b" stroke-width="11" stroke-linecap="round" fill="none" opacity="0.15"/>
        <path d="M16,44 Q16,80 42,82 L68,82 Q94,80 94,44 Z" fill="#f8fafc" stroke="#1e293b" stroke-width="2.5" stroke-linejoin="round"/>
        <ellipse cx="55" cy="44" rx="39" ry="7" fill="#e2e8f0" stroke="#1e293b" stroke-width="2.2"/>
      `;
    }
  },
  {
    id: 'dropper',
    name: 'Gotero',
    category: 'accesorios',
    w: 36,
    h: 115,
    hasLiquid: false,
    render() {
      return `
        <path d="M12,18 Q18,4 24,18 L24,38 L12,38 Z" fill="#dc2626" stroke="#1e293b" stroke-width="2"/>
        <path d="M13,38 L13,82 L17,102 L19,102 L23,82 L23,38 Z" fill="rgba(224,242,254,0.3)" stroke="#1e293b" stroke-width="2"/>
      `;
    }
  },
  {
    id: 'label',
    name: 'Etiqueta de texto',
    category: 'anotaciones',
    w: 140,
    h: 38,
    isText: true,
    defaultText: 'HCl 0.1 M',
    render(p) {
      const txt = (p.text || 'Etiqueta').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
      return `<text x="70" y="24" font-size="${p.fontSize || 16}" font-family="system-ui, sans-serif" font-weight="800" fill="${p.textColor || '#0f172a'}" text-anchor="middle">${txt}</text>`;
    }
  },
  {
    id: 'arrow',
    name: 'Flecha de flujo',
    category: 'anotaciones',
    w: 95,
    h: 34,
    isText: true,
    defaultText: '',
    render(p) {
      const c = p.textColor || '#1e293b';
      return `
        <line x1="8" y1="17" x2="76" y2="17" stroke="${c}" stroke-width="3.2" stroke-linecap="round"/>
        <polygon points="74,9 90,17 74,25" fill="${c}"/>
      `;
    }
  },
  {
    id: 'heatdelta',
    name: 'Símbolo Calor (Δ)',
    category: 'anotaciones',
    w: 54,
    h: 46,
    isText: true,
    defaultText: 'Δ',
    render(p) {
      return `<text x="27" y="34" font-size="30" font-family="serif" font-weight="900" fill="${p.textColor || '#dc2626'}" text-anchor="middle">Δ</text>`;
    }
  }
];

window.LAB_TEMPLATES = {
  titulacion: {
    name: 'Titulación Ácido-Base',
    items: [
      { type: 'stand', x: 250, y: 120, scale: 1.15, rotation: 0 },
      { type: 'burette', x: 355, y: 115, scale: 1.0, rotation: 0, liquid: 75, liquidColor: '#bae6fd' },
      { type: 'erlenmeyer', x: 325, y: 310, scale: 0.95, rotation: 0, liquid: 45, liquidColor: '#ec4899' },
      { type: 'label', x: 430, y: 155, scale: 1, rotation: 0, text: 'NaOH 0.1 M', fontSize: 15, textColor: '#0284c7' },
      { type: 'label', x: 445, y: 365, scale: 1, rotation: 0, text: 'HCl + Fenolftaleína', fontSize: 14, textColor: '#be185d' }
    ]
  },
  filtracion: {
    name: 'Filtración por Gravedad',
    items: [
      { type: 'stand', x: 240, y: 120, scale: 1.1, rotation: 0 },
      { type: 'funnel', x: 332, y: 185, scale: 0.95, rotation: 0 },
      { type: 'beaker', x: 325, y: 285, scale: 1.0, rotation: 0, liquid: 40, liquidColor: '#2563eb' },
      { type: 'label', x: 445, y: 225, scale: 1, rotation: 0, text: 'Papel filtro', fontSize: 14, textColor: '#334155' },
      { type: 'label', x: 445, y: 345, scale: 1, rotation: 0, text: 'Filtrado', fontSize: 14, textColor: '#1d4ed8' }
    ]
  },
  calentamiento: {
    name: 'Calentamiento en Vaso',
    items: [
      { type: 'tripod', x: 300, y: 245, scale: 1.1, rotation: 0 },
      { type: 'bunsen', x: 327, y: 240, scale: 0.9, rotation: 0, flame: true },
      { type: 'beaker', x: 315, y: 125, scale: 1.05, rotation: 0, liquid: 60, liquidColor: '#38bdf8' },
      { type: 'thermometer', x: 385, y: 75, scale: 0.85, rotation: 8 },
      { type: 'label', x: 455, y: 165, scale: 1, rotation: 0, text: 'Solución acuosa', fontSize: 14, textColor: '#0f172a' }
    ]
  },
  destilacion: {
    name: 'Destilación Simple',
    items: [
      { type: 'bunsen', x: 185, y: 275, scale: 0.85, rotation: 0, flame: true },
      { type: 'roundflask', x: 175, y: 165, scale: 1.0, rotation: 0, liquid: 55, liquidColor: '#eab308' },
      { type: 'stopper', x: 205, y: 155, scale: 0.75, rotation: 0 },
      { type: 'thermometer', x: 211, y: 48, scale: 0.8, rotation: 0 },
      { type: 'condenser', x: 255, y: 170, scale: 1.05, rotation: 16 },
      { type: 'erlenmeyer', x: 420, y: 235, scale: 0.95, rotation: 0, liquid: 30, liquidColor: '#bae6fd' },
      { type: 'label', x: 325, y: 145, scale: 1, rotation: 0, text: 'Condensador', fontSize: 14, textColor: '#0284c7' }
    ]
  }
};
