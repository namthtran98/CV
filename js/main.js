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
} else {
  revealables.forEach((el) => el.classList.add('visible'));
}

// Highlight the nav link of the section under the viewport centre line
const links = [...document.querySelectorAll('.nav-menu a[href^="#"]')];
const spySections = [...document.querySelectorAll('.page section[id]')];

const updateSpy = () => {
  const line = window.innerHeight * 0.5;
  // The active section is the last one that has started above the centre
  // line, so the highlight never drops between sections
  let currentId = spySections.length ? spySections[0].id : null;
  spySections.forEach((section) => {
    if (section.getBoundingClientRect().top <= line) {
      currentId = section.id;
    }
  });
  // At the very bottom of the page, highlight the last section
  if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
    currentId = spySections[spySections.length - 1].id;
  }
  links.forEach((link) => {
    const active = currentId !== null && link.getAttribute('href') === `#${currentId}`;
    link.classList.toggle('active', active);
    if (active) {
      link.setAttribute('aria-current', 'true');
    } else {
      link.removeAttribute('aria-current');
    }
  });
};

document.addEventListener('scroll', () => requestAnimationFrame(updateSpy), { passive: true });
updateSpy();

// Keep the footer year current
const year = document.getElementById('year');
if (year) {
  year.textContent = String(new Date().getFullYear());
}
