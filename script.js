var galery = document.getElementById('allPhotos');
var nodes = galery.getElementsByClassName('photo');
var selected = 0;

document.addEventListener('keydown', function(e) {
  if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
    select(selected + 1);
  }
  if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
    select(selected - 1);
  }
  e.preventDefault();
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
