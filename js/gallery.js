const cards = [...document.querySelectorAll('.card')];
const filters = document.querySelector('.filters');
const viewer = document.querySelector('dialog');
const photo = viewer.querySelector('img');
const [closePhoto, previousPhoto, nextPhoto] = viewer.querySelectorAll('button');
let selected;

if (filters) {
  filters.hidden = false;
  for (const button of filters.children) {
    button.onclick = () => {
      for (const option of filters.children) option.setAttribute('aria-pressed', option === button);
      for (const card of cards) {
        card.hidden = button !== filters.firstElementChild && card.dataset.category !== button.textContent;
      }
    };
  }
}

function displayPhoto(card) {
  selected = card;
  photo.src = card.href;
  photo.alt = card.querySelector('img').alt;
  viewer.querySelector('span').textContent = card.querySelector('span').firstChild.textContent;
  previousPhoto.hidden = nextPhoto.hidden = cards.filter(item => !item.hidden).length < 2;
}

function stepPhoto(direction) {
  const visible = cards.filter(card => !card.hidden);
  displayPhoto(visible[(visible.indexOf(selected) + direction + visible.length) % visible.length]);
}

for (const card of cards) {
  card.onclick = event => {
    if (!viewer.showModal || event.ctrlKey || event.metaKey) return;
    event.preventDefault();
    displayPhoto(card);
    viewer.showModal();
  };
}
closePhoto.onclick = () => viewer.close();
previousPhoto.onclick = () => stepPhoto(-1);
nextPhoto.onclick = () => stepPhoto(1);
viewer.onkeydown = event => {
  if (event.key === 'ArrowLeft') stepPhoto(-1);
  if (event.key === 'ArrowRight') stepPhoto(1);
};
viewer.onclick = event => {
  if (event.target === viewer) viewer.close();
};
