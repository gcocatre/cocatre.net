// window.matchMedia("(dynamic-range: standard)").matches

let expandedHeader = false;

function expandHeader() {
  if (expandedHeader) {
    expandedHeader = false;
    document.getElementById('expandedHeader').style.display = 'none';
    document.getElementById('expandedHeader').className = 'compacted';
    document.getElementById('compactedHeader').style.display = 'block';
    document.getElementById('compactedHeader').className = 'expanded';
  } else {
    expandedHeader = true;
    document.getElementById('compactedHeader').style.display = 'none';
    document.getElementById('compactedHeader').className = 'compacted';
    document.getElementById('expandedHeader').style.display = 'block';
    document.getElementById('expandedHeader').className = 'expanded';
  }
}

let photos = [
  '/images/portraits/_GCZ0940.avif',
  '/images/architecture/_MG_7830.avif',
  '/images/concerts/BiZE/_GCZ1559.avif',
  '/images/concerts/Roadback/_GCZ4982.avif',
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
