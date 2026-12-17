const cards = [...document.querySelectorAll('.card')];
const filters = document.querySelector('.filters');
const viewer = document.querySelector('dialog');
const photo = viewer.querySelector('img');
const [closePhoto, previousPhoto, nextPhoto] = viewer.querySelectorAll('button');
let selected;

if (filters) {
  const options = [...filters.children];
  const slug = button => button.textContent.toLocaleLowerCase('tr').replaceAll(' ', '-');

  function applyFilter(selected) {
    for (const option of options) option.setAttribute('aria-pressed', option === selected);
    for (const card of cards) {
      card.hidden = selected !== options[0] && card.dataset.category !== selected.textContent;
    }
  }

  function readFilter() {
    const category = new URL(location.href).searchParams.get('alan');
    applyFilter(options.find(option => slug(option) === category) || options[0]);
  }

  for (const button of options) {
    button.onclick = () => {
      const url = new URL(location.href);
      if (button === options[0]) url.searchParams.delete('alan');
      else url.searchParams.set('alan', slug(button));
      history.replaceState(null, '', url);
      applyFilter(button);
    };
  }
  readFilter();
  filters.hidden = false;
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
