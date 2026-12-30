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

// Command palette
const palette = document.getElementById('command-palette');
const paletteTrigger = document.querySelector('.command-trigger');
const paletteInput = document.getElementById('command-input');
const paletteList = document.getElementById('command-list');
const paletteEmpty = document.getElementById('command-empty');

const COMMANDS = [
  {
    label: 'About',
    hint: 'Section 01',
    href: '#about',
    keywords: 'about overview profile introduction who',
  },
  {
    label: 'Skills',
    hint: 'Section 02',
    href: '#skills',
    keywords: 'skills technologies tools stack programming testing systems',
  },
  {
    label: 'Experience',
    hint: 'Section 03',
    href: '#experience',
    keywords: 'experience jobs work history employment',
  },
  {
    label: 'Projects',
    hint: 'Section 04',
    href: '#projects',
    keywords: 'projects portfolio automation work',
  },
  {
    label: 'Education & certifications',
    hint: 'Section 05',
    href: '#education',
    keywords: 'education degree university certifications istqb toeic',
  },
  {
    label: 'Contact',
    hint: 'Section 06',
    href: '#contact',
    keywords: 'contact get in touch reach',
  },
  {
    label: 'Email Nam',
    hint: 'tranthanhnam.tpqn@gmail.com',
    href: 'mailto:tranthanhnam.tpqn@gmail.com',
    keywords: 'email mail message contact',
  },
  {
    label: 'Call Nam',
    hint: '0947 591 723',
    href: 'tel:0947591723',
    keywords: 'phone call mobile contact',
  },
  {
    label: 'GitHub',
    hint: 'github.com/namthtran98',
    href: 'https://github.com/namthtran98',
    keywords: 'github code repositories social',
    external: true,
  },
  {
    label: 'LinkedIn',
    hint: 'linkedin.com/in/nam-tran-a11665172',
    href: 'https://www.linkedin.com/in/nam-tran-a11665172',
    keywords: 'linkedin professional network social',
    external: true,
  },
  {
    label: 'Back to top',
    hint: 'Page top',
    href: '#top',
    keywords: 'top home start beginning',
  },
];

if (palette && paletteTrigger && paletteInput && paletteList && paletteEmpty) {
  if (typeof palette.showModal !== 'function') {
    paletteTrigger.hidden = true;
  } else {
    let lastFocused = null;
    let filteredCommands = [];
    let activeIndex = -1;

    const setActive = (index) => {
      activeIndex = index;
      const items = paletteList.children;

      for (let i = 0; i < items.length; i += 1) {
        items[i].setAttribute('aria-selected', i === activeIndex ? 'true' : 'false');
      }

      const activeItem = paletteList.children[activeIndex];
      if (activeItem) {
        paletteInput.setAttribute('aria-activedescendant', activeItem.id);
        activeItem.scrollIntoView({ block: 'nearest' });
      } else {
        paletteInput.removeAttribute('aria-activedescendant');
      }
    };

    const closePalette = () => {
      if (palette.open) {
        palette.close();
      }
    };

    const runCommand = (command) => {
      if (!command) {
        return;
      }

      closePalette();

      const link = document.createElement('a');
      link.href = command.href;
      if (command.external) {
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
      }
      document.body.appendChild(link);
      link.click();
      link.remove();
    };

    const renderCommands = () => {
      paletteList.replaceChildren();

      filteredCommands.forEach((command, index) => {
        const item = document.createElement('li');
        item.className = 'command-item';
        item.id = `command-option-${index}`;
        item.setAttribute('role', 'option');
        item.setAttribute('aria-selected', 'false');

        const label = document.createElement('span');
        label.className = 'command-item-label';
        label.textContent = command.label;

        const hint = document.createElement('span');
        hint.className = 'command-item-hint';
        hint.textContent = command.hint;

        item.append(label, hint);
        item.addEventListener('mouseenter', () => setActive(index));
        item.addEventListener('click', () => runCommand(command));
        paletteList.appendChild(item);
      });

      const hasResults = filteredCommands.length > 0;
      paletteEmpty.hidden = hasResults;
      setActive(hasResults ? 0 : -1);
    };

    const filterCommands = () => {
      const terms = paletteInput.value.toLowerCase().split(/\s+/).filter(Boolean);
      filteredCommands = COMMANDS.filter((command) => {
        const haystack = `${command.label} ${command.hint} ${command.keywords}`.toLowerCase();
        return terms.every((term) => haystack.includes(term));
      });
      renderCommands();
    };

    const openPalette = () => {
      if (palette.open) {
        return;
      }
      lastFocused =
        document.activeElement instanceof HTMLElement && document.activeElement !== document.body
          ? document.activeElement
          : null;
      paletteInput.value = '';
      filterCommands();
      document.body.classList.add('command-open');
      palette.showModal();
      paletteList.scrollTop = 0;
      paletteInput.focus();
    };

    paletteTrigger.addEventListener('click', openPalette);
    paletteInput.addEventListener('input', filterCommands);

    paletteInput.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowDown') {
        if (filteredCommands.length === 0) {
          return;
        }
        event.preventDefault();
        setActive((activeIndex + 1) % filteredCommands.length);
      } else if (event.key === 'ArrowUp') {
        if (filteredCommands.length === 0) {
          return;
        }
        event.preventDefault();
        setActive((activeIndex - 1 + filteredCommands.length) % filteredCommands.length);
      } else if (event.key === 'Enter') {
        if (activeIndex < 0 || activeIndex >= filteredCommands.length) {
          return;
        }
        event.preventDefault();
        runCommand(filteredCommands[activeIndex]);
      }
    });

    palette.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closePalette();
      }
    });

    document.addEventListener('keydown', (event) => {
      if (
        event.key !== '/' ||
        event.isComposing ||
        event.ctrlKey ||
        event.metaKey ||
        event.altKey ||
        palette.open
      ) {
        return;
      }

      const target = event.target;
      if (
        target instanceof Element &&
        (target.closest('input, textarea, select, [contenteditable="true"]') ||
          target.isContentEditable)
      ) {
        return;
      }

      event.preventDefault();
      openPalette();
    });

    palette.addEventListener('click', (event) => {
      if (event.target === palette) {
        closePalette();
      }
    });

    palette.addEventListener('close', () => {
      document.body.classList.remove('command-open');
      paletteInput.value = '';
      if (lastFocused && lastFocused.isConnected) {
        lastFocused.focus();
      }
      lastFocused = null;
    });
  }
}
