
let index = 0;
let current = 0;
const bg1 = document.getElementById('bg1');
const bg2 = document.getElementById('bg2');

function changeBackground() {
  const nextBg = current === 0 ? bg2 : bg1;
  const prevBg = current === 0 ? bg1 : bg2;

  nextBg.style.backgroundImage = `url(${images[index]})`;
  nextBg.classList.add('show');
  prevBg.classList.remove('show');

  current = 1 - current;
  index = (index + 1) % images.length;
}

changeBackground();
setInterval(changeBackground, 5000);
const dropdownParent = document.querySelector('.dropdown-parent');
dropdownParent.addEventListener('click', function (e) {
  e.preventDefault();
  const dropdown = this.querySelector('.dropdown');
  dropdown.style.display = (dropdown.style.display === 'block') ? 'none' : 'block';
});

window.addEventListener('click', function (e) {
  if (!dropdownParent.contains(e.target)) {
    dropdownParent.querySelector('.dropdown').style.display = 'none';
  }
});