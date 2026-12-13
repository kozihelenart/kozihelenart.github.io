const gallery = [...document.querySelectorAll('.zoom')];
const viewer = document.querySelector('dialog');
const photo = viewer.querySelector('img');
let position = 0;

function display(index) {
  position = (index + gallery.length) % gallery.length;
  const selected = gallery[position];
  photo.src = selected.href;
  photo.alt = selected.querySelector('img').alt;
  viewer.querySelector('span').textContent = (position + 1) + ' / ' + gallery.length;
}

if (gallery.length && viewer.showModal) {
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
}
