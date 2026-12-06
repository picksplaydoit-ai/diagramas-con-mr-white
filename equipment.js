// Librería vectorial ampliada — Diagramas con Mr. White
window.LAB_CATEGORIES = [
  { id: 'all', label: 'Todo' },
  { id: 'cristaleria', label: 'Cristalería' },
  { id: 'volumetrico', label: 'Volumétrico' },
  { id: 'calor_frio', label: 'Calor y Frío' },
  { id: 'instrumental', label: 'Instrumental' },
  { id: 'biologia', label: 'Biología' },
  { id: 'fisica', label: 'Física' },
  { id: 'moleculas', label: 'Moléculas' },
  { id: 'anotaciones', label: 'Flechas y Texto' }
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

window.ACCENT_SWATCHES = [
  '#0f172a', '#0284c7', '#dc2626', '#16a34a',
  '#9333ea', '#ea580c', '#ca8a04', '#db2777'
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
      <rect x="${x}" y="${ly}" width="${w}" height="${lh + 2}" fill="${color}" fill-opacity="0.74"/>
      <ellipse cx="${x + w / 2}" cy="${ly}" rx="${w / 2}" ry="3.2" fill="${color}" fill-opacity="0.94"/>
    </g>`;
}

window.LAB_EQUIPMENT = [
  // ================= CRISTALERÍA Y LAB =================
  {
    id: 'beaker', name: 'Vaso de precipitados', category: 'cristaleria', w: 110, h: 130, hasLiquid: true, defaultLiquid: 55,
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
        <text x="58" y="101" font-size="8" font-family="sans-serif" fill="#475569" font-weight="700" text-anchor="end">50</text>`;
    }
  },
  {
    id: 'erlenmeyer', name: 'Matraz Erlenmeyer', category: 'cristaleria', w: 110, h: 140, hasLiquid: true, defaultLiquid: 45,
    render(p, uid) {
      const inner = 'M44,18 L44,50 L18,118 Q15,126 24,126 L86,126 Q95,126 92,118 L66,50 L66,18 Z';
      return `
        ${glassDefs(uid, inner)}
        ${liquidRect(uid, p.liquid, p.liquidColor, 14, 48, 82, 78)}
        <path d="M40,14 L44,18 L44,50 L17,118 Q14,128 24,128 L86,128 Q96,128 93,118 L66,50 L66,18 L70,14" fill="rgba(224,242,254,0.18)" stroke="#1e293b" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
        <ellipse cx="55" cy="14" rx="15" ry="3.5" fill="none" stroke="#1e293b" stroke-width="2.2"/>
        <path d="M45,58 L27,112" stroke="rgba(255,255,255,0.8)" stroke-width="3" stroke-linecap="round"/>`;
    }
  },
  {
    id: 'kitasato', name: 'Matraz Kitasato', category: 'cristaleria', w: 120, h: 140, hasLiquid: true, defaultLiquid: 40,
    render(p, uid) {
      const inner = 'M44,18 L44,50 L18,118 Q15,126 24,126 L86,126 Q95,126 92,118 L66,50 L66,18 Z';
      return `
        ${glassDefs(uid, inner)}
        ${liquidRect(uid, p.liquid, p.liquidColor, 14, 48, 82, 78)}
        <path d="M66,34 L98,34 L98,42 L66,42" fill="rgba(224,242,254,0.28)" stroke="#1e293b" stroke-width="2.3" stroke-linejoin="round"/>
        <path d="M40,14 L44,18 L44,50 L17,118 Q14,128 24,128 L86,128 Q96,128 93,118 L66,50 L66,18 L70,14" fill="rgba(224,242,254,0.18)" stroke="#1e293b" stroke-width="2.6" stroke-linejoin="round"/>
        <ellipse cx="55" cy="14" rx="15" ry="3.5" fill="none" stroke="#1e293b" stroke-width="2.2"/>`;
    }
  },
  {
    id: 'volumetric', name: 'Matraz aforado', category: 'volumetrico', w: 100, h: 155, hasLiquid: true, defaultLiquid: 60,
    render(p, uid) {
      const inner = 'M45,18 L45,74 C22,82 18,118 28,136 L72,136 C82,118 78,82 55,74 L55,18 Z';
      return `
        ${glassDefs(uid, inner)}
        ${liquidRect(uid, p.liquid, p.liquidColor, 16, 48, 68, 88)}
        <path d="M42,14 L45,18 L45,74 C20,82 16,120 27,138 Q30,142 36,142 L64,142 Q70,142 73,138 C84,120 80,82 55,74 L55,18 L58,14" fill="rgba(224,242,254,0.18)" stroke="#1e293b" stroke-width="2.5" stroke-linejoin="round"/>
        <line x1="43" y1="48" x2="57" y2="48" stroke="#dc2626" stroke-width="1.8"/>`;
    }
  },
  {
    id: 'roundflask', name: 'Matraz de balón', category: 'cristaleria', w: 105, h: 135, hasLiquid: true, defaultLiquid: 50,
    render(p, uid) {
      const inner = 'M43,16 L43,48 A36,36 0 1,0 62,48 L62,16 Z';
      return `
        ${glassDefs(uid, inner)}
        ${liquidRect(uid, p.liquid, p.liquidColor, 14, 48, 77, 72)}
        <path d="M39,14 L43,18 L43,48 A37,37 0 1,0 62,48 L62,18 L66,14" fill="rgba(224,242,254,0.18)" stroke="#1e293b" stroke-width="2.6" stroke-linejoin="round"/>
        <ellipse cx="52.5" cy="14" rx="13.5" ry="3" fill="none" stroke="#1e293b" stroke-width="2.2"/>`;
    }
  },
  {
    id: 'cylinder', name: 'Probeta graduada', category: 'volumetrico', w: 65, h: 175, hasLiquid: true, defaultLiquid: 65,
    render(p, uid) {
      const inner = 'M22,16 L22,152 L43,152 L43,16 Z';
      return `
        ${glassDefs(uid, inner)}
        ${liquidRect(uid, p.liquid, p.liquidColor, 20, 18, 25, 134)}
        <path d="M18,12 L22,16 L22,154 L43,154 L43,16 L47,12" fill="rgba(224,242,254,0.18)" stroke="#1e293b" stroke-width="2.4" stroke-linejoin="round"/>
        <path d="M12,154 L53,154 L56,164 L9,164 Z" fill="#94a3b8" stroke="#1e293b" stroke-width="2.2" stroke-linejoin="round"/>
        <g stroke="#334155" stroke-width="1.3">
          <line x1="30" y1="30" x2="42" y2="30"/><line x1="30" y1="60" x2="42" y2="60"/>
          <line x1="30" y1="90" x2="42" y2="90"/><line x1="30" y1="120" x2="42" y2="120"/>
        </g>`;
    }
  },
  {
    id: 'testtube', name: 'Tubo de ensayo', category: 'cristaleria', w: 44, h: 145, hasLiquid: true, defaultLiquid: 50,
    render(p, uid) {
      const inner = 'M13,16 L13,116 A9,9 0 0,0 31,116 L31,16 Z';
      return `
        ${glassDefs(uid, inner)}
        ${liquidRect(uid, p.liquid, p.liquidColor, 11, 20, 22, 105)}
        <path d="M9,12 L13,16 L13,116 A9,9 0 0,0 31,116 L31,16 L35,12" fill="rgba(224,242,254,0.18)" stroke="#1e293b" stroke-width="2.3" stroke-linecap="round"/>`;
    }
  },
  {
    id: 'rack', name: 'Gradilla con tubos', category: 'cristaleria', w: 145, h: 120, hasLiquid: false,
    render(p) {
      const c = p.accentColor || '#0284c7';
      return `
        <rect x="12" y="96" width="121" height="10" rx="2" fill="#94a3b8" stroke="#1e293b" stroke-width="2"/>
        <rect x="16" y="42" width="113" height="8" rx="2" fill="#cbd5e1" stroke="#1e293b" stroke-width="2"/>
        <line x1="22" y1="46" x2="22" y2="96" stroke="#1e293b" stroke-width="4"/>
        <line x1="123" y1="46" x2="123" y2="96" stroke="#1e293b" stroke-width="4"/>
        <rect x="36" y="18" width="14" height="76" rx="7" fill="rgba(224,242,254,0.35)" stroke="#1e293b" stroke-width="2"/>
        <rect x="38" y="52" width="10" height="40" rx="5" fill="${c}" fill-opacity="0.75"/>
        <rect x="65" y="18" width="14" height="76" rx="7" fill="rgba(224,242,254,0.35)" stroke="#1e293b" stroke-width="2"/>
        <rect x="67" y="44" width="10" height="48" rx="5" fill="#ec4899" fill-opacity="0.75"/>
        <rect x="94" y="18" width="14" height="76" rx="7" fill="rgba(224,242,254,0.35)" stroke="#1e293b" stroke-width="2"/>
        <rect x="96" y="60" width="10" height="32" rx="5" fill="#eab308" fill-opacity="0.75"/>`;
    }
  },
  {
    id: 'burette', name: 'Bureta con llave', category: 'volumetrico', w: 50, h: 215, hasLiquid: true, defaultLiquid: 70,
    render(p, uid) {
      const inner = 'M19,12 L19,158 L31,158 L31,12 Z';
      return `
        ${glassDefs(uid, inner)}
        ${liquidRect(uid, p.liquid, p.liquidColor, 18, 16, 14, 142)}
        <path d="M16,10 L19,13 L19,158 L23,172 L23,202 L27,202 L27,172 L31,158 L31,13 L34,10" fill="rgba(224,242,254,0.18)" stroke="#1e293b" stroke-width="2.2" stroke-linejoin="round"/>
        <rect x="11" y="162" width="28" height="8" rx="3" fill="#0284c7" stroke="#1e293b" stroke-width="1.8"/>
        <circle cx="25" cy="166" r="4" fill="#e0f2fe" stroke="#1e293b" stroke-width="1.5"/>`;
    }
  },
  {
    id: 'pipette', name: 'Pipeta aforada', category: 'volumetrico', w: 36, h: 195, hasLiquid: false,
    render() {
      return `
        <path d="M15,10 L15,64 C8,72 8,108 15,116 L15,172 L17,188 L19,188 L21,172 L21,116 C28,108 28,72 21,64 L21,10 Z" fill="rgba(224,242,254,0.25)" stroke="#1e293b" stroke-width="2" stroke-linejoin="round"/>
        <line x1="14" y1="36" x2="22" y2="36" stroke="#dc2626" stroke-width="1.8"/>`;
    }
  },
  {
    id: 'funnel', name: 'Embudo de filtración', category: 'cristaleria', w: 96, h: 120, hasLiquid: false,
    render() {
      return `
        <polygon points="14,18 82,18 53,66 43,66" fill="rgba(224,242,254,0.22)" stroke="#1e293b" stroke-width="2.4" stroke-linejoin="round"/>
        <polygon points="22,20 74,20 51,58 45,58" fill="#f8fafc" fill-opacity="0.7" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3 2"/>
        <path d="M43,66 L43,108 L53,100 L53,66" fill="rgba(224,242,254,0.22)" stroke="#1e293b" stroke-width="2.4" stroke-linejoin="round"/>`;
    }
  },
  {
    id: 'buchner_funnel', name: 'Embudo Büchner', category: 'cristaleria', w: 96, h: 120, hasLiquid: false,
    render() {
      return `
        <rect x="16" y="16" width="64" height="36" rx="3" fill="#f8fafc" stroke="#1e293b" stroke-width="2.4"/>
        <line x1="20" y1="36" x2="76" y2="36" stroke="#94a3b8" stroke-width="2" stroke-dasharray="3 3"/>
        <polygon points="16,52 80,52 54,72 42,72" fill="#f8fafc" stroke="#1e293b" stroke-width="2.4" stroke-linejoin="round"/>
        <path d="M42,72 L42,108 L54,100 L54,72" fill="#f8fafc" stroke="#1e293b" stroke-width="2.4" stroke-linejoin="round"/>`;
    }
  },
  {
    id: 'membrane_filter', name: 'Porta-filtro vacío', category: 'cristaleria', w: 90, h: 145, hasLiquid: true, defaultLiquid: 45,
    render(p, uid) {
      const inner = 'M22,16 L68,16 L68,66 L22,66 Z';
      return `
        ${glassDefs(uid, inner)}
        ${liquidRect(uid, p.liquid, p.liquidColor, 20, 18, 50, 48)}
        <rect x="20" y="14" width="50" height="54" rx="3" fill="rgba(224,242,254,0.2)" stroke="#1e293b" stroke-width="2.2"/>
        <rect x="14" y="68" width="62" height="10" rx="3" fill="#0284c7" stroke="#1e293b" stroke-width="2"/>
        <line x1="18" y1="73" x2="72" y2="73" stroke="#ffffff" stroke-width="2" stroke-dasharray="4 2"/>
        <polygon points="24,78 66,78 50,104 40,104" fill="rgba(224,242,254,0.25)" stroke="#1e293b" stroke-width="2.2"/>
        <rect x="40" y="104" width="10" height="30" fill="rgba(224,242,254,0.25)" stroke="#1e293b" stroke-width="2"/>`;
    }
  },
  {
    id: 'hplc_filter', name: 'Filtro de jeringa HPLC', category: 'cristaleria', w: 74, h: 80, hasLiquid: false,
    render(p) {
      const c = p.accentColor || '#0284c7';
      return `
        <rect x="32" y="8" width="10" height="14" rx="2" fill="#e2e8f0" stroke="#1e293b" stroke-width="2"/>
        <ellipse cx="37" cy="38" rx="26" ry="16" fill="${c}" stroke="#1e293b" stroke-width="2.4"/>
        <ellipse cx="37" cy="38" rx="18" ry="9" fill="#ffffff" fill-opacity="0.28"/>
        <text x="37" y="41" font-size="8" font-family="sans-serif" font-weight="900" fill="#ffffff" text-anchor="middle">0.22µm</text>
        <polygon points="33,54 41,54 39,72 35,72" fill="#e2e8f0" stroke="#1e293b" stroke-width="1.8"/>`;
    }
  },
  {
    id: 'pasteur_pipette', name: 'Pipeta Pasteur', category: 'volumetrico', w: 36, h: 185, hasLiquid: false,
    render(p) {
      const c = p.accentColor || '#dc2626';
      return `
        <path d="M11,26 C11,8 25,8 25,26 L25,44 L11,44 Z" fill="${c}" stroke="#1e293b" stroke-width="2"/>
        <path d="M13,44 L13,114 L16,138 L17,174 L19,174 L20,138 L23,114 L23,44 Z" fill="rgba(224,242,254,0.3)" stroke="#1e293b" stroke-width="2" stroke-linejoin="round"/>`;
    }
  },
  {
    id: 'eppendorf', name: 'Tubo Eppendorf (1.5 mL)', category: 'biologia', w: 56, h: 125, hasLiquid: true, defaultLiquid: 55,
    render(p, uid) {
      const inner = 'M18,32 L38,32 L38,76 L30,108 L26,108 L18,76 Z';
      return `
        ${glassDefs(uid, inner)}
        ${liquidRect(uid, p.liquid, p.liquidColor, 16, 32, 24, 78)}
        <path d="M16,22 L40,22 L40,30 L16,30 Z" fill="#cbd5e1" stroke="#1e293b" stroke-width="2"/>
        <path d="M40,26 Q47,26 47,36 L40,36" fill="none" stroke="#1e293b" stroke-width="2"/>
        <path d="M18,30 L18,76 L26,110 L30,110 L38,76 L38,30 Z" fill="rgba(224,242,254,0.22)" stroke="#1e293b" stroke-width="2.2" stroke-linejoin="round"/>`;
    }
  },
  {
    id: 'falcon_tube', name: 'Tubo Falcon (15/50 mL)', category: 'biologia', w: 58, h: 165, hasLiquid: true, defaultLiquid: 60,
    render(p, uid) {
      const inner = 'M16,34 L42,34 L42,120 L31,150 L27,150 L16,120 Z';
      return `
        ${glassDefs(uid, inner)}
        ${liquidRect(uid, p.liquid, p.liquidColor, 14, 34, 30, 118)}
        <rect x="13" y="14" width="32" height="18" rx="3" fill="#0284c7" stroke="#1e293b" stroke-width="2.2"/>
        <path d="M16,32 L16,120 L27,152 L31,152 L42,120 L42,32 Z" fill="rgba(224,242,254,0.2)" stroke="#1e293b" stroke-width="2.2" stroke-linejoin="round"/>
        <g stroke="#475569" stroke-width="1.2">
          <line x1="28" y1="54" x2="40" y2="54"/><line x1="28" y1="74" x2="40" y2="74"/>
          <line x1="28" y1="94" x2="40" y2="94"/><line x1="28" y1="114" x2="40" y2="114"/>
        </g>`;
    }
  },
  {
    id: 'mobile_phase', name: 'Reservorio Fase Móvil', category: 'cristaleria', w: 96, h: 150, hasLiquid: true, defaultLiquid: 70,
    render(p, uid) {
      const inner = 'M20,44 L76,44 L76,134 Q76,140 70,140 L26,140 Q20,140 20,134 Z';
      return `
        ${glassDefs(uid, inner)}
        ${liquidRect(uid, p.liquid, p.liquidColor, 18, 44, 60, 96)}
        <path d="M36,24 L36,36 L20,46 L20,134 Q20,140 26,140 L70,140 Q76,140 76,134 L76,46 L60,36 L60,24 Z" fill="rgba(224,242,254,0.18)" stroke="#1e293b" stroke-width="2.4" stroke-linejoin="round"/>
        <rect x="33" y="14" width="30" height="12" rx="2" fill="#0284c7" stroke="#1e293b" stroke-width="2"/>
        <path d="M44,14 L44,4 L64,4" fill="none" stroke="#1e293b" stroke-width="2.4" stroke-linecap="round"/>
        <line x1="44" y1="26" x2="44" y2="128" stroke="#94a3b8" stroke-width="2"/>`;
    }
  },
  {
    id: 'solvent_bottle', name: 'Botella de Solvente', category: 'cristaleria', w: 86, h: 145, hasLiquid: true, defaultLiquid: 65,
    render(p, uid) {
      const inner = 'M18,46 L68,46 L68,132 L18,132 Z';
      return `
        ${glassDefs(uid, inner)}
        ${liquidRect(uid, p.liquid, p.liquidColor, 16, 46, 54, 86)}
        <rect x="32" y="12" width="22" height="14" rx="2" fill="#dc2626" stroke="#1e293b" stroke-width="2"/>
        <path d="M32,26 L32,36 L18,48 L18,132 Q18,137 24,137 L62,137 Q68,137 68,132 L68,48 L54,36 L54,26 Z" fill="rgba(224,242,254,0.16)" stroke="#1e293b" stroke-width="2.4" stroke-linejoin="round"/>
        <rect x="23" y="72" width="40" height="28" rx="3" fill="#ffffff" stroke="#1e293b" stroke-width="1.4"/>
        <text x="43" y="89" font-size="8" font-family="sans-serif" font-weight="900" fill="#0f172a" text-anchor="middle">SOLVENTE</text>`;
    }
  },
  {
    id: 'wash_bottle', name: 'Pizeta / Frasco lavador', category: 'cristaleria', w: 96, h: 150, hasLiquid: true, defaultLiquid: 60,
    render(p, uid) {
      const inner = 'M22,52 L66,52 L66,134 L22,134 Z';
      return `
        ${glassDefs(uid, inner)}
        ${liquidRect(uid, p.liquid, p.liquidColor, 20, 52, 48, 82)}
        <rect x="34" y="28" width="20" height="12" rx="2" fill="#0284c7" stroke="#1e293b" stroke-width="2"/>
        <path d="M44,28 L44,12 Q44,6 52,8 L84,22" fill="none" stroke="#1e293b" stroke-width="3" stroke-linecap="round"/>
        <path d="M34,40 L22,52 L22,134 Q22,139 28,139 L60,139 Q66,139 66,134 L66,52 L54,40 Z" fill="rgba(241,245,249,0.35)" stroke="#1e293b" stroke-width="2.4" stroke-linejoin="round"/>`;
    }
  },
  {
    id: 'hplc_vial', name: 'Vial HPLC (2 mL)', category: 'cristaleria', w: 46, h: 92, hasLiquid: true, defaultLiquid: 65,
    render(p, uid) {
      const inner = 'M12,30 L34,30 L34,78 L12,78 Z';
      return `
        ${glassDefs(uid, inner)}
        ${liquidRect(uid, p.liquid, p.liquidColor, 10, 30, 26, 48)}
        <rect x="13" y="10" width="20" height="12" rx="2" fill="#0284c7" stroke="#1e293b" stroke-width="1.8"/>
        <path d="M15,22 L12,30 L12,78 Q12,82 16,82 L30,82 Q34,82 34,78 L34,30 L31,22 Z" fill="rgba(224,242,254,0.22)" stroke="#1e293b" stroke-width="2.1"/>`;
    }
  },
  {
    id: 'sepfunnel', name: 'Embudo de separación', category: 'cristaleria', w: 84, h: 175, hasLiquid: true, defaultLiquid: 55,
    render(p, uid) {
      const inner = 'M36,22 L36,36 C16,52 14,90 36,120 L48,120 C70,90 68,52 48,36 L48,22 Z';
      return `
        ${glassDefs(uid, inner)}
        ${liquidRect(uid, p.liquid, p.liquidColor, 14, 34, 56, 86)}
        <path d="M34,18 L36,22 L36,36 C15,52 14,90 36,120 L38,136 L38,164 L46,164 L46,136 L48,120 C70,90 69,52 48,36 L48,22 L50,18 Z" fill="rgba(224,242,254,0.18)" stroke="#1e293b" stroke-width="2.3" stroke-linejoin="round"/>
        <rect x="36" y="8" width="12" height="10" rx="2" fill="#cbd5e1" stroke="#1e293b" stroke-width="1.8"/>
        <rect x="27" y="130" width="30" height="7" rx="3" fill="#0284c7" stroke="#1e293b" stroke-width="1.8"/>`;
    }
  },
  {
    id: 'reagentbottle', name: 'Frasco reactivo ámbar', category: 'cristaleria', w: 84, h: 135, hasLiquid: false,
    render(p) {
      const c = p.accentColor || '#b45309';
      return `
        <rect x="32" y="8" width="20" height="14" rx="2" fill="#1e293b"/>
        <path d="M30,22 L30,36 L16,50 L16,122 Q16,128 24,128 L60,128 Q68,128 68,122 L68,50 L54,36 L54,22 Z" fill="${c}" fill-opacity="0.82" stroke="#1e293b" stroke-width="2.4" stroke-linejoin="round"/>
        <rect x="22" y="68" width="40" height="32" rx="3" fill="#ffffff" stroke="#1e293b" stroke-width="1.4"/>
        <text x="42" y="88" font-size="9" font-family="sans-serif" font-weight="800" fill="#0f172a" text-anchor="middle">REACTIVO</text>`;
    }
  },
  {
    id: 'crucible', name: 'Crisol de porcelana', category: 'cristaleria', w: 80, h: 72, hasLiquid: false,
    render() {
      return `
        <path d="M16,22 L64,22 L54,60 Q40,65 26,60 Z" fill="#f8fafc" stroke="#1e293b" stroke-width="2.4" stroke-linejoin="round"/>
        <ellipse cx="40" cy="22" rx="24" ry="5" fill="#e2e8f0" stroke="#1e293b" stroke-width="2"/>
        <path d="M24,14 L56,14" stroke="#1e293b" stroke-width="3" stroke-linecap="round"/>`;
    }
  },
  {
    id: 'desiccator', name: 'Desecador', category: 'cristaleria', w: 120, h: 145, hasLiquid: false,
    render() {
      return `
        <circle cx="60" cy="18" r="7" fill="#cbd5e1" stroke="#1e293b" stroke-width="2.2"/>
        <path d="M20,62 C20,30 100,30 100,62 Z" fill="rgba(224,242,254,0.28)" stroke="#1e293b" stroke-width="2.4"/>
        <rect x="14" y="62" width="92" height="8" rx="3" fill="#cbd5e1" stroke="#1e293b" stroke-width="2.2"/>
        <path d="M20,70 L20,104 L34,132 L86,132 L100,104 L100,70 Z" fill="rgba(224,242,254,0.2)" stroke="#1e293b" stroke-width="2.4" stroke-linejoin="round"/>
        <line x1="26" y1="100" x2="94" y2="100" stroke="#475569" stroke-width="2" stroke-dasharray="4 3"/>`;
    }
  },
  {
    id: 'watchglass', name: 'Vidrio de reloj', category: 'cristaleria', w: 110, h: 36, hasLiquid: false,
    render() {
      return `<path d="M10,12 Q55,34 100,12" fill="rgba(224,242,254,0.35)" stroke="#1e293b" stroke-width="2.5" stroke-linecap="round"/>`;
    }
  },
  {
    id: 'condenser', name: 'Refrigerante Liebig', category: 'calor_frio', w: 170, h: 64, hasLiquid: false,
    render() {
      return `
        <rect x="26" y="16" width="118" height="32" rx="6" fill="rgba(186,230,253,0.45)" stroke="#1e293b" stroke-width="2.2"/>
        <line x1="8" y1="32" x2="162" y2="32" stroke="#1e293b" stroke-width="4.5" stroke-linecap="round"/>
        <line x1="8" y1="32" x2="162" y2="32" stroke="#e0f2fe" stroke-width="2" stroke-linecap="round"/>
        <line x1="42" y1="48" x2="42" y2="60" stroke="#1e293b" stroke-width="3" stroke-linecap="round"/>
        <line x1="128" y1="4" x2="128" y2="16" stroke="#1e293b" stroke-width="3" stroke-linecap="round"/>`;
    }
  },
  {
    id: 'bunsen', name: 'Mechero Bunsen', category: 'calor_frio', w: 90, h: 165, hasFlame: true, defaultFlame: true,
    render(p) {
      const flame = p.flame !== false ? `
        <path d="M45,10 C32,34 32,58 45,66 C58,58 58,34 45,10 Z" fill="#38bdf8" fill-opacity="0.85" stroke="#0284c7" stroke-width="1.4"/>
        <path d="M45,26 C38,42 38,56 45,64 C52,56 52,42 45,26 Z" fill="#fef08a" fill-opacity="0.95"/>` : '';
      return `
        ${flame}
        <rect x="38" y="66" width="14" height="68" rx="2" fill="#94a3b8" stroke="#1e293b" stroke-width="2.2"/>
        <rect x="35" y="114" width="20" height="10" rx="2" fill="#475569" stroke="#1e293b" stroke-width="1.8"/>
        <path d="M52,126 L74,126" stroke="#1e293b" stroke-width="3.5" stroke-linecap="round"/>
        <path d="M20,134 L70,134 L78,150 L12,150 Z" fill="#334155" stroke="#1e293b" stroke-width="2.2" stroke-linejoin="round"/>`;
    }
  },
  {
    id: 'stand', name: 'Soporte universal', category: 'cristaleria', w: 150, h: 250, hasLiquid: false,
    render() {
      return `
        <rect x="16" y="226" width="118" height="14" rx="3" fill="#334155" stroke="#0f172a" stroke-width="2.4"/>
        <rect x="34" y="16" width="8" height="210" rx="2" fill="#94a3b8" stroke="#1e293b" stroke-width="2"/>
        <rect x="29" y="82" width="18" height="14" rx="2" fill="#475569" stroke="#1e293b" stroke-width="1.8"/>
        <line x1="47" y1="89" x2="96" y2="89" stroke="#475569" stroke-width="5" stroke-linecap="round"/>
        <path d="M96,81 Q110,81 110,89 Q110,97 96,97" fill="none" stroke="#1e293b" stroke-width="3.2" stroke-linecap="round"/>`;
    }
  },
  {
    id: 'tripod', name: 'Trípode con rejilla', category: 'calor_frio', w: 130, h: 110, hasLiquid: false,
    render() {
      return `
        <rect x="16" y="10" width="98" height="7" rx="2" fill="#cbd5e1" stroke="#1e293b" stroke-width="2"/>
        <rect x="20" y="17" width="90" height="8" rx="2" fill="#475569" stroke="#1e293b" stroke-width="2"/>
        <line x1="28" y1="25" x2="14" y2="100" stroke="#1e293b" stroke-width="4.5" stroke-linecap="round"/>
        <line x1="65" y1="25" x2="65" y2="100" stroke="#334155" stroke-width="4" stroke-linecap="round"/>
        <line x1="102" y1="25" x2="116" y2="100" stroke="#1e293b" stroke-width="4.5" stroke-linecap="round"/>`;
    }
  },
  {
    id: 'thermometer', name: 'Termómetro', category: 'cristaleria', w: 32, h: 165, hasLiquid: false,
    render() {
      return `
        <rect x="12" y="10" width="8" height="132" rx="4" fill="#f8fafc" stroke="#1e293b" stroke-width="2"/>
        <line x1="16" y1="54" x2="16" y2="142" stroke="#ef4444" stroke-width="3.5"/>
        <circle cx="16" cy="146" r="8" fill="#ef4444" stroke="#1e293b" stroke-width="2"/>`;
    }
  },
  {
    id: 'mortar', name: 'Mortero y pistilo', category: 'cristaleria', w: 110, h: 92, hasLiquid: false,
    render() {
      return `
        <path d="M68,14 L52,52" stroke="#94a3b8" stroke-width="11" stroke-linecap="round"/>
        <path d="M16,44 Q16,80 42,82 L68,82 Q94,80 94,44 Z" fill="#f8fafc" stroke="#1e293b" stroke-width="2.5" stroke-linejoin="round"/>
        <ellipse cx="55" cy="44" rx="39" ry="7" fill="#e2e8f0" stroke="#1e293b" stroke-width="2.2"/>`;
    }
  },

  // ================= MATERIAL VOLUMÉTRICO NUEVO =================
  {
    id: 'pipette_grad', name: 'Pipeta graduada', category: 'volumetrico', w: 34, h: 195, hasLiquid: true, defaultLiquid: 55,
    render(p, uid) {
      const inner = 'M13,18 L13,166 L21,166 L21,18 Z';
      return `
        ${glassDefs(uid, inner)}
        ${liquidRect(uid, p.liquid, p.liquidColor, 12, 22, 10, 144)}
        <path d="M12,12 L12,166 L15,186 L19,186 L22,166 L22,12 Z" fill="rgba(224,242,254,0.22)" stroke="#1e293b" stroke-width="2" stroke-linejoin="round"/>
        <g stroke="#334155" stroke-width="1.2">
          <line x1="15" y1="32" x2="22" y2="32"/><line x1="15" y1="52" x2="22" y2="52"/>
          <line x1="15" y1="72" x2="22" y2="72"/><line x1="15" y1="92" x2="22" y2="92"/>
          <line x1="15" y1="112" x2="22" y2="112"/><line x1="15" y1="132" x2="22" y2="132"/>
          <line x1="15" y1="152" x2="22" y2="152"/>
        </g>`;
    }
  },
  {
    id: 'propipette', name: 'Propipeta / Pera', category: 'volumetrico', w: 72, h: 110, hasLiquid: false,
    render(p) {
      const c = p.accentColor || '#dc2626';
      return `
        <rect x="31" y="10" width="10" height="14" rx="2" fill="${c}" stroke="#1e293b" stroke-width="2"/>
        <circle cx="36" cy="48" r="24" fill="${c}" stroke="#1e293b" stroke-width="2.4"/>
        <rect x="30" y="70" width="12" height="26" rx="3" fill="${c}" stroke="#1e293b" stroke-width="2"/>
        <path d="M36,76 L56,76" stroke="${c}" stroke-width="8" stroke-linecap="round"/>
        <circle cx="58" cy="76" r="5" fill="${c}" stroke="#1e293b" stroke-width="1.8"/>`;
    }
  },
  {
    id: 'pycnometer', name: 'Picnómetro', category: 'volumetrico', w: 74, h: 120, hasLiquid: true, defaultLiquid: 80,
    render(p, uid) {
      const inner = 'M28,36 L28,46 C14,56 14,96 28,108 L46,108 C60,96 60,56 46,46 L46,36 Z';
      return `
        ${glassDefs(uid, inner)}
        ${liquidRect(uid, p.liquid, p.liquidColor, 14, 36, 46, 72)}
        <path d="M27,34 L27,46 C14,56 14,98 28,110 L46,110 C60,98 60,56 47,46 L47,34" fill="rgba(224,242,254,0.2)" stroke="#1e293b" stroke-width="2.3"/>
        <path d="M32,12 L42,12 L45,34 L29,34 Z" fill="#cbd5e1" stroke="#1e293b" stroke-width="2"/>
        <line x1="37" y1="8" x2="37" y2="36" stroke="#1e293b" stroke-width="1.6"/>`;
    }
  },
  {
    id: 'syringe', name: 'Jeringa graduada', category: 'volumetrico', w: 54, h: 175, hasLiquid: true, defaultLiquid: 50,
    render(p, uid) {
      const inner = 'M17,56 L17,138 L37,138 L37,56 Z';
      return `
        ${glassDefs(uid, inner)}
        ${liquidRect(uid, p.liquid, p.liquidColor, 16, 56, 22, 82)}
        <rect x="24" y="14" width="6" height="44" fill="#94a3b8" stroke="#1e293b" stroke-width="1.8"/>
        <rect x="14" y="10" width="26" height="6" rx="2" fill="#475569" stroke="#1e293b" stroke-width="1.8"/>
        <rect x="16" y="54" width="22" height="86" rx="2" fill="rgba(224,242,254,0.2)" stroke="#1e293b" stroke-width="2.2"/>
        <rect x="12" y="52" width="30" height="5" rx="2" fill="#cbd5e1" stroke="#1e293b" stroke-width="1.6"/>
        <line x1="27" y1="140" x2="27" y2="168" stroke="#475569" stroke-width="2"/>`;
    }
  },

  // ================= CALENTAMIENTO Y ENFRIAMIENTO NUEVO =================
  {
    id: 'heating_mantle', name: 'Manta de calentamiento', category: 'calor_frio', w: 135, h: 95, hasLiquid: false,
    render(p) {
      const c = p.accentColor || '#0284c7';
      return `
        <path d="M18,28 Q67.5,72 117,28 L124,80 L11,80 Z" fill="${c}" stroke="#1e293b" stroke-width="2.4" stroke-linejoin="round"/>
        <ellipse cx="67.5" cy="28" rx="49.5" ry="10" fill="#fed7aa" stroke="#ea580c" stroke-width="2.2"/>
        <circle cx="96" cy="62" r="7" fill="#f8fafc" stroke="#1e293b" stroke-width="1.8"/>
        <circle cx="34" cy="62" r="4.5" fill="#ef4444" stroke="#0f172a" stroke-width="1.4"/>`;
    }
  },
  {
    id: 'alcohol_lamp', name: 'Mechero de alcohol', category: 'calor_frio', w: 86, h: 120, hasFlame: true, defaultFlame: true,
    render(p) {
      const flame = p.flame !== false ? `
        <path d="M43,10 C32,26 32,42 43,48 C54,42 54,26 43,10 Z" fill="#f97316" fill-opacity="0.88" stroke="#ea580c" stroke-width="1.2"/>
        <path d="M43,22 C38,32 38,42 43,47 C48,42 48,32 43,22 Z" fill="#fef08a"/>` : '';
      return `
        ${flame}
        <rect x="37" y="48" width="12" height="10" rx="2" fill="#94a3b8" stroke="#1e293b" stroke-width="1.8"/>
        <path d="M26,58 L60,58 L70,104 Q70,110 62,110 L24,110 Q16,110 16,104 Z" fill="rgba(186,230,253,0.4)" stroke="#1e293b" stroke-width="2.4" stroke-linejoin="round"/>
        <path d="M22,82 L64,82 L67,104 L19,104 Z" fill="#38bdf8" fill-opacity="0.5"/>`;
    }
  },
  {
    id: 'oven', name: 'Estufa / Horno secado', category: 'calor_frio', w: 145, h: 130, hasLiquid: false,
    render() {
      return `
        <rect x="14" y="14" width="117" height="104" rx="8" fill="#e2e8f0" stroke="#1e293b" stroke-width="2.5"/>
        <rect x="26" y="26" width="93" height="58" rx="4" fill="#334155" stroke="#1e293b" stroke-width="2"/>
        <line x1="32" y1="48" x2="113" y2="48" stroke="#94a3b8" stroke-width="2"/>
        <line x1="32" y1="68" x2="113" y2="68" stroke="#94a3b8" stroke-width="2"/>
        <rect x="26" y="92" width="44" height="16" rx="3" fill="#0f172a"/>
        <text x="48" y="103" font-size="9" font-family="monospace" fill="#f97316" font-weight="800" text-anchor="middle">105°C</text>`;
    }
  },
  {
    id: 'muffle', name: 'Mufla (Alta Temp.)', category: 'calor_frio', w: 145, h: 130, hasLiquid: false,
    render() {
      return `
        <rect x="14" y="14" width="117" height="104" rx="6" fill="#475569" stroke="#0f172a" stroke-width="2.5"/>
        <rect x="30" y="28" width="85" height="52" rx="4" fill="#7c2d12" stroke="#1e293b" stroke-width="2.2"/>
        <rect x="44" y="38" width="57" height="32" rx="2" fill="#f97316" fill-opacity="0.75"/>
        <rect x="28" y="90" width="50" height="18" rx="3" fill="#0f172a"/>
        <text x="53" y="102" font-size="9" font-family="monospace" fill="#fbbf24" font-weight="800" text-anchor="middle">900°C</text>`;
    }
  },
  {
    id: 'ice_bath', name: 'Baño de hielo', category: 'calor_frio', w: 140, h: 88, hasLiquid: false,
    render() {
      return `
        <path d="M16,22 L124,22 L114,76 Q112,80 106,80 L34,80 Q28,80 26,76 Z" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.4" stroke-linejoin="round"/>
        <rect x="28" y="28" width="20" height="16" rx="3" transform="rotate(-12 38 36)" fill="#ffffff" stroke="#38bdf8" stroke-width="1.8"/>
        <rect x="58" y="30" width="22" height="16" rx="3" transform="rotate(10 69 38)" fill="#ffffff" stroke="#38bdf8" stroke-width="1.8"/>
        <rect x="88" y="27" width="20" height="16" rx="3" transform="rotate(-8 98 35)" fill="#ffffff" stroke="#38bdf8" stroke-width="1.8"/>
        <rect x="42" y="48" width="20" height="15" rx="3" transform="rotate(6 52 55)" fill="#ffffff" stroke="#38bdf8" stroke-width="1.8"/>
        <rect x="74" y="49" width="20" height="15" rx="3" transform="rotate(-14 84 56)" fill="#ffffff" stroke="#38bdf8" stroke-width="1.8"/>`;
    }
  },
  {
    id: 'chiller', name: 'Criostato / Baño frío', category: 'calor_frio', w: 150, h: 105, hasLiquid: false,
    render() {
      return `
        <rect x="14" y="14" width="122" height="80" rx="8" fill="#dbeafe" stroke="#1e293b" stroke-width="2.5"/>
        <rect x="26" y="22" width="98" height="30" rx="4" fill="#bae6fd" stroke="#0284c7" stroke-width="2"/>
        <rect x="26" y="62" width="52" height="20" rx="3" fill="#0f172a"/>
        <text x="52" y="75" font-size="9" font-family="monospace" fill="#38bdf8" font-weight="800" text-anchor="middle">-20.0°C</text>
        <text x="108" y="77" font-size="18" fill="#0284c7" font-weight="900" text-anchor="middle">❄</text>`;
    }
  },
  {
    id: 'condenser_allihn', name: 'Refrigerante de bolas', category: 'calor_frio', w: 66, h: 175, hasLiquid: false,
    render() {
      return `
        <rect x="18" y="24" width="30" height="126" rx="6" fill="rgba(186,230,253,0.45)" stroke="#1e293b" stroke-width="2.2"/>
        <circle cx="33" cy="48" r="9" fill="#e0f2fe" stroke="#1e293b" stroke-width="1.6"/>
        <circle cx="33" cy="74" r="9" fill="#e0f2fe" stroke="#1e293b" stroke-width="1.6"/>
        <circle cx="33" cy="100" r="9" fill="#e0f2fe" stroke="#1e293b" stroke-width="1.6"/>
        <circle cx="33" cy="126" r="9" fill="#e0f2fe" stroke="#1e293b" stroke-width="1.6"/>
        <line x1="33" y1="8" x2="33" y2="24" stroke="#1e293b" stroke-width="4"/>
        <line x1="33" y1="150" x2="33" y2="167" stroke="#1e293b" stroke-width="4"/>
        <line x1="6" y1="40" x2="18" y2="40" stroke="#1e293b" stroke-width="3"/>
        <line x1="48" y1="136" x2="60" y2="136" stroke="#1e293b" stroke-width="3"/>`;
    }
  },

  // ================= EQUIPOS INSTRUMENTALES =================
  {
    id: 'microcentrifuge', name: 'Microcentrífuga', category: 'instrumental', w: 135, h: 110, hasLiquid: false,
    render(p) {
      const c = p.accentColor || '#0284c7';
      return `
        <path d="M22,22 Q67.5,8 113,22 L122,48 L13,48 Z" fill="#e2e8f0" stroke="#1e293b" stroke-width="2.3" stroke-linejoin="round"/>
        <rect x="13" y="48" width="109" height="48" rx="6" fill="#f8fafc" stroke="#1e293b" stroke-width="2.4"/>
        <rect x="22" y="58" width="50" height="24" rx="3" fill="#0f172a"/>
        <text x="47" y="74" font-size="9" font-family="monospace" fill="#4ade80" font-weight="800" text-anchor="middle">14000 RPM</text>
        <circle cx="96" cy="70" r="10" fill="${c}" stroke="#1e293b" stroke-width="1.8"/>`;
    }
  },
  {
    id: 'vacuum_pump', name: 'Bomba de vacío', category: 'instrumental', w: 150, h: 105, hasLiquid: false,
    render(p) {
      const c = p.accentColor || '#334155';
      return `
        <rect x="14" y="34" width="76" height="52" rx="8" fill="${c}" stroke="#0f172a" stroke-width="2.4"/>
        <rect x="90" y="42" width="46" height="38" rx="4" fill="#cbd5e1" stroke="#1e293b" stroke-width="2.2"/>
        <circle cx="113" cy="24" r="14" fill="#f8fafc" stroke="#1e293b" stroke-width="2.2"/>
        <line x1="113" y1="24" x2="120" y2="16" stroke="#dc2626" stroke-width="2"/>
        <line x1="113" y1="38" x2="113" y2="42" stroke="#1e293b" stroke-width="3"/>`;
    }
  },
  {
    id: 'vortex', name: 'Agitador Vórtex', category: 'instrumental', w: 105, h: 95, hasLiquid: false,
    render(p) {
      const c = p.accentColor || '#0284c7';
      return `
        <ellipse cx="52.5" cy="22" rx="18" ry="8" fill="#1e293b"/>
        <rect x="46" y="28" width="13" height="10" fill="#64748b"/>
        <path d="M18,38 L87,38 L95,82 L10,82 Z" fill="${c}" stroke="#1e293b" stroke-width="2.4" stroke-linejoin="round"/>
        <circle cx="52.5" cy="62" r="9" fill="#f8fafc" stroke="#1e293b" stroke-width="2"/>`;
    }
  },
  {
    id: 'sonicator', name: 'Sonicador / Ultrasónico', category: 'instrumental', w: 155, h: 100, hasLiquid: true, defaultLiquid: 60,
    render(p, uid) {
      const inner = 'M20,18 L135,18 L135,54 L20,54 Z';
      return `
        ${glassDefs(uid, inner)}
        ${liquidRect(uid, p.liquid, p.liquidColor, 18, 18, 119, 36)}
        <rect x="14" y="16" width="127" height="72" rx="6" fill="none" stroke="#1e293b" stroke-width="2.5"/>
        <rect x="14" y="52" width="127" height="36" rx="4" fill="#e2e8f0" stroke="#1e293b" stroke-width="2.2"/>
        <rect x="26" y="61" width="46" height="18" rx="3" fill="#0f172a"/>
        <text x="49" y="73" font-size="8" font-family="monospace" fill="#38bdf8" font-weight="800" text-anchor="middle">40 kHz</text>`;
    }
  },
  {
    id: 'gc_system', name: 'Cromatógrafo de Gases (GC)', category: 'instrumental', w: 160, h: 125, hasLiquid: false,
    render() {
      return `
        <rect x="14" y="22" width="132" height="90" rx="6" fill="#f8fafc" stroke="#1e293b" stroke-width="2.5"/>
        <rect x="24" y="34" width="54" height="66" rx="4" fill="#e2e8f0" stroke="#1e293b" stroke-width="2"/>
        <rect x="86" y="34" width="48" height="28" rx="3" fill="#0f172a"/>
        <polyline points="90,56 98,56 102,42 106,56 114,56 118,46 122,56 130,56" fill="none" stroke="#38bdf8" stroke-width="1.8"/>
        <circle cx="96" cy="84" r="6" fill="#10b981" stroke="#0f172a" stroke-width="1.4"/>
        <circle cx="118" cy="84" r="6" fill="#f59e0b" stroke="#0f172a" stroke-width="1.4"/>`;
    }
  },
  {
    id: 'ftir', name: 'Espectrofotómetro FTIR', category: 'instrumental', w: 165, h: 110, hasLiquid: false,
    render() {
      return `
        <path d="M16,38 L149,38 L156,96 L9,96 Z" fill="#f1f5f9" stroke="#1e293b" stroke-width="2.5" stroke-linejoin="round"/>
        <rect x="28" y="20" width="46" height="18" rx="3" fill="#cbd5e1" stroke="#1e293b" stroke-width="2"/>
        <rect x="82" y="48" width="60" height="30" rx="4" fill="#0f172a"/>
        <polyline points="86,54 94,54 98,72 104,54 114,54 120,70 126,54 138,54" fill="none" stroke="#f472b6" stroke-width="1.8"/>`;
    }
  },
  {
    id: 'rotavap', name: 'Rotaevaporador', category: 'instrumental', w: 165, h: 175, hasLiquid: true, defaultLiquid: 45,
    render(p, uid) {
      const inner = 'M26,96 A24,24 0 1,0 60,118 Z';
      return `
        ${glassDefs(uid, inner)}
        ${liquidRect(uid, p.liquid, p.liquidColor, 16, 94, 52, 48)}
        <rect x="14" y="148" width="136" height="14" rx="3" fill="#334155" stroke="#0f172a" stroke-width="2.2"/>
        <rect x="78" y="24" width="10" height="124" fill="#94a3b8" stroke="#1e293b" stroke-width="2"/>
        <line x1="60" y1="88" x2="108" y2="42" stroke="#1e293b" stroke-width="6" stroke-linecap="round"/>
        <line x1="60" y1="88" x2="108" y2="42" stroke="#bae6fd" stroke-width="2.5" stroke-linecap="round"/>
        <circle cx="42" cy="112" r="24" fill="rgba(224,242,254,0.22)" stroke="#1e293b" stroke-width="2.3"/>
        <circle cx="122" cy="112" r="20" fill="rgba(224,242,254,0.22)" stroke="#1e293b" stroke-width="2.3"/>
        <line x1="112" y1="44" x2="122" y2="92" stroke="#1e293b" stroke-width="3"/>`;
    }
  },
  {
    id: 'spectro', name: 'Espectrofotómetro UV-Vis', category: 'instrumental', w: 170, h: 115, hasLiquid: false,
    render(p) {
      const c = p.accentColor || '#0284c7';
      return `
        <path d="M14,42 L156,42 L162,100 L8,100 Z" fill="#f1f5f9" stroke="#1e293b" stroke-width="2.5" stroke-linejoin="round"/>
        <rect x="20" y="18" width="58" height="24" rx="4" fill="#cbd5e1" stroke="#1e293b" stroke-width="2.2"/>
        <rect x="86" y="48" width="60" height="28" rx="4" fill="#0f172a" stroke="#475569" stroke-width="1.8"/>
        <text x="116" y="66" font-size="11" font-family="monospace" fill="#38bdf8" font-weight="800" text-anchor="middle">λ 540 nm</text>
        <rect x="24" y="54" width="44" height="12" rx="2" fill="${c}"/>
        <circle cx="96" cy="88" r="5" fill="#10b981" stroke="#0f172a" stroke-width="1.4"/>
        <circle cx="114" cy="88" r="5" fill="#cbd5e1" stroke="#0f172a" stroke-width="1.4"/>
        <circle cx="132" cy="88" r="5" fill="#cbd5e1" stroke="#0f172a" stroke-width="1.4"/>`;
    }
  },
  {
    id: 'phmeter', name: 'Potenciómetro (pH-metro)', category: 'instrumental', w: 145, h: 125, hasLiquid: false,
    render() {
      return `
        <path d="M18,34 L98,34 L106,110 L10,110 Z" fill="#e2e8f0" stroke="#1e293b" stroke-width="2.4" stroke-linejoin="round"/>
        <rect x="24" y="44" width="68" height="30" rx="4" fill="#0f172a" stroke="#475569" stroke-width="1.6"/>
        <text x="58" y="64" font-size="12" font-family="monospace" fill="#4ade80" font-weight="900" text-anchor="middle">pH 7.00</text>
        <path d="M98,46 Q128,46 128,72 L128,116" fill="none" stroke="#1e293b" stroke-width="2.8" stroke-linecap="round"/>
        <rect x="123" y="84" width="10" height="34" rx="3" fill="#bae6fd" stroke="#1e293b" stroke-width="1.8"/>`;
    }
  },
  {
    id: 'centrifuge', name: 'Centrífuga', category: 'instrumental', w: 145, h: 115, hasLiquid: false,
    render(p) {
      const c = p.accentColor || '#0284c7';
      return `
        <path d="M22,22 Q72.5,6 123,22 L134,54 L11,54 Z" fill="#cbd5e1" stroke="#1e293b" stroke-width="2.4" stroke-linejoin="round"/>
        <rect x="11" y="54" width="123" height="48" rx="6" fill="#f8fafc" stroke="#1e293b" stroke-width="2.4"/>
        <rect x="24" y="66" width="52" height="22" rx="3" fill="#0f172a"/>
        <text x="50" y="81" font-size="10" font-family="monospace" fill="#38bdf8" font-weight="800" text-anchor="middle">4000 RPM</text>
        <circle cx="98" cy="77" r="9" fill="${c}" stroke="#1e293b" stroke-width="1.8"/>
        <circle cx="118" cy="77" r="6" fill="#ef4444" stroke="#1e293b" stroke-width="1.6"/>`;
    }
  },
  {
    id: 'hplc', name: 'Cromatógrafo (HPLC)', category: 'instrumental', w: 145, h: 155, hasLiquid: false,
    render() {
      return `
        <rect x="22" y="10" width="101" height="28" rx="4" fill="#e2e8f0" stroke="#1e293b" stroke-width="2.2"/>
        <rect x="34" y="16" width="16" height="16" rx="2" fill="#bae6fd" stroke="#1e293b" stroke-width="1.4"/>
        <rect x="58" y="16" width="16" height="16" rx="2" fill="#fde68a" stroke="#1e293b" stroke-width="1.4"/>
        <rect x="18" y="42" width="109" height="32" rx="4" fill="#f8fafc" stroke="#1e293b" stroke-width="2.2"/>
        <rect x="18" y="78" width="109" height="32" rx="4" fill="#f1f5f9" stroke="#1e293b" stroke-width="2.2"/>
        <rect x="18" y="114" width="109" height="30" rx="4" fill="#334155" stroke="#1e293b" stroke-width="2.2"/>
        <rect x="28" y="50" width="42" height="16" rx="2" fill="#0f172a"/>
        <polyline points="32,62 40,62 44,53 48,62 56,62 60,55 64,62" fill="none" stroke="#4ade80" stroke-width="1.6"/>`;
    }
  },
  {
    id: 'hotplate', name: 'Plancha / Agitador', category: 'calor_frio', w: 150, h: 72, hasLiquid: false,
    render() {
      return `
        <rect x="18" y="8" width="114" height="10" rx="3" fill="#e2e8f0" stroke="#1e293b" stroke-width="2.2"/>
        <path d="M14,18 L136,18 L142,58 L8,58 Z" fill="#334155" stroke="#1e293b" stroke-width="2.4" stroke-linejoin="round"/>
        <rect x="20" y="28" width="44" height="18" rx="3" fill="#0f172a" stroke="#64748b" stroke-width="1.4"/>
        <text x="42" y="40" font-size="9" font-family="monospace" fill="#38bdf8" font-weight="700" text-anchor="middle">120°C</text>
        <circle cx="96" cy="38" r="8" fill="#cbd5e1" stroke="#1e293b" stroke-width="1.8"/>
        <circle cx="120" cy="38" r="8" fill="#cbd5e1" stroke="#1e293b" stroke-width="1.8"/>`;
    }
  },
  {
    id: 'balance', name: 'Balanza analítica', category: 'instrumental', w: 145, h: 105, hasLiquid: false,
    render() {
      return `
        <ellipse cx="72.5" cy="24" rx="44" ry="8" fill="#cbd5e1" stroke="#1e293b" stroke-width="2.2"/>
        <rect x="66" y="30" width="13" height="14" fill="#64748b" stroke="#1e293b" stroke-width="1.8"/>
        <path d="M18,44 L127,44 L136,92 L9,92 Z" fill="#f1f5f9" stroke="#1e293b" stroke-width="2.4" stroke-linejoin="round"/>
        <rect x="34" y="54" width="77" height="22" rx="4" fill="#0f172a" stroke="#475569" stroke-width="1.6"/>
        <text x="72.5" y="69" font-size="11" font-family="monospace" fill="#4ade80" font-weight="800" text-anchor="middle">0.0000 g</text>`;
    }
  },
  {
    id: 'waterbath', name: 'Baño María', category: 'calor_frio', w: 155, h: 95, hasLiquid: true, defaultLiquid: 60,
    render(p, uid) {
      const inner = 'M22,18 L133,18 L133,56 L22,56 Z';
      return `
        ${glassDefs(uid, inner)}
        ${liquidRect(uid, p.liquid, p.liquidColor, 20, 18, 115, 38)}
        <rect x="14" y="16" width="127" height="68" rx="6" fill="none" stroke="#1e293b" stroke-width="2.5"/>
        <rect x="14" y="52" width="127" height="32" rx="4" fill="#475569" stroke="#1e293b" stroke-width="2.2"/>
        <rect x="26" y="60" width="44" height="16" rx="3" fill="#0f172a"/>
        <text x="48" y="71" font-size="9" font-family="monospace" fill="#fbbf24" font-weight="800" text-anchor="middle">37.0°C</text>`;
    }
  },

  // ================= BIOLOGÍA =================
  {
    id: 'microscope', name: 'Microscopio óptico', category: 'biologia', w: 130, h: 185, hasLiquid: false,
    render(p) {
      const c = p.accentColor || '#0f172a';
      return `
        <rect x="24" y="162" width="82" height="14" rx="4" fill="#334155" stroke="#0f172a" stroke-width="2.4"/>
        <path d="M84,162 C108,136 108,72 82,46" fill="none" stroke="#475569" stroke-width="12" stroke-linecap="round"/>
        <rect x="50" y="16" width="14" height="34" rx="2" transform="rotate(-18 57 33)" fill="#1e293b"/>
        <rect x="52" y="42" width="24" height="52" rx="4" transform="rotate(-18 64 68)" fill="#f8fafc" stroke="${c}" stroke-width="2.4"/>
        <rect x="34" y="114" width="52" height="7" rx="2" fill="#1e293b"/>
        <circle cx="92" cy="118" r="9" fill="#cbd5e1" stroke="#1e293b" stroke-width="2"/>
        <ellipse cx="58" cy="144" rx="14" ry="5" fill="#fde047" stroke="#1e293b" stroke-width="1.8"/>`;
    }
  },
  {
    id: 'micropipette', name: 'Micropipeta', category: 'biologia', w: 46, h: 195, hasLiquid: false,
    render(p) {
      const c = p.accentColor || '#0284c7';
      return `
        <rect x="18" y="8" width="10" height="14" rx="2" fill="${c}" stroke="#1e293b" stroke-width="1.8"/>
        <path d="M14,22 L32,22 L30,108 L26,154 L24,185 L22,185 L20,154 L16,108 Z" fill="#f8fafc" stroke="#1e293b" stroke-width="2.2" stroke-linejoin="round"/>
        <rect x="16" y="28" width="14" height="30" rx="3" fill="${c}" fill-opacity="0.85"/>
        <polygon points="20,154 26,154 24,186 22,186" fill="#fde047" stroke="#1e293b" stroke-width="1.4"/>`;
    }
  },
  {
    id: 'petri', name: 'Caja de Petri / Cultivo', category: 'biologia', w: 110, h: 52, hasLiquid: true, defaultLiquid: 45,
    render(p, uid) {
      const inner = 'M14,18 L14,34 A41,8 0 0,0 96,34 L96,18 Z';
      return `
        ${glassDefs(uid, inner)}
        ${liquidRect(uid, p.liquid, p.liquidColor, 14, 18, 82, 24)}
        <ellipse cx="55" cy="18" rx="43" ry="8" fill="rgba(224,242,254,0.28)" stroke="#1e293b" stroke-width="2.2"/>
        <path d="M12,18 L12,34 A43,8 0 0,0 98,34 L98,18" fill="none" stroke="#1e293b" stroke-width="2.2"/>
        <circle cx="38" cy="24" r="2.5" fill="#fde047"/><circle cx="54" cy="22" r="3" fill="#fde047"/><circle cx="68" cy="25" r="2.2" fill="#fde047"/>`;
    }
  },
  {
    id: 'slide', name: 'Portaobjetos', category: 'biologia', w: 140, h: 54, hasLiquid: false,
    render(p) {
      const c = p.accentColor || '#ec4899';
      return `
        <rect x="10" y="14" width="120" height="28" rx="2" fill="rgba(224,242,254,0.45)" stroke="#1e293b" stroke-width="2.2"/>
        <rect x="52" y="16" width="36" height="24" fill="rgba(255,255,255,0.55)" stroke="#64748b" stroke-width="1.4"/>
        <circle cx="70" cy="28" r="6" fill="${c}" fill-opacity="0.7"/>`;
    }
  },
  {
    id: 'cell', name: 'Célula eucariota', category: 'biologia', w: 130, h: 110, hasLiquid: false,
    render(p) {
      const c = p.accentColor || '#a855f7';
      return `
        <path d="M24,48 C14,22 48,10 80,18 C116,26 122,68 100,88 C74,106 28,96 20,70 Z" fill="#fdf4ff" stroke="${c}" stroke-width="3"/>
        <circle cx="66" cy="54" r="18" fill="${c}" fill-opacity="0.35" stroke="${c}" stroke-width="2"/>
        <circle cx="68" cy="54" r="6" fill="${c}"/>
        <ellipse cx="38" cy="48" rx="8" ry="4" transform="rotate(-25 38 48)" fill="#f97316"/>
        <ellipse cx="92" cy="68" rx="9" ry="4.5" transform="rotate(20 92 68)" fill="#f97316"/>`;
    }
  },
  {
    id: 'bacteria', name: 'Bacteria (Bacilo)', category: 'biologia', w: 135, h: 66, hasLiquid: false,
    render(p) {
      const c = p.accentColor || '#16a34a';
      return `
        <path d="M22,33 Q8,22 2,33 Q10,44 22,33" fill="none" stroke="${c}" stroke-width="2.4" stroke-linecap="round"/>
        <rect x="24" y="16" width="84" height="34" rx="17" fill="#dcfce7" stroke="${c}" stroke-width="3"/>
        <path d="M40,33 Q52,24 64,33 T88,33" fill="none" stroke="${c}" stroke-width="2.4" stroke-linecap="round"/>`;
    }
  },
  {
    id: 'loop', name: 'Asa bacteriológica', category: 'biologia', w: 150, h: 36, hasLiquid: false,
    render(p) {
      const c = p.accentColor || '#0284c7';
      return `
        <rect x="8" y="13" width="68" height="10" rx="4" fill="${c}" stroke="#1e293b" stroke-width="1.8"/>
        <line x1="76" y1="18" x2="128" y2="18" stroke="#475569" stroke-width="2.4"/>
        <circle cx="135" cy="18" r="7" fill="none" stroke="#475569" stroke-width="2.2"/>`;
    }
  },

  // ================= FÍSICA =================
  {
    id: 'magnet', name: 'Imán de herradura', category: 'fisica', w: 96, h: 105, hasLiquid: false,
    render() {
      return `
        <path d="M22,16 L22,56 A26,26 0 0,0 74,56 L74,16" fill="none" stroke="#dc2626" stroke-width="16" stroke-linecap="butt"/>
        <path d="M22,16 L22,42" fill="none" stroke="#2563eb" stroke-width="16"/>
        <rect x="14" y="14" width="16" height="10" fill="#cbd5e1" stroke="#1e293b" stroke-width="1.4"/>
        <rect x="66" y="14" width="16" height="10" fill="#cbd5e1" stroke="#1e293b" stroke-width="1.4"/>
        <text x="22" y="34" font-size="10" font-weight="900" fill="#fff" text-anchor="middle">S</text>
        <text x="74" y="34" font-size="10" font-weight="900" fill="#fff" text-anchor="middle">N</text>`;
    }
  },
  {
    id: 'dynamometer', name: 'Dinamómetro', category: 'fisica', w: 54, h: 165, hasLiquid: false,
    render(p) {
      const c = p.accentColor || '#0284c7';
      return `
        <circle cx="27" cy="14" r="6" fill="none" stroke="#1e293b" stroke-width="2.5"/>
        <rect x="15" y="20" width="24" height="96" rx="4" fill="#f8fafc" stroke="${c}" stroke-width="2.4"/>
        <line x1="27" y1="28" x2="27" y2="108" stroke="#94a3b8" stroke-width="2" stroke-dasharray="3 3"/>
        <line x1="19" y1="74" x2="35" y2="74" stroke="#dc2626" stroke-width="2.5"/>
        <line x1="27" y1="116" x2="27" y2="138" stroke="#1e293b" stroke-width="2.4"/>
        <path d="M27,138 Q35,146 27,154 Q19,154 21,146" fill="none" stroke="#1e293b" stroke-width="2.4" stroke-linecap="round"/>`;
    }
  },
  {
    id: 'battery', name: 'Batería / Pila', category: 'fisica', w: 110, h: 64, hasLiquid: false,
    render(p) {
      const c = p.accentColor || '#1e293b';
      return `
        <rect x="16" y="16" width="76" height="34" rx="4" fill="#f8fafc" stroke="${c}" stroke-width="2.6"/>
        <rect x="16" y="16" width="24" height="34" rx="2" fill="#f59e0b" stroke="${c}" stroke-width="2"/>
        <rect x="92" y="25" width="8" height="16" rx="2" fill="${c}"/>
        <text x="28" y="37" font-size="13" font-weight="900" fill="#0f172a" text-anchor="middle">+</text>
        <text x="76" y="37" font-size="14" font-weight="900" fill="#0f172a" text-anchor="middle">−</text>`;
    }
  },
  {
    id: 'bulb', name: 'Bombilla / Foco', category: 'fisica', w: 74, h: 105, hasLiquid: false,
    render(p) {
      const c = p.accentColor || '#fde047';
      return `
        <circle cx="37" cy="38" r="24" fill="${c}" fill-opacity="0.7" stroke="#1e293b" stroke-width="2.4"/>
        <path d="M30,48 L30,34 Q37,26 44,34 L44,48" fill="none" stroke="#1e293b" stroke-width="1.8"/>
        <rect x="27" y="61" width="20" height="22" rx="3" fill="#94a3b8" stroke="#1e293b" stroke-width="2.2"/>
        <path d="M31,83 L43,83 L40,91 L34,91 Z" fill="#334155"/>`;
    }
  },
  {
    id: 'resistor', name: 'Resistencia eléctrica', category: 'fisica', w: 120, h: 48, hasLiquid: false,
    render(p) {
      const c = p.accentColor || '#0f172a';
      return `
        <line x1="8" y1="24" x2="26" y2="24" stroke="${c}" stroke-width="3" stroke-linecap="round"/>
        <polyline points="26,24 34,10 46,38 58,10 70,38 82,10 92,24" fill="none" stroke="${c}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
        <line x1="92" y1="24" x2="112" y2="24" stroke="${c}" stroke-width="3" stroke-linecap="round"/>`;
    }
  },
  {
    id: 'multimeter', name: 'Multímetro digital', category: 'fisica', w: 96, h: 140, hasLiquid: false,
    render(p) {
      const c = p.accentColor || '#eab308';
      return `
        <rect x="14" y="10" width="68" height="120" rx="10" fill="${c}" stroke="#1e293b" stroke-width="2.5"/>
        <rect x="24" y="20" width="48" height="26" rx="3" fill="#cbd5e1" stroke="#1e293b" stroke-width="1.6"/>
        <text x="48" y="38" font-size="11" font-family="monospace" font-weight="900" fill="#0f172a" text-anchor="middle">12.0 V</text>
        <circle cx="48" cy="74" r="16" fill="#334155" stroke="#0f172a" stroke-width="2"/>
        <line x1="48" y1="74" x2="58" y2="64" stroke="#f8fafc" stroke-width="2.5" stroke-linecap="round"/>
        <circle cx="32" cy="110" r="5" fill="#dc2626" stroke="#0f172a" stroke-width="1.5"/>
        <circle cx="64" cy="110" r="5" fill="#0f172a"/>`;
    }
  },
  {
    id: 'prism', name: 'Prisma óptico', category: 'fisica', w: 120, h: 100, hasLiquid: false,
    render() {
      return `
        <line x1="8" y1="62" x2="44" y2="50" stroke="#0f172a" stroke-width="2.5"/>
        <polygon points="60,14 20,84 100,84" fill="rgba(186,230,253,0.45)" stroke="#1e293b" stroke-width="2.5" stroke-linejoin="round"/>
        <line x1="78" y1="48" x2="112" y2="42" stroke="#ef4444" stroke-width="2.2"/>
        <line x1="80" y1="53" x2="112" y2="54" stroke="#22c55e" stroke-width="2.2"/>
        <line x1="82" y1="58" x2="112" y2="66" stroke="#3b82f6" stroke-width="2.2"/>`;
    }
  },
  {
    id: 'pendulum', name: 'Péndulo simple', category: 'fisica', w: 110, h: 145, hasLiquid: false,
    render(p) {
      const c = p.accentColor || '#0284c7';
      return `
        <line x1="16" y1="14" x2="94" y2="14" stroke="#1e293b" stroke-width="4" stroke-linecap="round"/>
        <line x1="55" y1="14" x2="82" y2="114" stroke="#475569" stroke-width="2.2"/>
        <line x1="55" y1="14" x2="55" y2="122" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4 3"/>
        <circle cx="84" cy="120" r="14" fill="${c}" stroke="#1e293b" stroke-width="2.4"/>`;
    }
  },

  // ================= MOLÉCULAS BÁSICAS =================
  {
    id: 'mol_h2o', name: 'Agua (H₂O)', category: 'moleculas', w: 110, h: 85, hasLiquid: false,
    render() {
      return `
        <line x1="55" y1="30" x2="26" y2="58" stroke="#334155" stroke-width="5" stroke-linecap="round"/>
        <line x1="55" y1="30" x2="84" y2="58" stroke="#334155" stroke-width="5" stroke-linecap="round"/>
        <circle cx="55" cy="30" r="18" fill="#ef4444" stroke="#1e293b" stroke-width="2.2"/>
        <circle cx="24" cy="60" r="12" fill="#f8fafc" stroke="#1e293b" stroke-width="2.2"/>
        <circle cx="86" cy="60" r="12" fill="#f8fafc" stroke="#1e293b" stroke-width="2.2"/>
        <text x="55" y="34" font-size="11" font-weight="900" fill="#fff" text-anchor="middle">O</text>
        <text x="24" y="64" font-size="10" font-weight="900" fill="#0f172a" text-anchor="middle">H</text>
        <text x="86" y="64" font-size="10" font-weight="900" fill="#0f172a" text-anchor="middle">H</text>`;
    }
  },
  {
    id: 'mol_co2', name: 'Dióxido de carbono (CO₂)', category: 'moleculas', w: 140, h: 64, hasLiquid: false,
    render() {
      return `
        <line x1="28" y1="29" x2="70" y2="29" stroke="#334155" stroke-width="3"/><line x1="28" y1="35" x2="70" y2="35" stroke="#334155" stroke-width="3"/>
        <line x1="70" y1="29" x2="112" y2="29" stroke="#334155" stroke-width="3"/><line x1="70" y1="35" x2="112" y2="35" stroke="#334155" stroke-width="3"/>
        <circle cx="70" cy="32" r="16" fill="#334155" stroke="#0f172a" stroke-width="2.2"/>
        <circle cx="26" cy="32" r="15" fill="#ef4444" stroke="#0f172a" stroke-width="2.2"/>
        <circle cx="114" cy="32" r="15" fill="#ef4444" stroke="#0f172a" stroke-width="2.2"/>
        <text x="70" y="36" font-size="11" font-weight="900" fill="#fff" text-anchor="middle">C</text>
        <text x="26" y="36" font-size="11" font-weight="900" fill="#fff" text-anchor="middle">O</text>
        <text x="114" y="36" font-size="11" font-weight="900" fill="#fff" text-anchor="middle">O</text>`;
    }
  },
  {
    id: 'mol_ch4', name: 'Metano (CH₄)', category: 'moleculas', w: 110, h: 110, hasLiquid: false,
    render() {
      return `
        <line x1="55" y1="55" x2="55" y2="20" stroke="#334155" stroke-width="4"/>
        <line x1="55" y1="55" x2="55" y2="90" stroke="#334155" stroke-width="4"/>
        <line x1="55" y1="55" x2="20" y2="55" stroke="#334155" stroke-width="4"/>
        <line x1="55" y1="55" x2="90" y2="55" stroke="#334155" stroke-width="4"/>
        <circle cx="55" cy="55" r="16" fill="#334155" stroke="#0f172a" stroke-width="2.2"/>
        <circle cx="55" cy="20" r="11" fill="#f8fafc" stroke="#0f172a" stroke-width="2"/>
        <circle cx="55" cy="90" r="11" fill="#f8fafc" stroke="#0f172a" stroke-width="2"/>
        <circle cx="20" cy="55" r="11" fill="#f8fafc" stroke="#0f172a" stroke-width="2"/>
        <circle cx="90" cy="55" r="11" fill="#f8fafc" stroke="#0f172a" stroke-width="2"/>
        <text x="55" y="59" font-size="11" font-weight="900" fill="#fff" text-anchor="middle">C</text>`;
    }
  },
  {
    id: 'mol_benzene', name: 'Anillo Benceno (C₆H₆)', category: 'moleculas', w: 100, h: 106, hasLiquid: false,
    render(p) {
      const c = p.accentColor || '#0f172a';
      return `
        <polygon points="50,12 84,31 84,71 50,90 16,71 16,31" fill="none" stroke="${c}" stroke-width="3.2" stroke-linejoin="round"/>
        <circle cx="50" cy="51" r="21" fill="none" stroke="${c}" stroke-width="2.4"/>`;
    }
  },
  {
    id: 'mol_nh3', name: 'Amoníaco (NH₃)', category: 'moleculas', w: 110, h: 95, hasLiquid: false,
    render() {
      return `
        <line x1="55" y1="32" x2="24" y2="66" stroke="#334155" stroke-width="4.5"/>
        <line x1="55" y1="32" x2="55" y2="74" stroke="#334155" stroke-width="4.5"/>
        <line x1="55" y1="32" x2="86" y2="66" stroke="#334155" stroke-width="4.5"/>
        <circle cx="55" cy="32" r="17" fill="#2563eb" stroke="#0f172a" stroke-width="2.2"/>
        <circle cx="24" cy="68" r="11" fill="#f8fafc" stroke="#0f172a" stroke-width="2"/>
        <circle cx="55" cy="76" r="11" fill="#f8fafc" stroke="#0f172a" stroke-width="2"/>
        <circle cx="86" cy="68" r="11" fill="#f8fafc" stroke="#0f172a" stroke-width="2"/>
        <text x="55" y="36" font-size="11" font-weight="900" fill="#fff" text-anchor="middle">N</text>`;
    }
  },

  // ================= FLECHAS Y ANOTACIONES =================
  {
    id: 'label', name: 'Etiqueta de texto', category: 'anotaciones', w: 140, h: 38, isText: true, defaultText: 'HCl 0.1 M',
    render(p) {
      const txt = (p.text || 'Etiqueta').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
      return `<text x="70" y="24" font-size="${p.fontSize || 16}" font-family="system-ui, sans-serif" font-weight="800" fill="${p.textColor || '#0f172a'}" text-anchor="middle">${txt}</text>`;
    }
  },
  {
    id: 'arrow', name: 'Flecha recta', category: 'anotaciones', w: 100, h: 34, isText: true,
    render(p) {
      const c = p.textColor || '#0f172a';
      return `<line x1="8" y1="17" x2="80" y2="17" stroke="${c}" stroke-width="3.2" stroke-linecap="round"/><polygon points="78,9 94,17 78,25" fill="${c}"/>`;
    }
  },
  {
    id: 'arrow_eq', name: 'Flecha equilibrio (⇌)', category: 'anotaciones', w: 105, h: 40, isText: true,
    render(p) {
      const c = p.textColor || '#0f172a';
      return `
        <line x1="12" y1="14" x2="88" y2="14" stroke="${c}" stroke-width="2.6" stroke-linecap="round"/>
        <polyline points="78,8 90,14" fill="none" stroke="${c}" stroke-width="2.6" stroke-linecap="round"/>
        <line x1="16" y1="26" x2="92" y2="26" stroke="${c}" stroke-width="2.6" stroke-linecap="round"/>
        <polyline points="14,26 26,32" fill="none" stroke="${c}" stroke-width="2.6" stroke-linecap="round"/>`;
    }
  },
  {
    id: 'arrow_bidir', name: 'Flecha doble (↔)', category: 'anotaciones', w: 105, h: 34, isText: true,
    render(p) {
      const c = p.textColor || '#0f172a';
      return `
        <line x1="20" y1="17" x2="85" y2="17" stroke="${c}" stroke-width="3" stroke-linecap="round"/>
        <polygon points="22,9 6,17 22,25" fill="${c}"/>
        <polygon points="83,9 99,17 83,25" fill="${c}"/>`;
    }
  },
  {
    id: 'arrow_curved', name: 'Flecha curva', category: 'anotaciones', w: 96, h: 64, isText: true,
    render(p) {
      const c = p.textColor || '#0f172a';
      return `
        <path d="M14,50 Q48,8 80,44" fill="none" stroke="${c}" stroke-width="3" stroke-linecap="round"/>
        <polygon points="72,46 86,50 83,35" fill="${c}"/>`;
    }
  },
  {
    id: 'arrow_dashed', name: 'Flecha punteada', category: 'anotaciones', w: 100, h: 34, isText: true,
    render(p) {
      const c = p.textColor || '#0f172a';
      return `<line x1="8" y1="17" x2="78" y2="17" stroke="${c}" stroke-width="3" stroke-dasharray="6 5" stroke-linecap="round"/><polygon points="76,9 94,17 76,25" fill="${c}"/>`;
    }
  },
  {
    id: 'heatdelta', name: 'Símbolo Calor (Δ)', category: 'anotaciones', w: 54, h: 46, isText: true, defaultText: 'Δ',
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
  circuito: {
    name: 'Circuito Eléctrico Básico',
    items: [
      { type: 'battery', x: 210, y: 220, scale: 1.0, rotation: 0 },
      { type: 'resistor', x: 350, y: 140, scale: 1.0, rotation: 0 },
      { type: 'bulb', x: 490, y: 205, scale: 1.0, rotation: 0 },
      { type: 'arrow', x: 330, y: 235, scale: 0.9, rotation: 0, textColor: '#dc2626' },
      { type: 'label', x: 345, y: 110, scale: 1, rotation: 0, text: 'R = 100 Ω', fontSize: 15, textColor: '#0f172a' }
    ]
  },
  destilacion: {
    name: 'Destilación Simple',
    items: [
      { type: 'bunsen', x: 185, y: 275, scale: 0.85, rotation: 0, flame: true },
      { type: 'roundflask', x: 175, y: 165, scale: 1.0, rotation: 0, liquid: 55, liquidColor: '#eab308' },
      { type: 'thermometer', x: 211, y: 48, scale: 0.8, rotation: 0 },
      { type: 'condenser', x: 255, y: 170, scale: 1.05, rotation: 16 },
      { type: 'erlenmeyer', x: 420, y: 235, scale: 0.95, rotation: 0, liquid: 30, liquidColor: '#bae6fd' },
      { type: 'label', x: 325, y: 145, scale: 1, rotation: 0, text: 'Condensador', fontSize: 14, textColor: '#0284c7' }
    ]
  },
  filtracion_vacio: {
    name: 'Filtración al Vacío',
    items: [
      { type: 'kitasato', x: 220, y: 240, scale: 1.05, rotation: 0, liquid: 40, liquidColor: '#bae6fd' },
      { type: 'buchner_funnel', x: 230, y: 135, scale: 0.95, rotation: 0 },
      { type: 'vacuum_pump', x: 455, y: 270, scale: 1.0, rotation: 0 },
      { type: 'connector', x1: 322, y1: 280, x2: 470, y2: 330, accentColor: '#334155' },
      { type: 'label', x: 185, y: 110, scale: 1, rotation: 0, text: 'Embudo Büchner', fontSize: 13, textColor: '#0f172a' },
      { type: 'label', x: 460, y: 245, scale: 1, rotation: 0, text: 'Bomba de vacío', fontSize: 13, textColor: '#0284c7' }
    ]
  },
  prep_hplc: {
    name: 'Preparación Muestra HPLC',
    items: [
      { type: 'eppendorf', x: 145, y: 210, scale: 1.0, rotation: 0, liquid: 60, liquidColor: '#ec4899' },
      { type: 'arrow', x: 220, y: 255, scale: 0.85, rotation: 0, textColor: '#0f172a' },
      { type: 'syringe', x: 335, y: 135, scale: 0.85, rotation: 0, liquid: 55, liquidColor: '#ec4899' },
      { type: 'hplc_filter', x: 321, y: 280, scale: 1.0, rotation: 0, accentColor: '#0284c7' },
      { type: 'hplc_vial', x: 335, y: 365, scale: 1.0, rotation: 0, liquid: 50, liquidColor: '#ec4899' },
      { type: 'arrow', x: 415, y: 295, scale: 0.85, rotation: 0, textColor: '#0284c7' },
      { type: 'hplc', x: 525, y: 210, scale: 1.05, rotation: 0 },
      { type: 'label', x: 405, y: 265, scale: 1, rotation: 0, text: '0.22 µm', fontSize: 13, textColor: '#0284c7' }
    ]
  },
  extraccion: {
    name: 'Extracción Líquido-Líquido',
    items: [
      { type: 'stand', x: 245, y: 135, scale: 1.15, rotation: 0 },
      { type: 'sepfunnel', x: 342, y: 145, scale: 1.0, rotation: 0, liquid: 55, liquidColor: '#eab308' },
      { type: 'erlenmeyer', x: 328, y: 325, scale: 0.95, rotation: 0, liquid: 30, liquidColor: '#bae6fd' },
      { type: 'label', x: 435, y: 205, scale: 1, rotation: 0, text: 'Fase orgánica', fontSize: 13, textColor: '#ca8a04' },
      { type: 'label', x: 435, y: 380, scale: 1, rotation: 0, text: 'Fase acuosa', fontSize: 13, textColor: '#0284c7' }
    ]
  }
};
