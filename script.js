let photos = [
  '_GCZ0940.avif',
  '_MG_7830.avif',
  '_GCZ1559.avif',
  '_GCZ4982.avif',
];

let orientations = [
  'portrait',
  'landscape',
  'portrait',
  'landscape',
];

let currentPhoto = document.getElementById('currentPhoto');
let selected = 0;
let ticking = false;

document.addEventListener('keydown', (event) => {
  if (!ticking) {
      if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      select(selected + 1);
    }
    if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      select(selected - 1);
    }
    event.preventDefault();
    setTimeout(() => {
      ticking = false;
    }, 100);
    ticking = true;
  }
});

function previous() {
  select(selected - 1);
}

function next() {
  select(selected + 1);
}

function select(index) {
  if (index < 0) {
    selected = photos.length - 1;
  } else if (index >= photos.length) {
    selected = 0;
  } else {
    selected = index;
  }
  currentPhoto.src = photos[selected];
  currentPhoto.className = orientations[selected];
}
