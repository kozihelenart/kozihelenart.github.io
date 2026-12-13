const gallery = [...document.querySelectorAll('.zoom')];
const viewer = document.querySelector('dialog');
let position = 0;

if (gallery.length && viewer && viewer.showModal) {
  let photo = viewer.querySelector('img');
  if (!photo) {
    photo = document.createElement('img');
    photo.alt = '';
    viewer.insertBefore(photo, viewer.querySelector('div'));
  }

  const display = index => {
    position = (index + gallery.length) % gallery.length;
    const selected = gallery[position];
    const thumb = selected.querySelector('img');
    photo.src = selected.href;
    photo.alt = thumb ? thumb.alt : '';
    viewer.querySelector('span').textContent = (position + 1) + ' / ' + gallery.length;
  };

  gallery.forEach((link, index) => link.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    display(index);
    viewer.showModal();
  }));
  viewer.querySelector('.close').onclick = () => viewer.close();
  viewer.querySelector('.prev').onclick = () => display(position - 1);
  viewer.querySelector('.next').onclick = () => display(position + 1);
  viewer.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') display(position - 1);
    if (event.key === 'ArrowRight') display(position + 1);
  });
  viewer.addEventListener('click', event => {
    if (event.target === viewer) viewer.close();
  });
  viewer.addEventListener('close', () => {
    photo.removeAttribute('src');
    photo.alt = '';
  });
}
