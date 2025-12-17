/* Chapter 02 — grid-template-columns & rows */
(() => {
  const q = (sel, root = document) => root.querySelector(sel);
  const qa = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  // Panel 1 (switch)
  const panelSwitch = q('[data-panel="switch"]');
  const sceneSwitch = q('#gridScene');
  const statusDisplay = q('#statusDisplay');
  qa('[data-display]', panelSwitch).forEach(btn => {
    btn.addEventListener('click', () => {
      qa('[data-display]', panelSwitch).forEach(b => b.classList.remove('is-active'));
      btn.classList.add('is-active');

      const mode = btn.dataset.display;
      if (mode === 'grid') {
        sceneSwitch.style.display = 'grid';
        sceneSwitch.style.gridTemplateColumns = '';
        sceneSwitch.style.gridTemplateRows = '';
        sceneSwitch.style.gap = '0px';
        statusDisplay.textContent = 'display: grid;';
      } else {
        sceneSwitch.style.display = 'block';
        sceneSwitch.style.gridTemplateColumns = '';
        sceneSwitch.style.gridTemplateRows = '';
        sceneSwitch.style.gap = '';
        statusDisplay.textContent = 'display: block;';
      }
    });
  });

  // Helper for pill groups (columns/rows)
  function wirePillRecipe(panelSel, btnAttr, applyFn) {
    const panel = q(panelSel);
    if (!panel) return;
    const buttons = qa(`[${btnAttr}]`, panel);
    buttons.forEach(btn => {
      btn.addEventListener('click', () => {
        buttons.forEach(b => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        applyFn(btn.getAttribute(btnAttr));
      });
    });
    // apply initial
    const active = buttons.find(b => b.classList.contains('is-active')) || buttons[0];
    if (active) applyFn(active.getAttribute(btnAttr));
  }

  function wireGap(panelSel, axis) {
    const panel = q(panelSel);
    const slider = q(`input[data-gap-axis="${axis}"]`, panel);
    const readout = q(`[data-gap-readout="${axis}"]`, panel);
    return {
      slider,
      set(val) {
        slider.value = val;
        readout.textContent = String(val);
      }
    };
  }

  // Panel 2 (cols)
  const panelCols = q('[data-panel="cols"]');
  const sceneCols = q('[data-panel="cols"] .grid-scene');
  const statusCols = q('#statusCols');
  const codeCols = q('#codeCols');
  const codeColGap = q('#codeColGap');
  const colGap = wireGap('[data-panel="cols"]', 'column');

  // force grid
  sceneCols.style.display = 'grid';
  sceneCols.style.gridTemplateRows = '';
  sceneCols.style.gridTemplateColumns = '160px 1fr 1fr';
  sceneCols.style.rowGap = '16px';
  sceneCols.style.columnGap = '16px';

  wirePillRecipe('[data-panel="cols"]', 'data-cols', (value) => {
    sceneCols.style.gridTemplateColumns = value;
    statusCols.textContent = `grid-template-columns: ${value};`;
    codeCols.textContent = value;
  });

  colGap.slider.addEventListener('input', () => {
    const v = colGap.slider.value;
    colGap.set(v);
    sceneCols.style.columnGap = `${v}px`;
    codeColGap.textContent = v;
  });

  // Panel 3 (rows)
  const panelRows = q('[data-panel="rows"]');
  const sceneRows = q('[data-panel="rows"] .grid-scene');
  const statusRows = q('#statusRows');
  const codeRows = q('#codeRows');
  const codeRowGap = q('#codeRowGap');
  const rowGap = wireGap('[data-panel="rows"]', 'row');

  sceneRows.style.display = 'grid';
  sceneRows.style.gridTemplateColumns = '1fr 1fr 1fr';
  sceneRows.style.gridTemplateRows = '70px 120px 70px';
  sceneRows.style.rowGap = '16px';
  sceneRows.style.columnGap = '16px';

  wirePillRecipe('[data-panel="rows"]', 'data-rows', (value) => {
    sceneRows.style.gridTemplateRows = value;
    statusRows.textContent = `grid-template-rows: ${value};`;
    codeRows.textContent = value;
  });

  rowGap.slider.addEventListener('input', () => {
    const v = rowGap.slider.value;
    rowGap.set(v);
    sceneRows.style.rowGap = `${v}px`;
    codeRowGap.textContent = v;
  });

  // Panel 4 (both)
  const bothScene = q('#bothScene');
  const bothCols = q('#bothCols');
  const bothRows = q('#bothRows');
  const bothGap = q('#bothGap');
  const bothGapReadout = q('#bothGapReadout');

  const statusBothCols = q('#statusBothCols');
  const statusBothRows = q('#statusBothRows');
  const codeBothCols = q('#codeBothCols');
  const codeBothRows = q('#codeBothRows');
  const codeBothGap = q('#codeBothGap');

  function applyBoth() {
    const cols = bothCols.value;
    const rows = bothRows.value;
    const gap = bothGap.value;

    bothScene.style.display = 'grid';
    bothScene.style.gridTemplateColumns = cols;
    bothScene.style.gridTemplateRows = rows;
    bothScene.style.gap = `${gap}px`;

    statusBothCols.textContent = `grid-template-columns: ${cols};`;
    statusBothRows.textContent = `grid-template-rows: ${rows};`;

    codeBothCols.textContent = cols;
    codeBothRows.textContent = rows;
    codeBothGap.textContent = gap;
    bothGapReadout.textContent = gap;
  }

  [bothCols, bothRows].forEach(el => el.addEventListener('change', applyBoth));
  bothGap.addEventListener('input', applyBoth);
  applyBoth();
})();
