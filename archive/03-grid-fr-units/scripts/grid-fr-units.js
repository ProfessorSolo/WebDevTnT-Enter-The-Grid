/* scripts/grid-fr-units.js */
(() => {
  const clamp = (n, min, max) => Math.max(min, Math.min(max, n));

  function setActivePill(group, activeBtn) {
    if (!group) return;
    group.querySelectorAll('.pill-btn').forEach(b => b.classList.remove('is-active'));
    activeBtn.classList.add('is-active');
  }

  function setReadout(root, key, value) {
    const el = root.querySelector(`[data-readout="${key}"]`);
    if (el) el.textContent = String(value);
  }

  function updateComputedColumns(scene, outEl) {
    if (!scene || !outEl) return;
    const cols = getComputedStyle(scene).gridTemplateColumns;
    outEl.textContent = cols || '—';
  }

  function applyScene(panel, sceneKey, opts) {
    const scene = panel.querySelector(`[data-scene="${sceneKey}"]`);
    const colsOut = panel.querySelector(`[data-cols="${sceneKey}"]`);
    if (!scene) return;

    // width
    if (opts.widthPx) scene.style.width = `${opts.widthPx}px`;
    // gap
    if (opts.gapPx !== undefined) scene.style.gap = `${opts.gapPx}px`;

    // template
    if (opts.template) scene.style.gridTemplateColumns = opts.template;

    // defer readout until after styles apply
    requestAnimationFrame(() => updateComputedColumns(scene, colsOut));
  }

  // ===== Fixed panel =====
  const fixedPanel = document.querySelector('.demo-panel[data-panel="fixed"]');
  if (fixedPanel) {
    const widthRange = fixedPanel.querySelector('[data-range="fixed-width"]');
    const pills = fixedPanel.querySelectorAll('[data-fixed-template]');
    let template = '240px 240px 240px';

    const render = () => {
      const w = clamp(parseInt(widthRange.value, 10), 420, 980);
      setReadout(fixedPanel, 'fixed-width', w);
      applyScene(fixedPanel, 'fixed', { widthPx: w, template });
    };

    widthRange?.addEventListener('input', render);
    pills.forEach(btn => btn.addEventListener('click', () => {
      const parts = btn.dataset.fixedTemplate.split(',').map(n => `${n.trim()}px`);
      template = parts.join(' ');
      setActivePill(btn.closest('.pill-group'), btn);
      render();
    }));

    render();
  }

  // ===== Percent panel =====
  const percentPanel = document.querySelector('.demo-panel[data-panel="percent"]');
  if (percentPanel) {
    const widthRange = percentPanel.querySelector('[data-range="percent-width"]');
    const pills = percentPanel.querySelectorAll('[data-percent-template]');
    let template = '33% 34% 33%';

    const render = () => {
      const w = clamp(parseInt(widthRange.value, 10), 420, 980);
      setReadout(percentPanel, 'percent-width', w);
      applyScene(percentPanel, 'percent', { widthPx: w, template });
    };

    widthRange?.addEventListener('input', render);
    pills.forEach(btn => btn.addEventListener('click', () => {
      const [a,b,c] = btn.dataset.percentTemplate.split(',').map(n => `${n.trim()}%`);
      template = `${a} ${b} ${c}`;
      setActivePill(btn.closest('.pill-group'), btn);
      render();
    }));

    render();
  }

  // ===== fr panel =====
  const frPanel = document.querySelector('.demo-panel[data-panel="fr"]');
  if (frPanel) {
    const widthRange = frPanel.querySelector('[data-range="fr-width"]');
    const gapRange = frPanel.querySelector('[data-range="fr-gap"]');
    const pills = frPanel.querySelectorAll('[data-fr-template]');
    let template = '1fr 1fr 1fr';

    const render = () => {
      const w = clamp(parseInt(widthRange.value, 10), 420, 980);
      const g = clamp(parseInt(gapRange.value, 10), 0, 36);
      setReadout(frPanel, 'fr-width', w);
      setReadout(frPanel, 'fr-gap', g);
      applyScene(frPanel, 'fr', { widthPx: w, gapPx: g, template });
    };

    widthRange?.addEventListener('input', render);
    gapRange?.addEventListener('input', render);
    pills.forEach(btn => btn.addEventListener('click', () => {
      const [a,b,c] = btn.dataset.frTemplate.split(',').map(n => `${n.trim()}fr`);
      template = `${a} ${b} ${c}`;
      setActivePill(btn.closest('.pill-group'), btn);
      render();
    }));

    render();
  }

  // ===== mix panel =====
  const mixPanel = document.querySelector('.demo-panel[data-panel="mix"]');
  if (mixPanel) {
    const widthRange = mixPanel.querySelector('[data-range="mix-width"]');
    const gapRange = mixPanel.querySelector('[data-range="mix-gap"]');
    const pills = mixPanel.querySelectorAll('[data-mix-template]');
    let template = '160px 1fr 2fr 1fr';

    const render = () => {
      const w = clamp(parseInt(widthRange.value, 10), 420, 980);
      const g = clamp(parseInt(gapRange.value, 10), 0, 36);
      setReadout(mixPanel, 'mix-width', w);
      setReadout(mixPanel, 'mix-gap', g);
      applyScene(mixPanel, 'mix', { widthPx: w, gapPx: g, template });
    };

    widthRange?.addEventListener('input', render);
    gapRange?.addEventListener('input', render);
    pills.forEach(btn => btn.addEventListener('click', () => {
      template = btn.dataset.mixTemplate;
      setActivePill(btn.closest('.pill-group'), btn);
      render();
    }));

    render();
  }

  // Update computed columns when switching tabs (so the readout is always correct)
  document.addEventListener('click', (e) => {
    const tab = e.target.closest?.('.demo-tab');
    if (!tab) return;
    const key = tab.dataset.panel;
    const panel = document.querySelector(`.demo-panel[data-panel="${key}"]`);
    if (!panel) return;

    // update any readouts inside the activated panel
    panel.querySelectorAll('[data-scene]').forEach(scene => {
      const sceneKey = scene.dataset.scene;
      const out = panel.querySelector(`[data-cols="${sceneKey}"]`);
      requestAnimationFrame(() => updateComputedColumns(scene, out));
    });
  });
})();
