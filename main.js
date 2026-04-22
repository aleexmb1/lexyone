/* ═══════════════════════════════════════
   LEXYONE — main.js
   Nav, FAQ, GSAP scroll animations
═══════════════════════════════════════ */
'use strict';

/* ── Nav solid on scroll + hamburger ── */
function initNav() {
  const nav    = document.getElementById('nav');
  const burger = document.getElementById('burger');
  const drawer = document.getElementById('drawer');
  if (!nav) return;

  const update = () => nav.classList.toggle('solid', window.scrollY > 24);
  window.addEventListener('scroll', update, { passive: true });
  update();

  if (!burger || !drawer) return;
  burger.addEventListener('click', () => {
    const o = drawer.classList.toggle('open');
    burger.classList.toggle('open', o);
    document.body.style.overflow = o ? 'hidden' : '';
  });
  drawer.querySelectorAll('a, button').forEach(el =>
    el.addEventListener('click', () => {
      drawer.classList.remove('open');
      burger.classList.remove('open');
      document.body.style.overflow = '';
    })
  );
}

/* ── FAQ accordion ── */
function initFAQ() {
  document.querySelectorAll('.faq-item').forEach(item => {
    item.querySelector('.faq-q')?.addEventListener('click', () => {
      const was = item.classList.contains('open');
      document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
      if (!was) item.classList.add('open');
    });
  });
}

/* ── GSAP scroll reveals ── */
function initAnimations() {
  if (typeof gsap === 'undefined') return;
  gsap.registerPlugin(ScrollTrigger);

  /* Batch reveals — cards, rows, items */
  const targets = [
    '.bcard', '.log-row', '.tcard',
    '.faq-item', '.how-visual', '.how-text',
    '.about-visual', '.about-text',
    '.mini-stat', '.m-stat'
  ];
  gsap.set(targets.join(','), { opacity: 0, y: 24 });

  ScrollTrigger.batch(targets.join(','), {
    onEnter: b => gsap.to(b, { opacity:1, y:0, duration:.65, stagger:.09, ease:'power2.out' }),
    start: 'top 89%', once: true
  });

  /* Section labels / titles */
  document.querySelectorAll('.sec-tag, .agents-header .sec-title, .agents-header .sec-sub, .faq-header .sec-title, .testi-header .sec-title, .testi-header .sec-tag').forEach(el => {
    gsap.from(el, {
      opacity:0, y:16, duration:.7, ease:'power2.out',
      scrollTrigger: { trigger: el, start:'top 88%', once:true }
    });
  });

  /* About stats counter */
  document.querySelectorAll('.stat-val[data-n]').forEach(el => {
    const n = parseInt(el.dataset.n);
    const suf = el.dataset.s || '';
    ScrollTrigger.create({
      trigger: el, start:'top 85%', once:true,
      onEnter() {
        const o = { v: 0 };
        gsap.to(o, { v:n, duration:1.8, ease:'power2.out',
          onUpdate() { el.textContent = Math.round(o.v) + suf; }
        });
      }
    });
  });

  /* CTA section */
  gsap.from(['.cta-box .sec-tag', '.cta-box .sec-title', '.cta-box .sec-sub', '.cta-btns', '.cta-note'], {
    opacity:0, y:18, duration:.75, stagger:.13, ease:'power2.out',
    scrollTrigger: { trigger:'#cta', start:'top 80%', once:true }
  });

  /* Footer */
  gsap.from('.footer-inner > *', {
    opacity:0, y:16, duration:.6, stagger:.1, ease:'power2.out',
    scrollTrigger: { trigger:'footer', start:'top 86%', once:true }
  });

  /* Tech logos */
  gsap.from('.tech-logo', {
    opacity:0, y:10, duration:.5, stagger:.06, ease:'power2.out',
    scrollTrigger: { trigger:'.tech-strip', start:'top 88%', once:true }
  });
}

/* ── Init ── */
document.addEventListener('DOMContentLoaded', () => {
  initNav();
  initFAQ();
  initAnimations();
});
