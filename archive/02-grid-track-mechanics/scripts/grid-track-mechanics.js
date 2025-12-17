/* ==========================================================
   02 · Grid Track Mechanics
   Per-chapter JS only. ui.js handles tab switching.
   ========================================================== */

(function initGridTrackMechanics() {
  const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

  function setActive(pills, activePill) {
    pills.forEach(p => p.classList.remove('active'));
    activePill.classList.add('active');
  }

  function wireColsStage(stage) {
    const scene = stage.querySelector('[data-scene]');
    const live = stage.querySelector('[data-live-cols]');
    const pills = Array.from(stage.querySelectorAll('[data-cols]'));
    if (!scene || !pills.length) return;

    const apply = (value) => {
      scene.style.gridTemplateColumns = value;
      if (live) live.textContent = value;
    };

    apply(pills[0].getAttribute('data-cols'));

    pills.forEach((pill) => {
      pill.addEventListener('click', () => {
        setActive(pills, pill);
        apply(pill.getAttribute('data-cols'));
      });
    });
  }

  function wireWidth(stage) {
    const scene = stage.querySelector('[data-scene]');
    const range = stage.querySelector('[data-width]');
    const out = stage.querySelector('[data-width-value]');
    if (!scene || !range) return;

    const apply = () => {
      const px = Number(range.value);
      scene.style.width = `${px}px`;
      if (out) out.textContent = String(px);
    };

    range.addEventListener('input', apply);
    apply();
  }

  // Tab 1: fr stage (cols + width)
  const frStage = document.querySelector('[data-demo="fr"]');
  if (frStage) {
    wireColsStage(frStage);
    wireWidth(frStage);
  }

  // Tab 2: mix stage
  const mixStage = document.querySelector('[data-demo="mix"]');
  if (mixStage) wireColsStage(mixStage);

  // Tab 3: repeat stage
  const repeatStage = document.querySelector('[data-demo="repeat"]');
  if (repeatStage) wireColsStage(repeatStage);

  // Tab 4: implicit growth
  const implicitStage = document.querySelector('[data-demo="implicit"]');
  if (implicitStage) {
    const scene = implicitStage.querySelector('[data-scene]');
    const pills = Array.from(implicitStage.querySelectorAll('[data-count]'));
    const liveAutoRows = implicitStage.querySelector('[data-live-auto-rows]');

    const render = (count) => {
      scene.innerHTML = `
        <div class="grid-line-label col-1">1</div>
        <div class="grid-line-label col-2">2</div>
        <div class="grid-line-label col-3">3</div>
        <div class="grid-line-label col-4">4</div>
      ` + ALPHABET.slice(0, count).map((letter, idx) => {
        const extra = idx === 0 ? ' grid-card--captain' : '';
        return `<div class="grid-card${extra}">${letter}</div>`;
      }).join('');

      // Explicit columns, no explicit rows (implicit growth happens as items increase)
      scene.style.gridTemplateColumns = 'repeat(3, 1fr)';
      scene.style.gridTemplateRows = '';   // important: no template rows
      scene.style.gridAutoRows = 'auto';
      scene.style.gridAutoFlow = 'row';

      if (liveAutoRows) liveAutoRows.textContent = 'auto';
    };

    render(9);

    pills.forEach((pill) => {
      pill.addEventListener('click', () => {
        setActive(pills, pill);
        render(Number(pill.getAttribute('data-count')));
      });
    });
  }

  // Tab 5: sandbox
  const sandboxStage = document.querySelector('[data-demo="sandbox"]');
  if (sandboxStage) {
    const form = sandboxStage.querySelector('[data-form]');
    const scene = sandboxStage.querySelector('[data-scene]');
    const warn = sandboxStage.querySelector('[data-warn]');
    const liveCols = sandboxStage.querySelector('[data-live-cols]');
    const liveAutoRows = sandboxStage.querySelector('[data-live-auto-rows]');
    const applyBtn = sandboxStage.querySelector('[data-apply]');
    const resetBtn = sandboxStage.querySelector('[data-reset]');

    const defaults = { cols: 'repeat(3, 1fr)', autoRows: '90px' };

    const setWarn = (msg = '') => {
      warn.textContent = msg;
      warn.style.color = msg ? 'rgba(255, 180, 220, 0.95)' : '';
    };

    const applyValues = () => {
      const cols = form.elements.cols.value.trim();
      const autoRows = form.elements.autoRows.value.trim();

      if (!cols || !autoRows) {
        setWarn('Both fields are required.');
        return;
      }

      const prevCols = scene.style.gridTemplateColumns;
      const prevAuto = scene.style.gridAutoRows;

      scene.style.gridTemplateColumns = cols;
      scene.style.gridAutoRows = autoRows;

      const computed = getComputedStyle(scene);

      // Validate columns
      if (!computed.gridTemplateColumns || computed.gridTemplateColumns === 'none') {
        scene.style.gridTemplateColumns = prevCols;
        setWarn('Columns invalid — last valid value kept.');
        return;
      }

      // Validate auto-rows
      if (!computed.gridAutoRows) {
        scene.style.gridAutoRows = prevAuto;
        setWarn('auto-rows invalid — last valid value kept.');
        return;
      }

      if (liveCols) liveCols.textContent = cols;
      if (liveAutoRows) liveAutoRows.textContent = autoRows;
      setWarn('');
    };

    applyBtn.addEventListener('click', applyValues);

    resetBtn.addEventListener('click', () => {
      form.elements.cols.value = defaults.cols;
      form.elements.autoRows.value = defaults.autoRows;

      scene.style.gridTemplateColumns = defaults.cols;
      scene.style.gridAutoRows = defaults.autoRows;

      if (liveCols) liveCols.textContent = defaults.cols;
      if (liveAutoRows) liveAutoRows.textContent = defaults.autoRows;

      setWarn('');
    });

    // init
    scene.style.gridTemplateColumns = defaults.cols;
    scene.style.gridAutoRows = defaults.autoRows;
    if (liveCols) liveCols.textContent = defaults.cols;
    if (liveAutoRows) liveAutoRows.textContent = defaults.autoRows;
    setWarn('');
  }

  console.debug('[WebDevTnT] Grid Track Mechanics ready');
})();
