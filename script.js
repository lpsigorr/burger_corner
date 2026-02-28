/* ─────────────────────────────────────────────
   BURGER CORNER · script.js
──────────────────────────────────────────────── */

/* ─── NAVBAR SCROLL STATE ─── */
const nav = document.getElementById('nav');
function handleNavScroll() {
  if (window.scrollY > 60) {
    nav.classList.add('scrolled');
  } else {
    nav.classList.remove('scrolled');
  }
}
window.addEventListener('scroll', handleNavScroll, { passive: true });
handleNavScroll();

/* ─── MOBILE NAV TOGGLE ─── */
const navBurger = document.getElementById('navBurger');
const navMobile = document.getElementById('navMobile');
navBurger.addEventListener('click', () => {
  navMobile.classList.toggle('open');
});
// Close mobile nav on link click
navMobile.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navMobile.classList.remove('open');
  });
});

/* ─── HERO PARALLAX ─── */
const heroBg = document.getElementById('heroBg');
function handleParallax() {
  const scrolled = window.scrollY;
  if (scrolled < window.innerHeight) {
    // Subtle parallax: bg moves at 30% of scroll speed
    const offset = scrolled * 0.3;
    heroBg.style.transform = `scale(1.1) translateY(${offset}px)`;
  }
}
window.addEventListener('scroll', handleParallax, { passive: true });

/* ─── SCROLL REVEAL ─── */
const revealElements = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, idx) => {
      if (entry.isIntersecting) {
        // Stagger reveals in the same section
        const siblings = entry.target.parentElement.querySelectorAll('.reveal:not(.visible)');
        let delay = 0;
        siblings.forEach((sib, i) => {
          if (sib === entry.target) delay = i * 80;
        });
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, delay);
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
);
revealElements.forEach(el => revealObserver.observe(el));

/* ─── MOBILE STICKY CTA (hide near contact section) ─── */
const mobileSticky = document.getElementById('mobileSticky');
const contactSection = document.getElementById('contact');
function handleStickyVisibility() {
  if (!contactSection) return;
  const rect = contactSection.getBoundingClientRect();
  // Hide sticky CTA when contact section is visible
  if (rect.top < window.innerHeight * 0.8) {
    mobileSticky.style.opacity = '0';
    mobileSticky.style.pointerEvents = 'none';
  } else {
    mobileSticky.style.opacity = '1';
    mobileSticky.style.pointerEvents = 'auto';
  }
}
window.addEventListener('scroll', handleStickyVisibility, { passive: true });
handleStickyVisibility();

/* ─── SMOOTH SCROLL FOR ANCHOR LINKS ─── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (href === '#') return;
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      const navHeight = nav.offsetHeight;
      const targetPosition = target.getBoundingClientRect().top + window.scrollY - navHeight - 8;
      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
    }
  });
});

/* ─── ACTIVE NAV LINK HIGHLIGHTING ─── */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav__links a');
function setActiveNav() {
  const scrollPos = window.scrollY + nav.offsetHeight + 40;
  let current = '';
  sections.forEach(section => {
    if (scrollPos >= section.offsetTop) {
      current = section.getAttribute('id');
    }
  });
  navLinks.forEach(link => {
    link.style.color = '';
    if (link.getAttribute('href') === `#${current}`) {
      link.style.color = 'var(--accent)';
    }
  });
}
window.addEventListener('scroll', setActiveNav, { passive: true });
setActiveNav();

/* ─── HERO REVEAL ON LOAD ─── */
window.addEventListener('load', () => {
  const heroContent = document.querySelector('.hero__content');
  if (heroContent) {
    heroContent.classList.add('visible');
  }
});