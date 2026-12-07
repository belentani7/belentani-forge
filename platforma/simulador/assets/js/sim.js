/* BELENTANI OS — gestor de ventanas y aplicaciones */
(function () {
  'use strict';

  const APPS = [
    { id: 'office', name: 'Office', glyph: '📄', w: 980, h: 640 },
    { id: 'notepad', name: 'Bloc de notas', glyph: '📝', w: 520, h: 380 },
    { id: 'calculator', name: 'Calculadora', glyph: '🧮', w: 320, h: 420 },
    { id: 'files', name: 'Archivos', glyph: '📁', w: 460, h: 360 },
    { id: 'lessons', name: 'Lecciones', glyph: '🎓', w: 520, h: 420 },
    { id: 'help', name: 'Ayuda', glyph: '❓', w: 480, h: 360 }
  ];

  const $ = (s) => document.querySelector(s);
  const windowsEl = $('#windows');
  const tasksEl = $('#tasks');
  const startMenu = $('#start-menu');
  const startBtn = $('#start-btn');
  const startList = $('#start-list');
  const clockEl = $('#clock');
  const boot = $('#boot');
  const screenOff = $('#screen-off');
  const z = { v: 10 };
  const wins = new Map();

  const esc = (s) => String(s == null ? '' : s)
    .replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;').replaceAll("'", '&#39;');

  /* ── Reloj ── */
  function tick() {
    const d = new Date();
    clockEl.textContent = d.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' }) +
      ' · ' + d.toLocaleDateString('es-ES', { day: '2-digit', month: '2-digit' });
  }
  tick(); setInterval(tick, 15000);

  /* ── Arranque ── */
  setTimeout(() => { boot.classList.add('hide'); setTimeout(() => boot.remove(), 600); }, 1200);

  /* ── Iconos y menú ── */
  function buildIcons() {
    const icons = $('#desktop-icons');
    icons.innerHTML = '';
    APPS.forEach((app) => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'desk-icon'; b.dataset.app = app.id;
      b.innerHTML = `<span class="glyph" aria-hidden="true">${app.glyph}</span><span class="label">${esc(app.name)}</span>`;
      b.addEventListener('dblclick', () => openApp(app.id));
      b.addEventListener('keydown', (e) => { if (e.key === 'Enter') openApp(app.id); });
      icons.appendChild(b);
    });
    startList.innerHTML = '';
    APPS.forEach((app) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.innerHTML = `<span aria-hidden="true">${app.glyph}</span> ${esc(app.name)}`;
      b.addEventListener('click', () => { openApp(app.id); closeStart(); });
      startList.appendChild(b);
    });
  }

  function closeStart() { startMenu.hidden = true; startBtn.setAttribute('aria-expanded', 'false'); }
  startBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const open = startMenu.hidden;
    startMenu.hidden = !open;
    startBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  document.addEventListener('click', (e) => {
    if (!startMenu.hidden && !startMenu.contains(e.target) && e.target !== startBtn) closeStart();
  });

  /* ── Gestor de ventanas ── */
  function focus(id) {
    const w = wins.get(id); if (!w) return;
    z.v += 1; w.el.style.zIndex = String(z.v);
    wins.forEach((o) => o.el.classList.toggle('active', o === w));
    renderTasks();
  }

  function openApp(id) {
    let w = wins.get(id);
    if (!w) { w = createWindow(id); wins.set(id, w); }
    w.minimized = false; w.el.hidden = false;
    focus(id); renderTasks();
  }

  function createWindow(id) {
    const app = APPS.find((a) => a.id === id);
    const el = document.createElement('div');
    el.className = 'win'; el.dataset.app = id;
    const w = app.w || 520; const h = app.h || 400;
    const maxW = window.innerWidth - 40; const maxH = window.innerHeight - 120;
    const ww = Math.min(w, maxW); const hh = Math.min(h, maxH);
    const n = wins.size;
    el.style.width = ww + 'px'; el.style.height = hh + 'px';
    el.style.left = Math.min(20 + n * 26, window.innerWidth - ww - 20) + 'px';
    el.style.top = Math.min(16 + n * 22, window.innerHeight - hh - 70) + 'px';
    el.innerHTML = `
      <div class="win-bar">
        <span class="win-title">${app.glyph} ${esc(app.name)}</span>
        <button type="button" class="win-btn" data-act="min" aria-label="Minimizar">_</button>
        <button type="button" class="win-btn" data-act="max" aria-label="Maximizar">□</button>
        <button type="button" class="win-btn close" data-act="close" aria-label="Cerrar">×</button>
      </div>
      <div class="win-body"></div>`;
    windowsEl.appendChild(el);
    const body = el.querySelector('.win-body');
    body.appendChild(renderApp(id));

    el.addEventListener('pointerdown', () => focus(id));
    el.querySelector('[data-act="close"]').addEventListener('click', () => closeWin(id));
    el.querySelector('[data-act="min"]').addEventListener('click', () => minimizeWin(id));
    el.querySelector('[data-act="max"]').addEventListener('click', () => toggleMax(id));

    const bar = el.querySelector('.win-bar');
    let drag = null;
    bar.addEventListener('pointerdown', (e) => {
      if (e.target.closest('button')) return;
      focus(id);
      const r = el.getBoundingClientRect();
      drag = { dx: e.clientX - r.left, dy: e.clientY - r.top };
      bar.setPointerCapture(e.pointerId);
    });
    bar.addEventListener('pointermove', (e) => {
      if (!drag) return;
      el.style.left = Math.max(0, Math.min(window.innerWidth - 120, e.clientX - drag.dx)) + 'px';
      el.style.top = Math.max(0, Math.min(window.innerHeight - 90, e.clientY - drag.dy)) + 'px';
    });
    bar.addEventListener('pointerup', () => { drag = null; });

    return { id, el, minimized: false, maximized: false };
  }

  function closeWin(id) {
    const w = wins.get(id); if (!w) return;
    w.el.remove(); wins.delete(id); renderTasks();
  }
  function minimizeWin(id) {
    const w = wins.get(id); if (!w) return;
    w.minimized = true; w.el.hidden = true; renderTasks();
  }
  function toggleMax(id) {
    const w = wins.get(id); if (!w) return;
    w.maximized = !w.maximized;
    if (w.maximized) {
      w.el.style.left = '0px'; w.el.style.top = '0px';
      w.el.style.width = '100%'; w.el.style.height = 'calc(100% - 54px)';
    } else {
      const app = APPS.find((a) => a.id === id);
      w.el.style.width = (app.w || 520) + 'px'; w.el.style.height = (app.h || 400) + 'px';
      w.el.style.left = '24px'; w.el.style.top = '20px';
    }
    focus(id);
  }

  function renderTasks() {
    tasksEl.innerHTML = '';
    wins.forEach((w) => {
      const app = APPS.find((a) => a.id === w.id);
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'task' + (w.el.classList.contains('active') && !w.minimized ? ' active' : '');
      b.textContent = app.glyph + ' ' + app.name;
      b.addEventListener('click', () => {
        if (w.minimized) { w.minimized = false; w.el.hidden = false; focus(w.id); }
        else if (w.el.classList.contains('active')) minimizeWin(w.id);
        else focus(w.id);
      });
      tasksEl.appendChild(b);
    });
  }

  /* ── Apps ── */
  function renderApp(id) {
    if (id === 'office') return officeApp();
    if (id === 'notepad') return notepadApp();
    if (id === 'calculator') return calculatorApp();
    if (id === 'files') return filesApp();
    if (id === 'lessons') return lessonsApp();
    return helpApp();
  }

  function notepadApp() {
    const wrap = document.createElement('div');
    wrap.className = 'pad';
    const ta = document.createElement('textarea');
    ta.setAttribute('aria-label', 'Bloc de notas');
    try { ta.value = localStorage.getItem('belentani_pad') || ''; } catch (e) { ta.value = ''; }
    ta.addEventListener('input', () => { try { localStorage.setItem('belentani_pad', ta.value); } catch (e) {} });
    wrap.appendChild(ta);
    return wrap;
  }

  function calculatorApp() {
    const wrap = document.createElement('div');
    wrap.className = 'calc';
    const screen = document.createElement('div');
    screen.className = 'screen'; screen.textContent = '0';
    const keys = document.createElement('div');
    keys.className = 'keys';
    let expr = '';
    const calc = (s) => {
      const t = s.match(/(\d+\.?\d*)|([+\-*/()])/g);
      if (!t) throw new Error('empty');
      const out = []; const ops = []; const p = { '+': 1, '-': 1, '*': 2, '/': 2 };
      for (const x of t) {
        if (/^\d/.test(x)) out.push(x);
        else if (x === '(') ops.push(x);
        else if (x === ')') { while (ops.length && ops[ops.length - 1] !== '(') out.push(ops.pop()); ops.pop(); }
        else { while (ops.length && p[ops[ops.length - 1]] >= p[x]) out.push(ops.pop()); ops.push(x); }
      }
      while (ops.length) out.push(ops.pop());
      const st = [];
      for (const x of out) {
        if (/^\d/.test(x)) st.push(parseFloat(x));
        else { const b = st.pop(); const a = st.pop(); if (a == null || b == null) throw new Error('bad'); st.push(x === '+' ? a + b : x === '-' ? a - b : x === '*' ? a * b : a / b); }
      }
      return st.pop();
    };
    const press = (k) => {
      if (k === 'C') { expr = ''; screen.textContent = '0'; return; }
      if (k === '=') { try { const r = calc(expr); screen.textContent = String(r); expr = String(r); } catch (e) { screen.textContent = 'Error'; } return; }
      expr += k; screen.textContent = expr;
    };
    ['C', '(', ')', '/', '7', '8', '9', '*', '4', '5', '6', '-', '1', '2', '3', '+', '0', '.', '='].forEach((k) => {
      const b = document.createElement('button');
      b.type = 'button'; b.textContent = k; if (k === '=') b.className = 'eq';
      b.addEventListener('click', () => press(k));
      keys.appendChild(b);
    });
    wrap.appendChild(screen); wrap.appendChild(keys);
    return wrap;
  }

  function filesApp() {
    const wrap = document.createElement('div');
    wrap.className = 'files';
    const items = ['Documentos', 'Imágenes', 'Lecciones', 'Plantillas'];
    wrap.innerHTML = '<h3>Este ordenador</h3><ul>' +
      items.map((i) => `<li>📁 ${esc(i)}</li>`).join('') + '</ul>';
    return wrap;
  }

  function lessonsApp() {
    const wrap = document.createElement('div');
    wrap.className = 'lessons';
    const base = document.body.dataset.courseBase || '../curso/';
    wrap.innerHTML = `<h3>Continúa tu curso</h3>
      <a href="${esc(base)}index.html">📚 Índice del curso</a>
      <a href="${esc(base)}leccion-01.html">▶ Empezar la lección 1</a>
      <a href="${esc(base)}leccion-02.html">▶ Ir a la lección 2</a>`;
    return wrap;
  }

  function helpApp() {
    const wrap = document.createElement('div');
    wrap.className = 'help';
    wrap.innerHTML = `<h3>Ayuda del simulador</h3>
      <p>Este ordenador es ficticio pero funciona: puedes abrir apps, arrastrar ventanas y trabajar.</p>
      <ul>
        <li><strong>Office</strong>: elige una plantilla (currículum, documento, carta, carta de presentación), rellena los campos y pulsa Imprimir o Descargar.</li>
        <li><strong>Bloc de notas</strong>: guarda automáticamente en este navegador.</li>
        <li><strong>Calculadora</strong>: usa el teclado o los botones.</li>
        <li><strong>Lecciones</strong>: abre el curso de la plataforma.</li>
      </ul>
      <p>Tu trabajo no sale de tu navegador.</p>`;
    return wrap;
  }

  /* ── Office ── */
  function officeApp() {
    const wrap = document.createElement('div');
    wrap.className = 'office';
    const side = document.createElement('div');
    side.className = 'office-side';
    const main = document.createElement('div');
    main.className = 'office-main';

    const bar = document.createElement('div');
    bar.className = 'office-bar';
    bar.innerHTML = `<button type="button" class="btn small" id="print">🖨 Imprimir</button>
      <button type="button" class="btn small" id="download">⬇ Descargar</button>
      <span class="spacer"></span>
      <span class="muted" style="font-size:12px">Plantillas listas para usar</span>`;
    main.appendChild(bar);

    const paper = document.createElement('div');
    paper.className = 'paper';
    main.appendChild(paper);

    let current = null;
    let data = {};

    function fieldsEditor() {
      const box = document.createElement('div');
      if (!current) return box;
      current.fields.forEach((f) => {
        const div = document.createElement('div');
        div.className = 'field';
        const lab = document.createElement('label');
        lab.textContent = f.label;
        lab.htmlFor = 'f_' + f.key;
        const inp = document.createElement(f.type === 'textarea' ? 'textarea' : 'input');
        inp.id = 'f_' + f.key;
        inp.value = data[f.key] == null ? f.value : data[f.key];
        inp.addEventListener('input', () => { data[f.key] = inp.value; paint(); });
        div.appendChild(lab); div.appendChild(inp);
        box.appendChild(div);
      });
      return box;
    }

    function paint() {
      paper.innerHTML = current ? current.render(data) : '<p>Elige una plantilla.</p>';
    }

    function select(t) {
      current = t; data = {};
      t.fields.forEach((f) => { data[f.key] = f.value; });
      side.innerHTML = '<h3>Plantillas</h3><div class="tpl-grid">' +
        window.BELENTANI_TEMPLATES.map((x) =>
          `<button type="button" class="tpl" data-id="${x.id}"><strong>${esc(x.name)}</strong><small>${esc(x.desc)}</small></button>`).join('') +
        '</div><h3 style="margin-top:16px">Datos</h3>';
      const editor = fieldsEditor();
      side.appendChild(editor);
      side.querySelectorAll('.tpl').forEach((b) => b.addEventListener('click', () => select(window.BELENTANI_TEMPLATES.find((x) => x.id === b.dataset.id))));
      paint();
    }

    bar.querySelector('#print').addEventListener('click', () => {
      const w = window.open('', '_blank');
      if (!w) return;
      w.document.write(`<!doctype html><html><head><meta charset="utf-8"><title>Imprimir</title><style>body{font-family:Segoe UI,Arial,sans-serif;padding:40px;color:#1a2433}h1{font-size:28px}h2{font-size:14px;text-transform:uppercase;letter-spacing:.08em;border-bottom:2px solid #dbe3ee;padding-bottom:4px;color:#007a56}.row{display:flex;gap:18px}.photo{width:96px;height:96px;object-fit:cover;border-radius:12px}.muted{color:#5b6b82}.accent{color:#007a56;font-weight:700}</style></head><body>${paper.innerHTML}</body></html>`);
      w.document.close();
      setTimeout(() => w.print(), 300);
    });

    bar.querySelector('#download').addEventListener('click', () => {
      const blob = new Blob([`<!doctype html><html><head><meta charset="utf-8"><title>Documento</title></head><body>${paper.innerHTML}</body></html>`], { type: 'text/html' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = (current ? current.id : 'documento') + '.html';
      a.click();
      URL.revokeObjectURL(a.href);
    });

    wrap.appendChild(side); wrap.appendChild(main);
    select(window.BELENTANI_TEMPLATES[0]);
    return wrap;
  }

  /* ── Apagado ── */
  $('#btn-off').addEventListener('click', () => { closeStart(); screenOff.hidden = false; });
  $('#btn-restart').addEventListener('click', () => { screenOff.hidden = true; location.reload(); });
  $('#btn-help').addEventListener('click', () => { openApp('help'); closeStart(); });

  buildIcons();
  renderTasks();
})();