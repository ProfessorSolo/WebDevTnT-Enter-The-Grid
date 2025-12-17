/* ==========================================================
   03 · Grid Flow Control (Chapter JS)
   - On brand: pill buttons
   - Scoped per panel
   ========================================================== */

(function initGridFlowControl(){
  const norm = (v) => String(v || '').trim().toLowerCase().replace(/\s+/g, ' ');
  const setActive = (groupEl, btn) => {
    groupEl.querySelectorAll('.pill').forEach(b => b.classList.remove('is-active'));
    btn.classList.add('is-active');
  };

  // Column flow panel
  const colPanel = document.getElementById('column-flow');
  if (colPanel){
    const scene = colPanel.querySelector('[data-scene]');
    const group = colPanel.querySelector('.pill-row');
    const live = colPanel.querySelector('[data-live-flow]');
    if (scene && group){
      group.querySelectorAll('[data-flow]').forEach(btn => {
        btn.addEventListener('click', () => {
          const v = norm(btn.dataset.flow);
          scene.style.gridAutoFlow = v === 'column' ? 'column' : 'row';
          setActive(group, btn);
          if (live) live.textContent = scene.style.gridAutoFlow || v;
        });
      });
    }
  }

  // Dense packing panel
  const densePanel = document.getElementById('dense-packing');
  if (densePanel){
    const scene = densePanel.querySelector('[data-scene]');
    const group = densePanel.querySelector('.pill-row');
    const live = densePanel.querySelector('[data-live-dense]');
    if (scene && group){
      group.querySelectorAll('[data-dense]').forEach(btn => {
        btn.addEventListener('click', () => {
          const on = btn.dataset.dense === 'on';
          scene.style.gridAutoFlow = on ? 'row dense' : 'row';
          setActive(group, btn);
          if (live) live.textContent = on ? ' dense' : '';
        });
      });
      if (live) live.textContent = '';
    }
  }

  console.debug('[WebDevTnT] 03-grid-flow-control loaded');
})();