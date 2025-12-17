/* ============================================================
   02 · Grid Template Columns & Rows
   Contract: do not touch demo shell or tab system (ui.js owns tabs).
   This file only wires per-panel controls.
   ============================================================ */
(function () {
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function setActive(btn) {
    const row = btn.closest('.pill-row');
    if (!row) return;
    $$('.pill', row).forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
  }

  // Flip switch: block <-> grid (no templates)
  const flip = $('#flip-switch');
  if (flip) {
    const scene = $('[data-scene]', flip);
    $$('.pill[data-display]', flip).forEach((btn) => {
      btn.addEventListener('click', () => {
        setActive(btn);
        const mode = btn.dataset.display;
        if (mode === 'grid') {
          scene.style.display = 'grid';
          scene.style.gridTemplateColumns = '';
          scene.style.gridTemplateRows = '';
          scene.classList.add('is-grid');
        } else {
          scene.style.display = 'block';
          scene.classList.remove('is-grid');
        }
      });
    });
  }

  // Template columns
  const colsPanel = $('#template-columns');
  if (colsPanel) {
    const scene = $('[data-scene]', colsPanel);
    const mid = $('[data-col-mid]', colsPanel);
    const out = $('[data-col-mid-out]', colsPanel);

    function applyCols(templateStr) {
      const parts = templateStr.trim().split(/\s+/);
      if (parts.length !== 3) return;
      parts[1] = `${mid.value}px`;
      scene.style.gridTemplateColumns = parts.join(' ');
      if (out) out.textContent = `${mid.value}px`;
    }

    $$('.pill[data-cols]', colsPanel).forEach((btn) => {
      btn.addEventListener('click', () => {
        setActive(btn);
        const parts = btn.dataset.cols.split(/\s+/);
        const m = parseInt(parts[1], 10);
        if (!Number.isNaN(m)) mid.value = String(m);
        applyCols(btn.dataset.cols);
      });
    });

    if (mid) {
      mid.addEventListener('input', () => {
        const active = $('.pill.active[data-cols]', colsPanel);
        applyCols(active ? active.dataset.cols : '120px 120px 120px');
      });
      if (out) out.textContent = `${mid.value}px`;
    }
  }

  // Template rows
  const rowsPanel = $('#template-rows');
  if (rowsPanel) {
    const scene = $('[data-scene]', rowsPanel);
    const mid = $('[data-row-mid]', rowsPanel);
    const out = $('[data-row-mid-out]', rowsPanel);

    function applyRows(templateStr) {
      const parts = templateStr.trim().split(/\s+/);
      if (parts.length !== 3) return;
      parts[1] = `${mid.value}px`;
      scene.style.gridTemplateRows = parts.join(' ');
      if (out) out.textContent = `${mid.value}px`;
    }

    $$('.pill[data-rows]', rowsPanel).forEach((btn) => {
      btn.addEventListener('click', () => {
        setActive(btn);
        const parts = btn.dataset.rows.split(/\s+/);
        const m = parseInt(parts[1], 10);
        if (!Number.isNaN(m)) mid.value = String(m);
        applyRows(btn.dataset.rows);
      });
    });

    if (mid) {
      mid.addEventListener('input', () => {
        const active = $('.pill.active[data-rows]', rowsPanel);
        applyRows(active ? active.dataset.rows : '80px 80px 80px');
      });
      if (out) out.textContent = `${mid.value}px`;
    }
  }

  // Combine tracks
  const both = $('#combine-tracks');
  if (both) {
    const scene = $('[data-scene]', both);
    const colsSel = $('[data-cols-select]', both);
    const rowsSel = $('[data-rows-select]', both);

    function apply() {
      scene.style.gridTemplateColumns = colsSel.value;
      scene.style.gridTemplateRows = rowsSel.value;
    }

    colsSel.addEventListener('change', apply);
    rowsSel.addEventListener('change', apply);
    apply();
  }

  console.debug('[WebDevTnT] 02-grid-template-columns-and-rows loaded');
})();
