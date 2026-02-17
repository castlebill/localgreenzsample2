/* ═══════════════════════════════════════
   LOCAL GREENZ — Main JS v2
═══════════════════════════════════════ */

// ── Header: stick on scroll ─────────────
const header = document.getElementById('header');
const onScroll = () => {
  header.classList.toggle('stuck', window.scrollY > 48);
};
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// ── Burger menu ──────────────────────────
const burger = document.getElementById('burger');
const mobileMenu = document.getElementById('mobileMenu');

burger.addEventListener('click', () => {
  const open = mobileMenu.classList.toggle('open');
  const spans = burger.querySelectorAll('span');
  burger.setAttribute('aria-expanded', open);
  if (open) {
    spans[0].style.cssText = 'transform: rotate(45deg) translate(5px,5px)';
    spans[1].style.cssText = 'transform: rotate(-45deg) translate(5px,-5px)';
  } else {
    spans[0].style.cssText = '';
    spans[1].style.cssText = '';
  }
});

// Close mobile menu on link click
mobileMenu.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
    burger.querySelectorAll('span').forEach(s => s.style.cssText = '');
  });
});

// ── Smooth anchor scroll ─────────────────
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const id = a.getAttribute('href').slice(1);
    const target = document.getElementById(id);
    if (target) {
      e.preventDefault();
      window.scrollTo({
        top: target.getBoundingClientRect().top + window.scrollY - 84,
        behavior: 'smooth'
      });
    }
  });
});

// ── Intersection Observer: scroll reveal ─
const revealObs = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('on');
      revealObs.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -48px 0px' });

document.querySelectorAll('.sr').forEach(el => revealObs.observe(el));

// ── Staggered nopes reveal ────────────────
const nopesObs = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      document.querySelectorAll('.nope').forEach((el, i) => {
        setTimeout(() => el.classList.add('on'), i * 120);
      });
      nopesObs.disconnect();
    }
  });
}, { threshold: 0.15 });

const firstNope = document.querySelector('.nope');
if (firstNope) nopesObs.observe(firstNope);

// ── Staggered reviews ─────────────────────
const reviewsObs = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      document.querySelectorAll('.review').forEach((el, i) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = `opacity 0.5s ease ${i * 100}ms, transform 0.5s ease ${i * 100}ms`;
        setTimeout(() => {
          el.style.opacity = '1';
          el.style.transform = 'translateY(0)';
        }, i * 100 + 50);
      });
      reviewsObs.disconnect();
    }
  });
}, { threshold: 0.12 });

const firstReview = document.querySelector('.review');
if (firstReview) reviewsObs.observe(firstReview);

// ── Staggered essentials cards ────────────
const essObs = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      document.querySelectorAll('.ess-card').forEach((el, i) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(24px)';
        el.style.transition = `opacity 0.55s ease ${i * 80}ms, transform 0.55s ease ${i * 80}ms, box-shadow 0.3s ease, border-color 0.3s ease`;
        setTimeout(() => {
          el.style.opacity = '1';
          el.style.transform = 'translateY(0)';
        }, i * 80 + 50);
      });
      essObs.disconnect();
    }
  });
}, { threshold: 0.1 });

const firstEss = document.querySelector('.ess-card');
if (firstEss) essObs.observe(firstEss);

// ── Add sr classes dynamically ────────────
const srTargets = [
  { selector: '.philosophy__intro', mod: '' },
  { selector: '.pullquote',         mod: '' },
  { selector: '.essentials__head',  mod: '' },
  { selector: '.essentials__shopify-banner', mod: '' },
  { selector: '.harmony__message',  mod: 'sr--right' },
  { selector: '.saverbag__left',    mod: 'sr--left' },
  { selector: '.saverbag__right',   mod: 'sr--right' },
  { selector: '.community__head',   mod: '' },
  { selector: '.community__cta',    mod: '' },
  { selector: '.bag-visual',        mod: '' },
  { selector: '.finalcta__inner',   mod: '' },
];

srTargets.forEach(({ selector, mod }) => {
  document.querySelectorAll(selector).forEach(el => {
    el.classList.add('sr');
    if (mod) el.classList.add(mod);
    revealObs.observe(el);
  });
});

// ── Greenz Circle form ────────────────────
const circleForm = document.getElementById('circleForm');
if (circleForm) {
  circleForm.addEventListener('submit', e => {
    e.preventDefault();
    const input = circleForm.querySelector('.circle-form__input');
    const btn   = circleForm.querySelector('.circle-form__btn');
    if (!input.value.trim()) return;

    btn.textContent = 'Joining…';
    btn.disabled = true;
    btn.style.opacity = '0.7';

    setTimeout(() => {
      btn.textContent = '✓ You're in!';
      btn.style.opacity = '1';
      btn.style.background = 'var(--g-mid)';
      input.value = '';
      input.placeholder = 'Check your email for your 10% code 🌿';
    }, 1100);
  });
}

// ── Floating WA: hide near footer ─────────
const waFloat = document.getElementById('waFloat');
const footer  = document.querySelector('.footer');
if (waFloat && footer) {
  const footerObs = new IntersectionObserver(([entry]) => {
    waFloat.style.opacity = entry.isIntersecting ? '0' : '1';
    waFloat.style.pointerEvents = entry.isIntersecting ? 'none' : 'auto';
  }, { threshold: 0.1 });
  footerObs.observe(footer);
}

// Dev console signature
console.log('%c🌿 Local Greenz Market', 'color:#3D7A23;font-size:20px;font-weight:bold');
console.log('%cClean Wellness · Honest Food · Nairobi', 'color:#C8A227;font-size:11px');
