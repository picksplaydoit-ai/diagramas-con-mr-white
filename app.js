// Motor del editor SVG — Diagramas con Mr. White
(function () {
  const STORAGE_KEY = 'mr_white_diagram_v2';
  const svg = document.getElementById('lab-svg');
  const titleLayer = document.getElementById('title-layer');
  const itemsLayer = document.getElementById('items-layer');
  const selectionLayer = document.getElementById('selection-layer');
  const gridLayer = document.getElementById('grid-layer');

  let state = {
    items: [],
    selectedId: null,
    selectedIds: [],
    showGrid: true,
    snapGrid: true,
    zoom: 1,
    practiceTitle: '',
    practiceAuthor: '',
    nextUid: 1
  };
  let history = [];
  let redoStack = [];
  let activeCategory = 'all';
  let searchQuery = '';
  let dragInfo = null;
  let marqueeInfo = null;
  let longPressTimer = null;
  let pipeMode = false;
  let pipeStart = null;
  let multiMode = false;

  function equipById(id) {
    return window.LAB_EQUIPMENT.find(e => e.id === id);
  }

  function setMobileView(view) {
    const ws = document.getElementById('workspace');
    if (ws) ws.setAttribute('data-mobile-view', view);
    document.querySelectorAll('.mobile-tab-btn').forEach(b => {
      b.classList.toggle('is-active', b.dataset.view === view);
    });
  }

  function applyZoom() {
    const z = state.zoom || 1;
    svg.style.width = Math.round(820 * z) + 'px';
    svg.style.height = Math.round(540 * z) + 'px';
    const lbl = document.getElementById('zoom-label');
    if (lbl) lbl.innerText = Math.round(z * 100) + '%';
  }

  function snapshot() {
    history.push(JSON.stringify(state.items));
    if (history.length > 40) history.shift();
    redoStack = [];
  }

  function undo() {
    if (!history.length) return;
    redoStack.push(JSON.stringify(state.items));
    state.items = JSON.parse(history.pop());
    state.selectedIds = state.selectedIds.filter(id => state.items.some(i => i.uid === id));
    state.selectedId = state.selectedIds[0] || null;
    renderAll();
  }

  function redo() {
    if (!redoStack.length) return;
    history.push(JSON.stringify(state.items));
    state.items = JSON.parse(redoStack.pop());
    state.selectedIds = state.selectedIds.filter(id => state.items.some(i => i.uid === id));
    state.selectedId = state.selectedIds[0] || null;
    renderAll();
  }

  function saveLocal() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        items: state.items,
        nextUid: state.nextUid,
        practiceTitle: state.practiceTitle,
        practiceAuthor: state.practiceAuthor
      }));
    } catch (e) {}
  }

  function loadLocal() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return false;
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed.items) && parsed.items.length > 0) {
        state.items = parsed.items;
        state.nextUid = parsed.nextUid || (parsed.items.length + 1);
        state.practiceTitle = parsed.practiceTitle || '';
        state.practiceAuthor = parsed.practiceAuthor || '';
        document.getElementById('inp-practice-title').value = state.practiceTitle;
        document.getElementById('inp-practice-author').value = state.practiceAuthor;
        return true;
      }
    } catch (e) {}
    return false;
  }

  function addItem(typeId, opts = {}) {
    const def = equipById(typeId);
    if (!def) return;
    snapshot();
    const uid = state.nextUid++;
    const item = {
      uid,
      type: typeId,
      x: opts.x !== undefined ? opts.x : 340 + ((uid * 17) % 80),
      y: opts.y !== undefined ? opts.y : 180 + ((uid * 13) % 80),
      scale: opts.scale || 1,
      rotation: opts.rotation || 0,
      flipX: !!opts.flipX,
      locked: false,
      liquid: opts.liquid !== undefined ? opts.liquid : (def.defaultLiquid || 0),
      liquidColor: opts.liquidColor || '#bae6fd',
      accentColor: opts.accentColor || '',
      flame: opts.flame !== undefined ? opts.flame : (def.defaultFlame !== false),
      text: opts.text !== undefined ? opts.text : (def.defaultText || ''),
      fontSize: opts.fontSize || 16,
      textColor: opts.textColor || '#0f172a'
    };
    state.items.push(item);
    state.selectedId = uid;
    state.selectedIds = [uid];
    renderAll();
    if (window.innerWidth <= 960) setMobileView('canvas');
  }

  function addConnector(x1, y1, x2, y2, accentColor = '#334155') {
    snapshot();
    const uid = state.nextUid++;
    const item = {
      uid,
      type: 'connector',
      x1, y1, x2, y2,
      locked: false,
      accentColor
    };
    state.items.push(item);
    state.selectedId = uid;
    state.selectedIds = [uid];
    renderAll();
  }

  function loadTemplate(key) {
    const tpl = window.LAB_TEMPLATES[key];
    if (!tpl) return;
    snapshot();
    state.items = [];
    state.selectedId = null;
    state.selectedIds = [];
    tpl.items.forEach(t => {
      if (t.type === 'connector') {
        state.items.push({
          uid: state.nextUid++,
          type: 'connector',
          x1: t.x1, y1: t.y1, x2: t.x2, y2: t.y2,
          locked: false,
          accentColor: t.accentColor || '#334155'
        });
        return;
      }
      const def = equipById(t.type);
      if (!def) return;
      state.items.push({
        uid: state.nextUid++,
        type: t.type,
        x: t.x,
        y: t.y,
        scale: t.scale || 1,
        rotation: t.rotation || 0,
        flipX: !!t.flipX,
        locked: false,
        liquid: t.liquid !== undefined ? t.liquid : (def.defaultLiquid || 0),
        liquidColor: t.liquidColor || '#bae6fd',
        accentColor: t.accentColor || '',
        flame: t.flame !== undefined ? t.flame : true,
        text: t.text || def.defaultText || '',
        fontSize: t.fontSize || 16,
        textColor: t.textColor || '#0f172a'
      });
    });
    renderAll();
  }

  function deleteSelected() {
    if (!state.selectedIds.length) return;
    snapshot();
    const delSet = new Set(state.selectedIds);
    state.items = state.items.filter(i => !delSet.has(i.uid));
    state.selectedId = null;
    state.selectedIds = [];
    renderAll();
  }

  function duplicateSelected() {
    const src = state.items.find(i => i.uid === state.selectedId);
    if (!src) return;
    snapshot();
    const copy = src.type === 'connector'
      ? { ...src, uid: state.nextUid++, x1: src.x1 + 20, y1: src.y1 + 20, x2: src.x2 + 20, y2: src.y2 + 20, locked: false }
      : { ...src, uid: state.nextUid++, x: src.x + 24, y: src.y + 24, locked: false };
    state.items.push(copy);
    state.selectedId = copy.uid;
    state.selectedIds = [copy.uid];
    renderAll();
  }

  function moveLayer(dir) {
    const idx = state.items.findIndex(i => i.uid === state.selectedId);
    if (idx === -1) return;
    const newIdx = idx + dir;
    if (newIdx < 0 || newIdx >= state.items.length) return;
    snapshot();
    const [moved] = state.items.splice(idx, 1);
    state.items.splice(newIdx, 0, moved);
    renderAll();
  }

  function clearCanvas() {
    if (!state.items.length) return;
    snapshot();
    state.items = [];
    state.selectedId = null;
    state.selectedIds = [];
    renderAll();
  }

  function selectAllItems() {
    if (!state.items.length) return;
    state.selectedIds = state.items.map(i => i.uid);
    state.selectedId = state.selectedIds[0];
    renderSelection();
    renderInspector();
    if (window.innerWidth <= 960) setMobileView('canvas');
  }

  function getSvgPoint(clientX, clientY) {
    const rect = svg.getBoundingClientRect();
    const vb = svg.viewBox.baseVal;
    return {
      x: ((clientX - rect.left) / rect.width) * vb.width,
      y: ((clientY - rect.top) / rect.height) * vb.height
    };
  }

  function renderTitleLayer() {
    titleLayer.innerHTML = '';
    const t = (state.practiceTitle || '').trim();
    const a = (state.practiceAuthor || '').trim();
    if (!t && !a) return;
    const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    let markup = `<rect x="16" y="10" width="788" height="${t && a ? 44 : 28}" rx="6" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>`;
    if (t) markup += `<text x="28" y="29" font-size="14" font-family="system-ui, sans-serif" font-weight="800" fill="#0f172a">${esc(t)}</text>`;
    if (a) markup += `<text x="28" y="${t ? 46 : 29}" font-size="11" font-family="system-ui, sans-serif" font-weight="700" fill="#475569">Alumno: ${esc(a)}</text>`;
    titleLayer.innerHTML = markup;
  }

  function renderConnectorPath(item) {
    const dx = Math.abs(item.x2 - item.x1);
    const sag = Math.max(24, dx * 0.28);
    const d = `M${item.x1},${item.y1} C${item.x1},${item.y1 + sag} ${item.x2},${item.y2 + sag} ${item.x2},${item.y2}`;
    const c = item.accentColor || '#334155';
    return `
      <path d="${d}" fill="none" stroke="${c}" stroke-width="7" stroke-linecap="round"/>
      <path d="${d}" fill="none" stroke="#e2e8f0" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="${item.x1}" cy="${item.y1}" r="4.5" fill="${c}"/>
      <circle cx="${item.x2}" cy="${item.y2}" r="4.5" fill="${c}"/>
    `;
  }

  function renderCanvas() {
    gridLayer.style.display = state.showGrid ? 'block' : 'none';
    renderTitleLayer();
    itemsLayer.innerHTML = '';
    selectionLayer.innerHTML = '';

    state.items.forEach(item => {
      const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
      g.setAttribute('class', 'lab-item-group');
      g.setAttribute('data-uid', item.uid);

      if (item.type === 'connector') {
        g.innerHTML = renderConnectorPath(item);
      } else {
        const def = equipById(item.type);
        if (!def) return;
        const cx = def.w / 2;
        const cy = def.h / 2;
        const sx = item.flipX ? -item.scale : item.scale;
        const sy = item.scale;
        g.setAttribute(
          'transform',
          `translate(${item.x}, ${item.y}) translate(${cx * item.scale}, ${cy * item.scale}) rotate(${item.rotation}) scale(${sx}, ${sy}) translate(${-cx}, ${-cy})`
        );
        g.innerHTML = def.render(item, item.uid);
      }

      g.addEventListener('pointerdown', (e) => {
        if (pipeMode) return;
        e.stopPropagation();
        if (e.shiftKey || multiMode) {
          if (state.selectedIds.includes(item.uid)) {
            if (state.selectedIds.length > 1) {
              state.selectedIds = state.selectedIds.filter(id => id !== item.uid);
              state.selectedId = state.selectedIds[0];
            }
          } else {
            state.selectedIds.push(item.uid);
            state.selectedId = item.uid;
          }
        } else {
          if (!state.selectedIds.includes(item.uid)) {
            state.selectedIds = [item.uid];
          }
          state.selectedId = item.uid;
        }

        const pt = getSvgPoint(e.clientX, e.clientY);
        const origins = {};
        state.selectedIds.forEach(id => {
          const it = state.items.find(x => x.uid === id);
          if (it && !it.locked) {
            origins[id] = it.type === 'connector'
              ? { x1: it.x1, y1: it.y1, x2: it.x2, y2: it.y2 }
              : { x: it.x, y: it.y };
          }
        });
        dragInfo = { startX: pt.x, startY: pt.y, origins, moved: false };
        if (e.pointerType === 'touch') {
          clearTimeout(longPressTimer);
          longPressTimer = setTimeout(() => {
            if (dragInfo && !dragInfo.moved && !state.selectedIds.includes(item.uid)) {
              state.selectedIds.push(item.uid);
              state.selectedId = item.uid;
              renderSelection();
              renderInspector();
            }
          }, 380);
        }
        renderSelection();
        renderInspector();
      });

      itemsLayer.appendChild(g);
    });

    renderSelection();
  }

  function renderSelection() {
    selectionLayer.innerHTML = '';
    state.selectedIds.forEach(id => {
      const item = state.items.find(i => i.uid === id);
      if (!item) return;
      if (item.type === 'connector') {
        const minX = Math.min(item.x1, item.x2) - 8;
        const minY = Math.min(item.y1, item.y2) - 8;
        const w = Math.abs(item.x2 - item.x1) + 16;
        const h = Math.abs(item.y2 - item.y1) + 32;
        const rect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
        rect.setAttribute('class', 'selection-box');
        rect.setAttribute('x', minX);
        rect.setAttribute('y', minY);
        rect.setAttribute('width', w);
        rect.setAttribute('height', h);
        rect.setAttribute('rx', 6);
        if (item.locked) rect.setAttribute('stroke', '#f59e0b');
        selectionLayer.appendChild(rect);
        return;
      }
      const def = equipById(item.type);
      if (!def) return;
      const w = def.w * item.scale;
      const h = def.h * item.scale;
      const cx = item.x + w / 2;
      const cy = item.y + h / 2;
      const rect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
      rect.setAttribute('class', 'selection-box');
      rect.setAttribute('x', item.x - 4);
      rect.setAttribute('y', item.y - 4);
      rect.setAttribute('width', w + 8);
      rect.setAttribute('height', h + 8);
      rect.setAttribute('rx', 6);
      rect.setAttribute('transform', `rotate(${item.rotation}, ${cx}, ${cy})`);
      if (item.locked) rect.setAttribute('stroke', '#f59e0b');
      selectionLayer.appendChild(rect);
    });
    if (marqueeInfo) {
      const mx = Math.min(marqueeInfo.startX, marqueeInfo.curX);
      const my = Math.min(marqueeInfo.startY, marqueeInfo.curY);
      const mw = Math.abs(marqueeInfo.curX - marqueeInfo.startX);
      const mh = Math.abs(marqueeInfo.curY - marqueeInfo.startY);
      const mRect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
      mRect.setAttribute('class', 'marquee-box');
      mRect.setAttribute('x', mx);
      mRect.setAttribute('y', my);
      mRect.setAttribute('width', mw);
      mRect.setAttribute('height', mh);
      selectionLayer.appendChild(mRect);
    }
    updateMobileQuickbar();
  }

  function getItemBounds(item) {
    if (item.type === 'connector') {
      return {
        x1: Math.min(item.x1, item.x2),
        y1: Math.min(item.y1, item.y2),
        x2: Math.max(item.x1, item.x2),
        y2: Math.max(item.y1, item.y2) + 20
      };
    }
    const def = equipById(item.type);
    const w = (def ? def.w : 80) * (item.scale || 1);
    const h = (def ? def.h : 80) * (item.scale || 1);
    return { x1: item.x, y1: item.y, x2: item.x + w, y2: item.y + h };
  }

  function updateMobileQuickbar() {
    const qb = document.getElementById('mobile-quickbar');
    if (qb) qb.classList.toggle('is-visible', state.selectedIds.length > 0);
  }

  function renderLibrary() {
    const catsEl = document.getElementById('cat-pills');
    catsEl.innerHTML = '';
    window.LAB_CATEGORIES.forEach(c => {
      const btn = document.createElement('button');
      btn.className = `cat-pill ${activeCategory === c.id ? 'is-active' : ''}`;
      btn.innerText = c.label;
      btn.onclick = () => { activeCategory = c.id; renderLibrary(); };
      catsEl.appendChild(btn);
    });

    const gridEl = document.getElementById('equip-grid');
    gridEl.innerHTML = '';
    const q = searchQuery.trim().toLowerCase();
    window.LAB_EQUIPMENT.filter(e => {
      const matchCat = activeCategory === 'all' || e.category === activeCategory;
      const matchSearch = !q || e.name.toLowerCase().includes(q);
      return matchCat && matchSearch;
    }).forEach(e => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'equip-card';
      card.onclick = () => addItem(e.id);
      const previewProps = {
        liquid: e.defaultLiquid || 0,
        liquidColor: '#bae6fd',
        flame: true,
        text: e.defaultText || 'HCl',
        fontSize: 15,
        textColor: e.id === 'heatdelta' ? '#dc2626' : '#0f172a'
      };
      card.innerHTML = `
        <div class="equip-thumb">
          <svg viewBox="0 0 ${e.w} ${e.h}" xmlns="http://www.w3.org/2000/svg">${e.render(previewProps, 'prev-' + e.id)}</svg>
        </div>
        <span class="equip-name">${e.name}</span>
      `;
      gridEl.appendChild(card);
    });
  }

  function renderInspector() {
    const box = document.getElementById('inspector-content');
    const item = state.items.find(i => i.uid === state.selectedId);
    if (!item) {
      box.innerHTML = `
        <div class="empty-hint">
          <strong>Sin selección</strong><br>
          Toca cualquier material del lienzo para editarlo, usa <strong>〰 Manguera</strong> para conectar equipos o elige una plantilla:
        </div>
        <div class="prop-group">
          <div class="prop-label"><span>Plantillas rápidas</span></div>
          <div class="template-list" id="tpl-list"></div>
        </div>
      `;
      const tplList = document.getElementById('tpl-list');
      Object.entries(window.LAB_TEMPLATES).forEach(([k, v]) => {
        const b = document.createElement('button');
        b.className = 'template-btn';
        b.innerText = v.name;
        b.onclick = () => {
          loadTemplate(k);
          if (window.innerWidth <= 960) setMobileView('canvas');
        };
        tplList.appendChild(b);
      });
      return;
    }

    const title = item.type === 'connector' ? 'Manguera / Conector' : equipById(item.type).name;
    const def = item.type === 'connector' ? {} : equipById(item.type);
    let html = `<div class="prop-label"><span>${title}</span><span>${state.selectedIds.length > 1 ? state.selectedIds.length + ' sel.' : '#' + item.uid}</span></div>`;

    if (def.hasLiquid) {
      html += `
        <div class="prop-group">
          <div class="prop-label"><span>Nivel de líquido</span><span>${item.liquid}%</span></div>
          <input type="range" min="0" max="90" value="${item.liquid}" id="inp-liquid" class="prop-range">
        </div>
        <div class="prop-group">
          <div class="prop-label"><span>Color del líquido</span></div>
          <div class="swatch-grid">
            ${window.LIQUID_SWATCHES.map(s => `<button type="button" class="swatch-btn ${item.liquidColor === s.color ? 'is-active' : ''}" data-color="${s.color}" title="${s.name}" style="background:${s.color};"></button>`).join('')}
          </div>
          <input type="color" id="inp-liquid-custom" value="${item.liquidColor || '#bae6fd'}" style="width:100%;height:30px;border-radius:8px;border:1px solid #cbd5e1;cursor:pointer;">
        </div>
      `;
    }

    if (item.type === 'connector' || (!def.isText && !def.hasLiquid)) {
      html += `
        <div class="prop-group">
          <div class="prop-label"><span>Color / Acento</span></div>
          <div class="swatch-grid">
            ${window.ACCENT_SWATCHES.map(c => `<button type="button" class="swatch-btn accent-swatch ${item.accentColor === c ? 'is-active' : ''}" data-accent="${c}" style="background:${c};"></button>`).join('')}
          </div>
          <input type="color" id="inp-accent-custom" value="${item.accentColor || '#0284c7'}" style="width:100%;height:30px;border-radius:8px;border:1px solid #cbd5e1;cursor:pointer;">
        </div>
      `;
    }

    if (def.hasFlame) {
      html += `
        <div class="prop-group">
          <div class="prop-label"><span>Llama del mechero</span></div>
          <button type="button" id="btn-toggle-flame" class="prop-btn">${item.flame ? 'Apagar llama' : 'Encender llama'}</button>
        </div>
      `;
    }

    if (def.isText) {
      if (item.type === 'label') {
        html += `
          <div class="prop-group">
            <div class="prop-label"><span>Texto</span></div>
            <input type="text" id="inp-text" class="prop-input" value="${(item.text || '').replace(/"/g, '&quot;')}">
          </div>
          <div class="prop-group">
            <div class="prop-label"><span>Tamaño de letra</span><span>${item.fontSize}px</span></div>
            <input type="range" min="10" max="34" value="${item.fontSize}" id="inp-fontsize" class="prop-range">
          </div>
        `;
      }
      html += `
        <div class="prop-group">
          <div class="prop-label"><span>Color</span></div>
          <input type="color" id="inp-textcolor" value="${item.textColor || '#0f172a'}" style="width:100%;height:34px;border-radius:8px;border:1px solid #cbd5e1;cursor:pointer;">
        </div>
      `;
    }

    if (item.type !== 'connector') {
      html += `
        <div class="prop-group">
          <div class="prop-label"><span>Tamaño (escala)</span><span>${Math.round(item.scale * 100)}%</span></div>
          <input type="range" min="0.4" max="2.2" step="0.05" value="${item.scale}" id="inp-scale" class="prop-range">
        </div>
        <div class="prop-group">
          <div class="prop-label"><span>Rotación</span><span>${item.rotation}°</span></div>
          <input type="range" min="-180" max="180" step="5" value="${item.rotation}" id="inp-rot" class="prop-range">
        </div>
      `;
    }

    html += `
      <div class="btn-row">
        <button type="button" id="btn-lock" class="prop-btn">${item.locked ? '🔓 Desbloquear' : '🔒 Bloquear posición'}</button>
        ${item.type !== 'connector' ? '<button type="button" id="btn-flip" class="prop-btn">Voltear ↔</button>' : ''}
        <button type="button" id="btn-dup" class="prop-btn">Duplicar</button>
        <button type="button" id="btn-up" class="prop-btn">Subir capa ↑</button>
        <button type="button" id="btn-down" class="prop-btn">Bajar capa ↓</button>
      </div>
      <button type="button" id="btn-del" class="prop-btn prop-btn-danger">Eliminar selección</button>
    `;

    box.innerHTML = html;

    const bind = (id, ev, fn) => { const el = document.getElementById(id); if (el) el.addEventListener(ev, fn); };
    bind('inp-liquid', 'input', (e) => { item.liquid = Number(e.target.value); renderCanvas(); e.target.previousElementSibling.lastElementChild.innerText = item.liquid + '%'; saveLocal(); });
    box.querySelectorAll('.swatch-btn[data-color]').forEach(b => b.addEventListener('click', () => { snapshot(); item.liquidColor = b.dataset.color; renderAll(); }));
    bind('inp-liquid-custom', 'input', (e) => { item.liquidColor = e.target.value; renderCanvas(); saveLocal(); });
    box.querySelectorAll('.accent-swatch').forEach(b => b.addEventListener('click', () => { snapshot(); item.accentColor = b.dataset.accent; renderAll(); }));
    bind('inp-accent-custom', 'input', (e) => { item.accentColor = e.target.value; renderCanvas(); saveLocal(); });
    bind('btn-toggle-flame', 'click', () => { snapshot(); item.flame = !item.flame; renderAll(); });
    bind('inp-text', 'input', (e) => { item.text = e.target.value; renderCanvas(); saveLocal(); });
    bind('inp-fontsize', 'input', (e) => { item.fontSize = Number(e.target.value); renderCanvas(); e.target.previousElementSibling.lastElementChild.innerText = item.fontSize + 'px'; saveLocal(); });
    bind('inp-textcolor', 'input', (e) => { item.textColor = e.target.value; renderCanvas(); saveLocal(); });
    bind('inp-scale', 'input', (e) => { item.scale = Number(e.target.value); renderCanvas(); e.target.previousElementSibling.lastElementChild.innerText = Math.round(item.scale * 100) + '%'; saveLocal(); });
    bind('inp-rot', 'input', (e) => { item.rotation = Number(e.target.value); renderCanvas(); e.target.previousElementSibling.lastElementChild.innerText = item.rotation + '°'; saveLocal(); });
    bind('btn-lock', 'click', () => { item.locked = !item.locked; renderAll(); });
    bind('btn-flip', 'click', () => { snapshot(); item.flipX = !item.flipX; renderAll(); });
    bind('btn-dup', 'click', duplicateSelected);
    bind('btn-up', 'click', () => moveLayer(1));
    bind('btn-down', 'click', () => moveLayer(-1));
    bind('btn-del', 'click', deleteSelected);
  }

  function renderAll() {
    renderCanvas();
    renderInspector();
    updateMobileQuickbar();
    saveLocal();
  }

  function buildExportSvgString() {
    const clone = svg.cloneNode(true);
    const gl = clone.querySelector('#grid-layer');
    const sl = clone.querySelector('#selection-layer');
    if (gl) gl.remove();
    if (sl) sl.remove();
    const bg = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
    bg.setAttribute('width', '820');
    bg.setAttribute('height', '540');
    bg.setAttribute('fill', '#ffffff');
    clone.insertBefore(bg, clone.firstChild);
    return new XMLSerializer().serializeToString(clone);
  }

  function downloadBlob(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function exportSVG() {
    downloadBlob(new Blob([buildExportSvgString()], { type: 'image/svg+xml;charset=utf-8' }), 'diagrama-mr-white.svg');
  }

  function exportPNG() {
    const str = buildExportSvgString();
    const img = new Image();
    const url = URL.createObjectURL(new Blob([str], { type: 'image/svg+xml;charset=utf-8' }));
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = 1640;
      canvas.height = 1080;
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      URL.revokeObjectURL(url);
      canvas.toBlob((blob) => { if (blob) downloadBlob(blob, 'diagrama-mr-white.png'); }, 'image/png');
    };
    img.src = url;
  }

  function saveJSON() {
    const data = JSON.stringify({
      app: 'Diagramas con Mr. White',
      practiceTitle: state.practiceTitle,
      practiceAuthor: state.practiceAuthor,
      items: state.items
    }, null, 2);
    downloadBlob(new Blob([data], { type: 'application/json' }), 'practica.mrwhite.json');
  }

  function loadJSONFile(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result);
        if (!Array.isArray(parsed.items)) return;
        snapshot();
        state.items = parsed.items;
        state.nextUid = parsed.items.reduce((m, i) => Math.max(m, i.uid || 0), 0) + 1;
        state.practiceTitle = parsed.practiceTitle || '';
        state.practiceAuthor = parsed.practiceAuthor || '';
        document.getElementById('inp-practice-title').value = state.practiceTitle;
        document.getElementById('inp-practice-author').value = state.practiceAuthor;
        state.selectedId = null;
        state.selectedIds = [];
        renderAll();
      } catch (e) {}
    };
    reader.readAsText(file);
  }

  svg.addEventListener('pointermove', (e) => {
    if (marqueeInfo) {
      const pt = getSvgPoint(e.clientX, e.clientY);
      marqueeInfo.curX = pt.x;
      marqueeInfo.curY = pt.y;
      renderSelection();
      return;
    }
    if (!dragInfo) return;
    const pt = getSvgPoint(e.clientX, e.clientY);
    let dx = pt.x - dragInfo.startX;
    let dy = pt.y - dragInfo.startY;
    if (state.snapGrid) {
      dx = Math.round(dx / 10) * 10;
      dy = Math.round(dy / 10) * 10;
    }
    if (!dragInfo.moved && (Math.abs(dx) > 1 || Math.abs(dy) > 1)) {
      clearTimeout(longPressTimer);
      snapshot();
      dragInfo.moved = true;
    }
    Object.entries(dragInfo.origins).forEach(([id, orig]) => {
      const it = state.items.find(x => x.uid === Number(id));
      if (!it) return;
      if (it.type === 'connector') {
        it.x1 = orig.x1 + dx; it.y1 = orig.y1 + dy;
        it.x2 = orig.x2 + dx; it.y2 = orig.y2 + dy;
      } else {
        it.x = orig.x + dx; it.y = orig.y + dy;
      }
    });
    renderCanvas();
  });

  window.addEventListener('pointerup', () => {
    clearTimeout(longPressTimer);
    if (marqueeInfo) {
      const bx1 = Math.min(marqueeInfo.startX, marqueeInfo.curX);
      const by1 = Math.min(marqueeInfo.startY, marqueeInfo.curY);
      const bx2 = Math.max(marqueeInfo.startX, marqueeInfo.curX);
      const by2 = Math.max(marqueeInfo.startY, marqueeInfo.curY);
      if ((bx2 - bx1) > 6 || (by2 - by1) > 6) {
        const hits = state.items.filter(it => {
          const b = getItemBounds(it);
          return b.x1 <= bx2 && b.x2 >= bx1 && b.y1 <= by2 && b.y2 >= by1;
        }).map(it => it.uid);
        if (marqueeInfo.additive) {
          hits.forEach(id => { if (!state.selectedIds.includes(id)) state.selectedIds.push(id); });
        } else {
          state.selectedIds = hits;
        }
        state.selectedId = state.selectedIds[0] || null;
      } else if (!marqueeInfo.additive) {
        state.selectedId = null;
        state.selectedIds = [];
      }
      marqueeInfo = null;
      renderSelection();
      renderInspector();
      return;
    }
    if (dragInfo) {
      dragInfo = null;
      saveLocal();
    }
  });

  svg.addEventListener('pointerdown', (e) => {
    if (pipeMode) {
      const pt = getSvgPoint(e.clientX, e.clientY);
      const px = state.snapGrid ? Math.round(pt.x / 10) * 10 : pt.x;
      const py = state.snapGrid ? Math.round(pt.y / 10) * 10 : pt.y;
      if (!pipeStart) {
        pipeStart = { x: px, y: py };
      } else {
        addConnector(pipeStart.x, pipeStart.y, px, py);
        pipeStart = null;
        pipeMode = false;
        document.getElementById('btn-pipe').classList.remove('is-active');
        document.getElementById('pipe-hint').style.display = 'none';
      }
      return;
    }
    if (e.target === svg || e.target.closest('#grid-layer') || e.target.closest('#title-layer')) {
      const pt = getSvgPoint(e.clientX, e.clientY);
      marqueeInfo = {
        startX: pt.x,
        startY: pt.y,
        curX: pt.x,
        curY: pt.y,
        additive: e.shiftKey || multiMode
      };
      renderSelection();
    }
  });

  document.addEventListener('keydown', (e) => {
    const tag = (document.activeElement && document.activeElement.tagName) || '';
    if (tag === 'INPUT' || tag === 'TEXTAREA') return;
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') { e.preventDefault(); undo(); }
    else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'y') { e.preventDefault(); redo(); }
    else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'a') { e.preventDefault(); selectAllItems(); }
    else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'd') { e.preventDefault(); duplicateSelected(); }
    else if (e.key === 'Delete' || e.key === 'Backspace') { e.preventDefault(); deleteSelected(); }
  });

  document.getElementById('btn-undo').onclick = undo;
  document.getElementById('btn-redo').onclick = redo;
  document.getElementById('btn-pipe').onclick = (e) => {
    pipeMode = !pipeMode;
    pipeStart = null;
    e.currentTarget.classList.toggle('is-active', pipeMode);
    document.getElementById('pipe-hint').style.display = pipeMode ? 'block' : 'none';
    if (window.innerWidth <= 960 && pipeMode) setMobileView('canvas');
  };
  document.getElementById('btn-multi').onclick = (e) => {
    multiMode = !multiMode;
    e.currentTarget.classList.toggle('is-active', multiMode);
  };
  document.getElementById('btn-select-all').onclick = selectAllItems;
  document.getElementById('btn-grid').onclick = (e) => {
    state.showGrid = !state.showGrid;
    e.currentTarget.classList.toggle('is-active', state.showGrid);
    renderCanvas();
  };
  document.getElementById('btn-snap').onclick = (e) => {
    state.snapGrid = !state.snapGrid;
    e.currentTarget.classList.toggle('is-active', state.snapGrid);
  };
  document.getElementById('btn-clear').onclick = clearCanvas;
  document.getElementById('btn-save-json').onclick = saveJSON;
  document.getElementById('btn-load-json').onclick = () => document.getElementById('file-load-json').click();
  document.getElementById('file-load-json').onchange = (e) => { loadJSONFile(e.target.files[0]); e.target.value = ''; };
  document.getElementById('btn-export-png').onclick = exportPNG;
  document.getElementById('btn-export-svg').onclick = exportSVG;
  document.getElementById('equip-search').addEventListener('input', (e) => { searchQuery = e.target.value; renderLibrary(); });
  document.getElementById('inp-practice-title').addEventListener('input', (e) => { state.practiceTitle = e.target.value; renderTitleLayer(); saveLocal(); });
  document.getElementById('inp-practice-author').addEventListener('input', (e) => { state.practiceAuthor = e.target.value; renderTitleLayer(); saveLocal(); });
  document.getElementById('btn-zoom-in').onclick = () => { state.zoom = Math.min(1.8, +(state.zoom + 0.15).toFixed(2)); applyZoom(); };
  document.getElementById('btn-zoom-out').onclick = () => { state.zoom = Math.max(0.6, +(state.zoom - 0.15).toFixed(2)); applyZoom(); };
  document.querySelectorAll('.mobile-tab-btn').forEach(b => { b.onclick = () => setMobileView(b.dataset.view); });
  document.getElementById('mq-props').onclick = () => setMobileView('inspector');
  document.getElementById('mq-dup').onclick = duplicateSelected;
  document.getElementById('mq-del').onclick = deleteSelected;

  // PWA Install
  let deferredInstallPrompt = null;
  window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); deferredInstallPrompt = e; });
  document.getElementById('btn-install-pwa').onclick = () => {
    const tipBox = document.getElementById('install-tip-box');
    const tipText = document.getElementById('install-tip-text');
    const isStandalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
    if (isStandalone) {
      tipText.innerText = 'La aplicación ya está instalada en tu dispositivo.';
      tipBox.style.display = 'flex';
      return;
    }
    if (deferredInstallPrompt) {
      deferredInstallPrompt.prompt();
      deferredInstallPrompt.userChoice.then(() => { deferredInstallPrompt = null; });
      return;
    }
    const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream;
    tipText.innerText = isIOS
      ? 'En Safari toca Compartir (□↑) y luego "Agregar a inicio".'
      : 'En tu navegador abre el menú (⋮) y toca "Instalar aplicación" o "Agregar a pantalla principal".';
    tipBox.style.display = 'flex';
  };
  document.getElementById('btn-close-tip').onclick = () => { document.getElementById('install-tip-box').style.display = 'none'; };

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => { navigator.serviceWorker.register('/sw.js').catch(() => {}); });
  }

  applyZoom();
  renderLibrary();
  if (!loadLocal()) {
    loadTemplate('titulacion');
  } else {
    renderAll();
  }
})();
