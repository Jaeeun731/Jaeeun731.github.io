/* ===========================
   HAMBURGER MENU
=========================== */
function toggleMenu() {
  const links = document.getElementById('navLinks');
  const burger = document.getElementById('hamburger');
  links.classList.toggle('open');
  burger.classList.toggle('open');
}

function closeMenu() {
  const links = document.getElementById('navLinks');
  const burger = document.getElementById('hamburger');
  links.classList.remove('open');
  burger.classList.remove('open');
}

// Close menu on outside click
document.addEventListener('click', (e) => {
  const nav = document.getElementById('navbar');
  if (!nav.contains(e.target)) closeMenu();
});

/* ===========================
   NAVBAR SCROLL STATE
=========================== */
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  if (window.scrollY > 24) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
}, { passive: true });

/* ===========================
   SCROLL REVEAL
=========================== */
const revealEls = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      // Stagger children within the same parent
      const siblings = entry.target.parentElement.querySelectorAll('.reveal');
      let delay = 0;
      siblings.forEach((sib, idx) => {
        if (sib === entry.target) delay = idx * 80;
      });
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, delay);
      revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.12,
  rootMargin: '0px 0px -40px 0px'
});

revealEls.forEach(el => revealObserver.observe(el));

/* ===========================
   SMOOTH ACTIVE NAV LINKS
=========================== */
const sections = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(sec => {
    const top = sec.offsetTop - var_navH() - 32;
    if (window.scrollY >= top) current = sec.id;
  });
  navAnchors.forEach(a => {
    a.classList.remove('active');
    if (a.getAttribute('href') === `#${current}`) a.classList.add('active');
  });
}, { passive: true });

function var_navH() {
  return parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')) || 68;
}

/* ===========================
   HERO NAME ENTRANCE
=========================== */
window.addEventListener('load', () => {
  document.querySelectorAll('.hero-content .reveal').forEach((el, i) => {
    setTimeout(() => el.classList.add('visible'), 150 + i * 120);
  });
  // hero scroll hint
  const hint = document.querySelector('.hero-scroll-hint');
  if (hint) setTimeout(() => hint.classList.add('visible'), 900);
});
