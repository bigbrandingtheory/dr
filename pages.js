const nav = document.querySelector('#site-nav');
const burger = document.querySelector('#menu-toggle');
const links = document.querySelector('#site-links');

function updateNav() {
  nav.classList.toggle('solid', window.scrollY > 24);
}

updateNav();
window.addEventListener('scroll', updateNav, { passive: true });

burger.addEventListener('click', () => {
  const isOpen = links.classList.toggle('open');
  burger.classList.toggle('x', isOpen);
  burger.setAttribute('aria-expanded', String(isOpen));
});

links.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    links.classList.remove('open');
    burger.classList.remove('x');
    burger.setAttribute('aria-expanded', 'false');
  });
});
