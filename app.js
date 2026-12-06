// Motor del editor SVG — Diagramas con Mr. White
(function () {
  const STORAGE_KEY = 'mr_white_diagram_v1';
  const svg = document.getElementById('lab-svg');
  const itemsLayer = document.getElementById('items-layer');
  const selectionLayer = document.getElementById('selection-layer');
  const gridLayer = document.getElementById('grid-layer');

  let state = {
    items: [],
    selectedId: null,
    showGrid: true,
    snapGrid: true,
    zoom: 1,
    nextUid: 1
  };
  let history = [];
  let redoStack = [];
  let activeCategory = 'all';
  let searchQuery = '';
  let dragInfo = null;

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

  function equipById(id) {
    return window.LAB_EQUIPMENT.find(e => e.id === id);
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
    if (!state.items.some(i => i.uid === state.selectedId)) state.selectedId = null;
    renderAll();
  }

  function redo() {
    if (!redoStack.length) return;
    history.push(JSON.stringify(state.items));
    state.items = JSON.parse(redoStack.pop());
    if (!state.items.some(i => i.uid === state.selectedId)) state.selectedId = null;
    renderAll();
  }

  function saveLocal() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ items: state.items, nextUid: state.nextUid }));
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
    renderAll();
    if (window.innerWidth <= 960) setMobileView('canvas');
  }

  function loadTemplate(key) {
    const tpl = window.LAB_TEMPLATES[key];
    if (!tpl) return;
    snapshot();
    state.items = [];
    state.selectedId = null;
    tpl.items.forEach(t => {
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
        liquid: t.liquid !== undefined ? t.liquid : (def.defaultLiquid || 0),
        liquidColor: t.liquidColor || '#bae6fd',
        flame: t.flame !== undefined ? t.flame : true,
        text: t.text || def.defaultText || '',
        fontSize: t.fontSize || 16,
        textColor: t.textColor || '#0f172a'
      });
    });
    renderAll();
  }

  function deleteSelected() {
    if (!state.selectedId) return;
    snapshot();
    state.items = state.items.filter(i => i.uid !== state.selectedId);
    state.selectedId = null;
    renderAll();
  }

  function duplicateSelected() {
    const src = state.items.find(i => i.uid === state.selectedId);
    if (!src) return;
    snapshot();
    const copy = { ...src, uid: state.nextUid++, x: src.x + 24, y: src.y + 24 };
    state.items.push(copy);
    state.selectedId = copy.uid;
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
    renderAll();
  }

  function getSvgPoint(clientX, clientY) {
    const rect = svg.getBoundingClientRect();
    const vb = svg.viewBox.baseVal;
    return {
      x: ((clientX - rect.left) / rect.width) * vb.width,
      y: ((clientY - rect.top) / rect.height) * vb.height
    };
  }

  function renderCanvas() {
    gridLayer.style.display = state.showGrid ? 'block' : 'none';
    itemsLayer.innerHTML = '';
    selectionLayer.innerHTML = '';

    state.items.forEach(item => {
      const def = equipById(item.type);
      if (!def) return;
      const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
      g.setAttribute('class', 'lab-item-group');
      g.setAttribute('data-uid', item.uid);

      const cx = def.w / 2;
      const cy = def.h / 2;
      const sx = item.flipX ? -item.scale : item.scale;
      const sy = item.scale;
      g.setAttribute(
        'transform',
        `translate(${item.x}, ${item.y}) translate(${cx * item.scale}, ${cy * item.scale}) rotate(${item.rotation}) scale(${sx}, ${sy}) translate(${-cx}, ${-cy})`
      );
      g.innerHTML = def.render(item, item.uid);

      g.addEventListener('pointerdown', (e) => {
        e.stopPropagation();
        state.selectedId = item.uid;
        const pt = getSvgPoint(e.clientX, e.clientY);
        dragInfo = {
          uid: item.uid,
          startX: pt.x,
          startY: pt.y,
          origX: item.x,
          origY: item.y,
          moved: false
        };
        renderSelection();
        renderInspector();
      });

      itemsLayer.appendChild(g);
    });

    renderSelection();
  }

  function renderSelection() {
    selectionLayer.innerHTML = '';
    const item = state.items.find(i => i.uid === state.selectedId);
    if (!item) return;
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
    selectionLayer.appendChild(rect);
    updateMobileQuickbar();
  }

  function updateMobileQuickbar() {
    const qb = document.getElementById('mobile-quickbar');
    if (qb) qb.classList.toggle('is-visible', !!state.selectedId);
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
          Toca o haz clic en cualquier material del lienzo para cambiar su nivel de líquido, color, tamaño, rotación o texto.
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
        b.onclick = () => loadTemplate(k);
        tplList.appendChild(b);
      });
      return;
    }

    const def = equipById(item.type);
    let html = `<div class="prop-label"><span>${def.name}</span><span>#${item.uid}</span></div>`;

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
          <input type="color" id="inp-liquid-custom" value="${item.liquidColor || '#bae6fd'}" title="Color personalizado" style="width:100%;height:30px;border-radius:8px;border:1px solid #cbd5e1;cursor:pointer;">
        </div>
      `;
    }

    if (!def.isText && !def.hasLiquid) {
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

    html += `
      <div class="prop-group">
        <div class="prop-label"><span>Tamaño (escala)</span><span>${Math.round(item.scale * 100)}%</span></div>
        <input type="range" min="0.4" max="2.2" step="0.05" value="${item.scale}" id="inp-scale" class="prop-range">
      </div>
      <div class="prop-group">
        <div class="prop-label"><span>Rotación</span><span>${item.rotation}°</span></div>
        <input type="range" min="-180" max="180" step="5" value="${item.rotation}" id="inp-rot" class="prop-range">
      </div>
      <div class="btn-row">
        <button type="button" id="btn-flip" class="prop-btn">Voltear ↔</button>
        <button type="button" id="btn-dup" class="prop-btn">Duplicar</button>
        <button type="button" id="btn-up" class="prop-btn">Subir capa ↑</button>
        <button type="button" id="btn-down" class="prop-btn">Bajar capa ↓</button>
      </div>
      <button type="button" id="btn-del" class="prop-btn prop-btn-danger">Eliminar elemento</button>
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

  // Exportar SVG limpio (sin cuadrícula ni recuadro de selección)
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
    const str = buildExportSvgString();
    downloadBlob(new Blob([str], { type: 'image/svg+xml;charset=utf-8' }), 'diagrama-mr-white.svg');
  }

  function exportPNG() {
    const str = buildExportSvgString();
    const img = new Image();
    const svgBlob = new Blob([str], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(svgBlob);
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = 1640;
      canvas.height = 1080;
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      URL.revokeObjectURL(url);
      canvas.toBlob((blob) => {
        if (blob) downloadBlob(blob, 'diagrama-mr-white.png');
      }, 'image/png');
    };
    img.src = url;
  }

  // Eventos de puntero en lienzo
  svg.addEventListener('pointermove', (e) => {
    if (!dragInfo) return;
    const item = state.items.find(i => i.uid === dragInfo.uid);
    if (!item) return;
    const pt = getSvgPoint(e.clientX, e.clientY);
    let nx = dragInfo.origX + (pt.x - dragInfo.startX);
    let ny = dragInfo.origY + (pt.y - dragInfo.startY);
    if (state.snapGrid) {
      nx = Math.round(nx / 10) * 10;
      ny = Math.round(ny / 10) * 10;
    }
    if (!dragInfo.moved && (Math.abs(nx - item.x) > 1 || Math.abs(ny - item.y) > 1)) {
      snapshot();
      dragInfo.moved = true;
    }
    item.x = nx;
    item.y = ny;
    renderCanvas();
  });

  window.addEventListener('pointerup', () => {
    if (dragInfo) {
      dragInfo = null;
      saveLocal();
    }
  });

  svg.addEventListener('pointerdown', (e) => {
    if (e.target === svg || e.target.closest('#grid-layer')) {
      state.selectedId = null;
      renderSelection();
      renderInspector();
    }
  });

  document.addEventListener('keydown', (e) => {
    const tag = (document.activeElement && document.activeElement.tagName) || '';
    if (tag === 'INPUT' || tag === 'TEXTAREA') return;
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') { e.preventDefault(); undo(); }
    else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'y') { e.preventDefault(); redo(); }
    else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'd') { e.preventDefault(); duplicateSelected(); }
    else if (e.key === 'Delete' || e.key === 'Backspace') { e.preventDefault(); deleteSelected(); }
  });

  // Botones de barra superior
  document.getElementById('btn-undo').onclick = undo;
  document.getElementById('btn-redo').onclick = redo;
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
  document.getElementById('btn-export-png').onclick = exportPNG;
  document.getElementById('btn-export-svg').onclick = exportSVG;
  document.getElementById('equip-search').addEventListener('input', (e) => {
    searchQuery = e.target.value;
    renderLibrary();
  });
  document.getElementById('btn-zoom-in').onclick = () => { state.zoom = Math.min(1.8, +(state.zoom + 0.15).toFixed(2)); applyZoom(); };
  document.getElementById('btn-zoom-out').onclick = () => { state.zoom = Math.max(0.6, +(state.zoom - 0.15).toFixed(2)); applyZoom(); };
  document.querySelectorAll('.mobile-tab-btn').forEach(b => {
    b.onclick = () => setMobileView(b.dataset.view);
  });
  document.getElementById('mq-props').onclick = () => setMobileView('inspector');
  document.getElementById('mq-dup').onclick = duplicateSelected;
  document.getElementById('mq-del').onclick = deleteSelected;

  // Inicialización
  applyZoom();
  renderLibrary();
  if (!loadLocal()) {
    loadTemplate('titulacion');
  } else {
    renderAll();
  }
})();
