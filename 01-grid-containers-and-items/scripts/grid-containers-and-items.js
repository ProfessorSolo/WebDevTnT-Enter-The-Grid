/* ============================================================
   01 — Grid Containers & Items
   - Keep this demo light: ui.js handles tabs.
   - We only power the “display: block / grid” switch on panel 1.
   ============================================================ */

(() => {
  const panel = document.getElementById('invisible-grid');
  if (!panel) return;

  const track = panel.querySelector('[data-track]');
  const displayReadout = panel.querySelector('[data-readout="display"]');
  const pills = Array.from(panel.querySelectorAll('[data-display]'));

  if (!track || !displayReadout || pills.length === 0) return;

  const setMode = (mode) => {
    track.classList.toggle('is-block', mode === 'block');
    track.classList.toggle('is-grid', mode === 'grid');

    pills.forEach((b) => b.classList.toggle('active', b.dataset.display === mode));
    displayReadout.textContent = mode;
  };

  pills.forEach((btn) => {
    btn.addEventListener('click', () => setMode(btn.dataset.display));
  });

  // default
  setMode('block');
})();
