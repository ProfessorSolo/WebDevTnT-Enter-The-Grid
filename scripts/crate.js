(() => {
  const mouseSrcDefault = '../images/space-mouse-256w.webp';

  const skin = (mouseSrc) => `
    <span class="crate-corner tl" aria-hidden="true"></span>
    <span class="crate-corner tr" aria-hidden="true"></span>
    <span class="crate-corner br" aria-hidden="true"></span>
    <span class="crate-corner bl" aria-hidden="true"></span>

    <span class="crate-edge top" aria-hidden="true"></span>
    <span class="crate-edge right" aria-hidden="true"></span>
    <span class="crate-edge bottom" aria-hidden="true"></span>
    <span class="crate-edge left" aria-hidden="true"></span>

    <img class="crate-mouse" src="${mouseSrc}" alt="" aria-hidden="true" />
  `;

  document.querySelectorAll('.crate').forEach((crate) => {
    if (crate.querySelector('.crate-corner, .crate-edge')) return;

    const mouseOff = crate.dataset.mouse === 'off';
    const mouseSrc = crate.dataset.mouseSrc || mouseSrcDefault;

    crate.insertAdjacentHTML(
      'afterbegin',
      mouseOff ? skin('').replace(/<img[\s\S]*?>/, '') : skin(mouseSrc)
    );
  });
})();
