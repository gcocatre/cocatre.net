
const toTop = () => {
  scrollTo(0, 0);
  // let button = document.getElementById('page-top');
}

const showMenu = () => {
  let menu = document.getElementById('menu-container');
  menu.style.visibility = 'visible';
}

const hideMenu = () => {
  let menu = document.getElementById('menu-container');
  menu.style.visibility = 'hidden';
}

