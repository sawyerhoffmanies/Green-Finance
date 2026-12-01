const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
const navItems = [...document.querySelectorAll('.nav-link')];
const sections = [...document.querySelectorAll('main section[id]')];

menuToggle?.addEventListener('click', () => {
  const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!isOpen));
  navLinks?.classList.toggle('is-open', !isOpen);
});

navItems.forEach((item) => item.addEventListener('click', () => {
  menuToggle?.setAttribute('aria-expanded', 'false');
  navLinks?.classList.remove('is-open');
}));

const setActiveLink = () => {
  const marker = window.scrollY + window.innerHeight * 0.35;
  let current = 'home';
  sections.forEach((section) => {
    if (marker >= section.offsetTop) current = section.id;
  });
  navItems.forEach((item) => item.classList.toggle('is-active', item.getAttribute('href') === `#${current}`));
};

window.addEventListener('scroll', setActiveLink, { passive: true });
setActiveLink();

document.querySelector('#current-year').textContent = new Date().getFullYear();
