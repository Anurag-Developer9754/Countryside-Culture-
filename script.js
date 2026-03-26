/* =============================
   COUNTRYSIDE CULTURE — script.js
   ============================= */

// ---- NAV SCROLL EFFECT ----
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    nav.classList.add('scrolled');
  } else {
    nav.classList.remove('scrolled');
  }
});

// ---- MOBILE MENU ----
const burger   = document.getElementById('burger');
const mobileMenu = document.getElementById('mobileMenu');
const mobLinks   = document.querySelectorAll('.mob-link');

burger.addEventListener('click', () => {
  const isOpen = mobileMenu.classList.toggle('open');
  document.body.style.overflow = isOpen ? 'hidden' : '';

  // Animate burger to X
  const spans = burger.querySelectorAll('span');
  if (isOpen) {
    spans[0].style.transform = 'translateY(6.5px) rotate(45deg)';
    spans[1].style.opacity   = '0';
    spans[2].style.transform = 'translateY(-6.5px) rotate(-45deg)';
  } else {
    spans[0].style.transform = '';
    spans[1].style.opacity   = '';
    spans[2].style.transform = '';
  }
});

mobLinks.forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
    document.body.style.overflow = '';
    const spans = burger.querySelectorAll('span');
    spans[0].style.transform = '';
    spans[1].style.opacity   = '';
    spans[2].style.transform = '';
  });
});

// ---- SCROLL REVEAL ----
const revealEls = document.querySelectorAll(
  '.about__grid, .about__text, .about__images, ' +
  '.experience__header, .exp-card, ' +
  '.menu__left, .menu__items, .menu-item, ' +
  '.reviews__header, .review-card, ' +
  '.gallery__header, .gal-item, ' +
  '.hours__inner, .hours__left, .hours__table, ' +
  '.reserve__content, ' +
  '.contact__grid, .contact__info, .contact__map, ' +
  '.section-label, .section-title, .pillar, .hours__row'
);

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, idx) => {
    if (entry.isIntersecting) {
      // Stagger children slightly
      const el = entry.target;
      const delay = el.dataset.delay || 0;
      setTimeout(() => {
        el.style.opacity   = '1';
        el.style.transform = 'translateY(0)';
      }, delay);
      observer.unobserve(el);
    }
  });
}, {
  threshold: 0.1,
  rootMargin: '0px 0px -60px 0px'
});

revealEls.forEach((el, index) => {
  el.style.opacity   = '0';
  el.style.transform = 'translateY(35px)';
  el.style.transition = 'opacity 0.75s ease, transform 0.75s ease';
  el.dataset.delay = (index % 5) * 80; // stagger within each viewport
  observer.observe(el);
});

// ---- SMOOTH ACTIVE NAV LINKS ----
const sections = document.querySelectorAll('section[id], div[id="reserve"]');
const navLinks  = document.querySelectorAll('.nav__links a');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.getAttribute('id');
      navLinks.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
      });
    }
  });
}, { threshold: 0.4 });

sections.forEach(section => sectionObserver.observe(section));

// ---- GALLERY LIGHTBOX ----
const galItems = document.querySelectorAll('.gal-item');

galItems.forEach(item => {
  item.addEventListener('click', () => {
    const img = item.querySelector('img');
    if (!img) return;

    const overlay = document.createElement('div');
    overlay.style.cssText = `
      position: fixed; inset: 0; z-index: 9999;
      background: rgba(26,22,18,0.95);
      display: flex; align-items: center; justify-content: center;
      cursor: zoom-out; animation: fadeIn 0.3s ease;
    `;

    const style = document.createElement('style');
    style.textContent = `@keyframes fadeIn { from { opacity: 0 } to { opacity: 1 } }`;
    document.head.appendChild(style);

    const lightImg = document.createElement('img');
    lightImg.src = img.src.replace(/w=\d+/, 'w=1800');
    lightImg.style.cssText = `
      max-width: 90vw; max-height: 90vh;
      object-fit: contain; box-shadow: 0 30px 80px rgba(0,0,0,0.5);
      animation: fadeIn 0.4s 0.1s both;
    `;

    const close = document.createElement('button');
    close.textContent = '✕';
    close.style.cssText = `
      position: fixed; top: 1.5rem; right: 2rem;
      background: none; border: 1px solid rgba(201,169,110,0.5);
      color: #f5f0e8; font-size: 1.2rem;
      width: 44px; height: 44px; cursor: pointer;
      display: flex; align-items: center; justify-content: center;
      transition: background 0.3s;
    `;
    close.addEventListener('mouseenter', () => close.style.background = 'rgba(201,169,110,0.2)');
    close.addEventListener('mouseleave', () => close.style.background = 'none');

    overlay.appendChild(lightImg);
    overlay.appendChild(close);
    document.body.appendChild(overlay);
    document.body.style.overflow = 'hidden';

    const destroy = () => {
      document.body.removeChild(overlay);
      document.body.style.overflow = '';
      document.head.removeChild(style);
    };

    overlay.addEventListener('click', (e) => {
      if (e.target === overlay || e.target === close) destroy();
    });
    document.addEventListener('keydown', function escClose(e) {
      if (e.key === 'Escape') {
        destroy();
        document.removeEventListener('keydown', escClose);
      }
    });
  });
});

