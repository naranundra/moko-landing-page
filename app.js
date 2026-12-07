// Хэрэглэгчийн төрөл солих товчнууд.
document.querySelectorAll('.tabs button').forEach((button) => {
  button.addEventListener('click', () => {
    document.querySelectorAll('.tabs button').forEach((b) => b.setAttribute('aria-pressed', String(b === button)));
    document.getElementById('who-title').textContent = button.dataset.t;
    document.getElementById('who-text').textContent = button.dataset.x;
  });
});

// Утсан дээрх ☰ цэс.
const burger = document.querySelector('.burger');
const menu = document.getElementById('menu');
const setMenu = (open) => {
  menu.classList.toggle('open', open);
  burger.setAttribute('aria-expanded', String(open));
};
burger.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
document.addEventListener('click', (e) => {
  if (!burger.contains(e.target) && (!menu.contains(e.target) || e.target.closest('a'))) setMenu(false);
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') setMenu(false);
});
