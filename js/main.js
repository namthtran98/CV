// Progressive enhancement flag: scroll-reveal styles apply only when JS runs
document.documentElement.classList.add('js');

// Mobile navigation toggle
const toggle = document.querySelector('.nav-toggle');
const menu = document.getElementById('nav-menu');

if (toggle && menu) {
  toggle.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });

  // Close the menu after a link is chosen
  menu.addEventListener('click', (event) => {
    if (event.target.closest('a')) {
      menu.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    }
  });
}

const revealables = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window) {
  // Reveal each section once, as it enters the viewport
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  revealables.forEach((el) => revealObserver.observe(el));

  // Highlight the nav link of the section currently in view
  const links = document.querySelectorAll('.nav-menu a[href^="#"]');
  const spyObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        links.forEach((link) => {
          const active = link.getAttribute('href') === `#${entry.target.id}`;
          link.classList.toggle('active', active);
          if (active) {
            link.setAttribute('aria-current', 'true');
          } else {
            link.removeAttribute('aria-current');
          }
        });
      }
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  document.querySelectorAll('.page section[id]').forEach((section) => spyObserver.observe(section));
} else {
  revealables.forEach((el) => el.classList.add('visible'));
}

// Keep the footer year current
const year = document.getElementById('year');
if (year) {
  year.textContent = String(new Date().getFullYear());
}
