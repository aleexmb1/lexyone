/* ═══════════════════════════════════════
   LEXYONE — main.js
   Nav, FAQ, Pricing toggle, Animations (GSAP)
═══════════════════════════════════════ */
'use strict';

/* ── Nav solid on scroll ── */
function initNav() {
  const nav = document.getElementById('nav');
  const burger = document.getElementById('nav-burger');
  const drawer = document.getElementById('nav-drawer');
  if (!nav) return;

  const solidHandler = () => nav.classList.toggle('solid', window.scrollY > 20);
  window.addEventListener('scroll', solidHandler, { passive: true });
  solidHandler();

  if (burger && drawer) {
    burger.addEventListener('click', () => {
      const open = drawer.classList.toggle('open');
      burger.classList.toggle('open', open);
      document.body.style.overflow = open ? 'hidden' : '';
    });
    drawer.querySelectorAll('a, button').forEach(el => {
      el.addEventListener('click', () => {
        drawer.classList.remove('open');
        burger.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }
}

/* ── FAQ accordion ── */
function initFAQ() {
  document.querySelectorAll('.faq-item').forEach(item => {
    const q = item.querySelector('.faq-q');
    if (!q) return;
    q.addEventListener('click', () => {
      const wasOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
      if (!wasOpen) item.classList.add('open');
    });
  });
}

/* ── Pricing toggle (Monthly / Yearly) ── */
function initPricing() {
  const track = document.getElementById('price-toggle');
  const labelY = document.getElementById('label-yearly');
  const labelM = document.getElementById('label-monthly');
  if (!track) return;

  let isYearly = false;

  const prices = {
    observador:   { m: '0',   y: '0'   },
    investigador: { m: '49',  y: '39'  },
    colaborador:  { m: '199', y: '159' },
    enterprise:   { m: 'Custom', y: 'Custom' }
  };

  function update() {
    Object.entries(prices).forEach(([plan, vals]) => {
      const el = document.getElementById('price-' + plan);
      if (!el) return;
      const val = isYearly ? vals.y : vals.m;
      el.textContent = val;
    });
    if (labelY) labelY.style.color = isYearly ? 'var(--cyan)' : 'var(--muted)';
    if (labelM) labelM.style.color = isYearly ? 'var(--muted)' : 'var(--text)';
  }

  track.addEventListener('click', () => {
    isYearly = !isYearly;
    track.classList.toggle('on', isYearly);
    update();
  });
  update();
}

/* ── GSAP Animations ── */
function initAnimations() {
  if (typeof gsap === 'undefined') return;
  gsap.registerPlugin(ScrollTrigger);

  /* Hero entrance */
  const heroTL = gsap.timeline({ defaults: { ease: 'power3.out' } });
  heroTL
    .to('.hero-badge',   { opacity: 1, y: 0, duration: .7 }, .1)
    .to('.hero-h1',      { opacity: 1, y: 0, duration: .9 }, .25)
    .to('.hero-p',       { opacity: 1, y: 0, duration: .8 }, .45)
    .to('.hero-btns',    { opacity: 1, y: 0, duration: .75 }, .6)
    .to('.hero-mockup',  { opacity: 1, y: 0, duration: 1,   ease: 'power2.out' }, .55);

  /* Batch scroll reveals */
  gsap.set([
    '.bento-card', '.pricing-card', '.testi-card',
    '.faq-item', '.ds-visual', '.ds-text',
    '.data-inner > *', '.trust-logos'
  ], { opacity: 0, y: 30 });

  ScrollTrigger.batch([
    '.bento-card', '.pricing-card', '.faq-item'
  ], {
    onEnter: batch => gsap.to(batch, {
      opacity: 1, y: 0, duration: .65, stagger: .1, ease: 'power2.out'
    }),
    start: 'top 88%', once: true
  });

  ScrollTrigger.batch(['.ds-visual', '.ds-text', '.data-inner > *'], {
    onEnter: batch => gsap.to(batch, {
      opacity: 1, y: 0, duration: .8, stagger: .15, ease: 'power2.out'
    }),
    start: 'top 82%', once: true
  });

  ScrollTrigger.batch(['.trust-logos'], {
    onEnter: batch => gsap.to(batch, { opacity: 1, y: 0, duration: .8 }),
    start: 'top 88%', once: true
  });

  /* Section headings */
  document.querySelectorAll('.section-tag, .features-header .section-title, .features-header .section-sub, .pricing-header .section-title, .testimonials-header .section-title, .faq-header .section-title').forEach(el => {
    gsap.from(el, {
      opacity: 0, y: 18, duration: .75, ease: 'power2.out',
      scrollTrigger: { trigger: el, start: 'top 88%', once: true }
    });
  });

  /* CTA */
  gsap.from(['.cta-inner .section-title', '.cta-inner .section-sub', '.cta-btns'], {
    opacity: 0, y: 20, duration: .8, stagger: .15, ease: 'power2.out',
    scrollTrigger: { trigger: '#cta-banner', start: 'top 80%', once: true }
  });

  /* Footer */
  gsap.from('.footer-inner > *', {
    opacity: 0, y: 16, duration: .6, stagger: .1, ease: 'power2.out',
    scrollTrigger: { trigger: 'footer', start: 'top 85%', once: true }
  });

  /* Mockup chart bars hover  */
  document.querySelectorAll('.chart-bar').forEach((bar, i) => {
    gsap.from(bar, {
      scaleY: 0, transformOrigin: 'bottom',
      duration: .6, delay: i * .07, ease: 'power2.out',
      scrollTrigger: { trigger: '.mockup-chart', start: 'top 90%', once: true }
    });
  });
}

/* ── Init ── */
document.addEventListener('DOMContentLoaded', () => {
  initNav();
  initFAQ();
  initPricing();
  initAnimations();
});
