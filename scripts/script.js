
const toTop = () => {
  scrollTo(0, 0);
  // let button = document.getElementById('page-top');
}

const showMenu = () => {
  let menu = document.getElementById('menu-container');
  menu.style.display = 'block';
}

const hideMenu = () => {
  let menu = document.getElementById('menu-container');
  menu.style.display = 'none';
}

const showLargeAvatar = () => {
  let element = document.getElementById('large-avatar-container');
  element.style.display = 'flex';
  console.log('showLargeAvatar()');
}

const hideLargeAvatar = () => {
  let element = document.getElementById('large-avatar-container');
  element.style.display = 'none';
  console.log('hideLargeAvatar()');
}
