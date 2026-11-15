let gallery = document.getElementById('allPhotos');
let nodes = gallery.getElementsByClassName('photo');
let selected = 0;
let ticking = false;

document.addEventListener('keydown', function(event) {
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

function select(index) {
  if (index < 0) {
    selected = nodes.length - 1;
  } else if (index >= nodes.length) {
    selected = 0;
  } else {
    selected = index;
  }
  nodes[selected].scrollIntoView();
}
