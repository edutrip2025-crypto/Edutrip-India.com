// One shared photo viewer for school trips and district exposure visits.
(() => {
  const section = document.getElementById('recent-trips');
  const dialog = document.getElementById('recent-trips-viewer');
  if (!section || !dialog) return;
  const photos = Array.from(section.querySelectorAll('[data-recent-photo]'));
  const image = dialog.querySelector('img');
  const caption = dialog.querySelector('figcaption');
  const position = dialog.querySelector('[data-photo-position]');
  let activeIndex = 0;
  let opener;
  const render = () => {
    const photo = photos[activeIndex];
    image.src = photo.dataset.full;
    image.alt = photo.querySelector('img').alt;
    caption.textContent = photo.querySelector('span').textContent;
    position.textContent = `Photo ${activeIndex + 1} of ${photos.length}`;
  };
  const step = (direction) => {
    activeIndex = (activeIndex + direction + photos.length) % photos.length;
    render();
  };
  photos.forEach((photo, index) => photo.addEventListener('click', () => {
    activeIndex = index;
    opener = photo;
    render();
    dialog.showModal();
    dialog.querySelector('[data-close]').focus();
  }));
  dialog.querySelector('[data-close]').addEventListener('click', () => dialog.close());
  dialog.querySelector('[data-previous]').addEventListener('click', () => step(-1));
  dialog.querySelector('[data-next]').addEventListener('click', () => step(1));
  dialog.addEventListener('keydown', (event) => {
    if (event.key === 'Tab') {
      const controls = Array.from(dialog.querySelectorAll('button'));
      const first = controls[0];
      const last = controls[controls.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault();
      step(event.key === 'ArrowRight' ? 1 : -1);
    }
  });
  dialog.addEventListener('click', (event) => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });
  dialog.addEventListener('close', () => {
    image.removeAttribute('src');
    opener?.focus({ preventScroll: true });
  });
})();
