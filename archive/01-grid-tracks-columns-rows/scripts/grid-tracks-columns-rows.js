/* ==========================================================
   02 · Grid Tracks · Template Columns & Rows
   Per-chapter JS only. ui.js handles tab switching.
   ========================================================== */

(function initGrid02() {
  // TAB 1 — block <-> grid toggle with NO visible change (no templates)
  const noopScene = document.querySelector('[data-noop-scene]');
  if (noopScene) {
    const btn = document.querySelector('[data-noop-toggle]');
    const state = document.querySelector('[data-noop-state]');
    const legend = document.querySelector('[data-noop-legend]');

    const setMode = (mode) => {
      noopScene.dataset.mode = mode;
      state.textContent = mode;
      legend.textContent = `display: ${mode};`;
    };

    setMode('block');

    btn?.addEventListener('click', () => {
      setMode(noopScene.dataset.mode === 'block' ? 'grid' : 'block');
    });
  }

  function wirePills(wrapper, selector, onPick) {
    const pills = Array.from(wrapper.querySelectorAll(selector));
    if (!pills.length) return;

    pills.forEach((pill) => {
      pill.addEventListener('click', () => {
        pills.forEach(p => p.classList.remove('active'));
        pill.classList.add('active');
        onPick(pill);
      });
    });
  }

  // TAB 2 — columns
  const colsWrap = document.querySelector('[data-demo="cols"]');
  if (colsWrap) {
    const scene = colsWrap.querySelector('[data-scene]');
    const live = colsWrap.querySelector('[data-live-cols]');
    scene.style.gridTemplateColumns = 'repeat(3, 1fr)';

    wirePills(colsWrap, '[data-cols]', (pill) => {
      const value = pill.getAttribute('data-cols');
      scene.style.gridTemplateColumns = value;
      live.textContent = value;
    });
  }

  // TAB 3 — rows (columns fixed)
  const rowsWrap = document.querySelector('[data-demo="rows"]');
  if (rowsWrap) {
    const scene = rowsWrap.querySelector('[data-scene]');
    const live = rowsWrap.querySelector('[data-live-rows]');
    scene.style.gridTemplateColumns = 'repeat(3, 1fr)';
    scene.style.gridTemplateRows = 'repeat(3, 110px)';

    wirePills(rowsWrap, '[data-rows]', (pill) => {
      const value = pill.getAttribute('data-rows');
      scene.style.gridTemplateRows = value;
      live.textContent = value;
    });
  }

  // TAB 4 — both together
  const bothWrap = document.querySelector('[data-demo="both"]');
  if (bothWrap) {
    const scene = bothWrap.querySelector('[data-scene]');
    const liveCols = bothWrap.querySelector('[data-live-cols]');
    const liveRows = bothWrap.querySelector('[data-live-rows]');

    scene.style.gridTemplateColumns = 'repeat(3, 1fr)';
    scene.style.gridTemplateRows = 'repeat(3, 110px)';

    wirePills(bothWrap, '[data-cols]', (pill) => {
      const value = pill.getAttribute('data-cols');
      scene.style.gridTemplateColumns = value;
      liveCols.textContent = value;
    });

    wirePills(bothWrap, '[data-rows]', (pill) => {
      const value = pill.getAttribute('data-rows');
      scene.style.gridTemplateRows = value;
      liveRows.textContent = value;
    });
  }

  // TAB 5 — your turn
  const yourWrap = document.querySelector('[data-demo="your-turn"]');
  if (yourWrap) {
    const form = yourWrap.querySelector('[data-form]');
    const scene = yourWrap.querySelector('[data-scene]');
    const warn = yourWrap.querySelector('[data-warn]');
    const liveCols = yourWrap.querySelector('[data-live-cols]');
    const liveRows = yourWrap.querySelector('[data-live-rows]');
    const applyBtn = yourWrap.querySelector('[data-apply]');
    const resetBtn = yourWrap.querySelector('[data-reset]');
    const widthRange = yourWrap.querySelector('[data-width]');
    const widthValue = yourWrap.querySelector('[data-width-value]');

    const defaults = { cols: 'repeat(3, 1fr)', rows: 'repeat(3, 110px)', width: 720 };

    const setWarn = (msg = '') => {
      warn.textContent = msg;
      warn.style.color = msg ? 'rgba(255, 180, 220, 0.95)' : '';
    };

    const setWidth = (px) => {
      scene.style.width = `${px}px`;
      widthValue.textContent = String(px);
    };

    const applyFromForm = () => {
      const cols = form.elements.cols.value.trim();
      const rows = form.elements.rows.value.trim();

      if (!cols || !rows) {
        setWarn('Both fields are required.');
        return;
      }

      const prevCols = scene.style.gridTemplateColumns;
      const prevRows = scene.style.gridTemplateRows;

      scene.style.gridTemplateColumns = cols;
      scene.style.gridTemplateRows = rows;

      const computed = getComputedStyle(scene);

      if (!computed.gridTemplateColumns || computed.gridTemplateColumns === 'none') {
        scene.style.gridTemplateColumns = prevCols;
        setWarn('Columns invalid — last valid value kept.');
        return;
      }

      if (!computed.gridTemplateRows || computed.gridTemplateRows === 'none') {
        scene.style.gridTemplateRows = prevRows;
        setWarn('Rows invalid — last valid value kept.');
        return;
      }

      liveCols.textContent = cols;
      liveRows.textContent = rows;
      setWarn('');
    };

    applyBtn.addEventListener('click', applyFromForm);

    resetBtn.addEventListener('click', () => {
      form.elements.cols.value = defaults.cols;
      form.elements.rows.value = defaults.rows;
      widthRange.value = defaults.width;

      scene.style.gridTemplateColumns = defaults.cols;
      scene.style.gridTemplateRows = defaults.rows;

      liveCols.textContent = defaults.cols;
      liveRows.textContent = defaults.rows;

      setWidth(defaults.width);
      setWarn('');
    });

    widthRange.addEventListener('input', () => setWidth(Number(widthRange.value)));

    // init
    scene.style.gridTemplateColumns = defaults.cols;
    scene.style.gridTemplateRows = defaults.rows;
    liveCols.textContent = defaults.cols;
    liveRows.textContent = defaults.rows;
    setWidth(defaults.width);
    setWarn('');
  }

  console.debug('[WebDevTnT] Grid 02 ready');
})();
