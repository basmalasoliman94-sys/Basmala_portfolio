const menu = document.getElementById('menu');
const navLinks = document.getElementById('navLinks');
menu.addEventListener('click', () => {
  const opened = navLinks.classList.toggle('open');
  menu.setAttribute('aria-expanded', String(opened));
  menu.setAttribute('aria-label', opened ? 'Close menu' : 'Open menu');
  menu.textContent = opened ? '×' : '☰';
});
navLinks.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  navLinks.classList.remove('open');
  menu.setAttribute('aria-expanded', 'false');
  menu.textContent = '☰';
}));
document.getElementById('year').textContent = new Date().getFullYear();