// ---- PARALLAX ON HERO (subtle) ----
const heroImg = document.querySelector('.hero__img');
window.addEventListener('scroll', () => {
  if (!heroImg) return;
  const y = window.scrollY;
  heroImg.style.transform = `translateY(${y * 0.25}px) scale(1.0)`;
});

// ---- CURSOR GLOW (desktop only) ----
if (window.innerWidth > 1100) {
  const cursor = document.createElement('div');
  cursor.style.cssText = `
    position: fixed;
    width: 10px; height: 10px;
    border-radius: 50%;
    background: rgba(201,169,110,0.7);
    pointer-events: none;
    z-index: 99999;
    transform: translate(-50%,-50%);
    transition: transform 0.15s ease, width 0.3s, height 0.3s, opacity 0.3s;
    mix-blend-mode: difference;
  `;

  const cursorRing = document.createElement('div');
  cursorRing.style.cssText = `
    position: fixed;
    width: 36px; height: 36px;
    border-radius: 50%;
    border: 1px solid rgba(201,169,110,0.4);
    pointer-events: none;
    z-index: 99998;
    transform: translate(-50%,-50%);
    transition: transform 0.4s ease, width 0.3s, height 0.3s, opacity 0.3s;
  `;

  document.body.appendChild(cursor);
  document.body.appendChild(cursorRing);

  let mx = 0, my = 0, rx = 0, ry = 0;

  document.addEventListener('mousemove', (e) => {
    mx = e.clientX;
    my = e.clientY;
    cursor.style.left = mx + 'px';
    cursor.style.top  = my + 'px';
  });

  // Smooth ring follow
  function animateRing() {
    rx += (mx - rx) * 0.12;
    ry += (my - ry) * 0.12;
    cursorRing.style.left = rx + 'px';
    cursorRing.style.top  = ry + 'px';
    requestAnimationFrame(animateRing);
  }
  animateRing();

  // Scale on hover over clickables
  const clickables = document.querySelectorAll('a, button, .gal-item, .exp-card, .menu-item');
  clickables.forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursorRing.style.width  = '60px';
      cursorRing.style.height = '60px';
      cursorRing.style.borderColor = 'rgba(201,169,110,0.7)';
    });
    el.addEventListener('mouseleave', () => {
      cursorRing.style.width  = '36px';
      cursorRing.style.height = '36px';
      cursorRing.style.borderColor = 'rgba(201,169,110,0.4)';
    });
  });
}

// ---- COUNTER ANIMATION FOR BADGE ----
function animateValue(el, start, end, duration) {
  const range   = end - start;
  const stepTime = Math.abs(Math.floor(duration / range));
  let current = start;
  const timer = setInterval(() => {
    current += 0.1;
    el.textContent = current.toFixed(1);
    if (current >= end) {
      el.textContent = end.toFixed(1);
      clearInterval(timer);
    }
  }, stepTime);
}

const badge = document.querySelector('.about__badge-num');
if (badge) {
  const badgeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateValue(badge, 4.0, 4.4, 1200);
        badgeObserver.unobserve(badge);
      }
    });
  }, { threshold: 0.5 });
  badgeObserver.observe(badge);
}

// ---- ACTIVE NAV STYLE ----
const style = document.createElement('style');
style.textContent = `.nav__links a.active { color: var(--gold) !important; }
.nav__links a.active::after { width: 100% !important; background: var(--gold); }`;
document.head.appendChild(style);

console.log('%cCountryside Culture', 'font-size:2rem;font-family:serif;color:#c9a96e;');
console.log('%cPure Vegetarian Dining — Bhopal', 'color:#8b6340;font-family:sans-serif;');