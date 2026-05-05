(() => {
  'use strict';

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.body.classList.add('is-ready');

  // ------------------------------------------------------------------
  //  SCROLL REVEAL
  // ------------------------------------------------------------------
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealEls.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('in-view'));
  }

  // ------------------------------------------------------------------
  //  ANIMATED PROGRESS BARS
  // ------------------------------------------------------------------
  const fillEls = document.querySelectorAll('[data-progress]');
  if ('IntersectionObserver' in window && fillEls.length) {
    const fo = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const v = entry.target.getAttribute('data-progress');
          entry.target.style.width = v + '%';
          fo.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });
    fillEls.forEach((el) => fo.observe(el));
  }

  // ------------------------------------------------------------------
  //  COUNT-UP NUMBERS (problem section + leaderboard scores)
  // ------------------------------------------------------------------
  const countEls = document.querySelectorAll('[data-count-target]');
  if ('IntersectionObserver' in window && countEls.length) {
    const co = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          countUp(entry.target);
          co.unobserve(entry.target);
        }
      });
    }, { threshold: 0.4 });
    countEls.forEach((el) => co.observe(el));
  }
  function countUp(el) {
    const target = parseInt(el.getAttribute('data-count-target'), 10);
    if (!isFinite(target)) return;
    const dur = 1400;
    const start = performance.now();
    function tick(now) {
      const t = Math.min(1, (now - start) / dur);
      const eased = 1 - Math.pow(1 - t, 3);
      el.textContent = Math.round(target * eased);
      if (t < 1) requestAnimationFrame(tick);
      else el.textContent = target;
    }
    requestAnimationFrame(tick);
  }

  // ------------------------------------------------------------------
  //  SCROLL PROGRESS BAR
  // ------------------------------------------------------------------
  const progress = document.getElementById('scrollProgress');
  const nav = document.querySelector('.nav');
  let ticking = false;
  function onScroll() {
    if (!ticking) {
      requestAnimationFrame(() => {
        const h = document.documentElement;
        const max = h.scrollHeight - h.clientHeight;
        const pct = max > 0 ? (h.scrollTop / max) * 100 : 0;
        if (progress) progress.style.width = pct + '%';
        if (nav) nav.classList.toggle('is-scrolled', h.scrollTop > 24);
        ticking = false;
      });
      ticking = true;
    }
  }
  document.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // ------------------------------------------------------------------
  //  CURSOR BLOB (desktop only)
  // ------------------------------------------------------------------
  const blob = document.getElementById('cursorBlob');
  const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (blob && isFinePointer && !prefersReduced) {
    let bx = window.innerWidth / 2;
    let by = window.innerHeight / 2;
    let tx = bx, ty = by;
    document.addEventListener('mousemove', (e) => { tx = e.clientX; ty = e.clientY; });
    function loop() {
      bx += (tx - bx) * 0.08;
      by += (ty - by) * 0.08;
      blob.style.transform = `translate(${bx}px, ${by}px) translate(-50%, -50%)`;
      requestAnimationFrame(loop);
    }
    loop();

    // expand on interactive elements
    const hoverables = document.querySelectorAll('a, button, .btn, .role-card, .plan, label, .lb-row, .examapp__opt');
    hoverables.forEach((el) => {
      el.addEventListener('mouseenter', () => blob.classList.add('is-hover'));
      el.addEventListener('mouseleave', () => blob.classList.remove('is-hover'));
    });

    document.addEventListener('mouseleave', () => { blob.style.opacity = '0'; });
    document.addEventListener('mouseenter', () => { blob.style.opacity = '1'; });
  }

  // ------------------------------------------------------------------
  //  MAGNETIC BUTTONS
  // ------------------------------------------------------------------
  if (isFinePointer && !prefersReduced) {
    const magnetics = document.querySelectorAll('.btn--primary, .btn--lime');
    magnetics.forEach((btn) => {
      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dx = (e.clientX - cx) * 0.12;
        const dy = (e.clientY - cy) * 0.12;
        btn.style.transform = `translate(${dx}px, ${dy - 2}px)`;
      });
      btn.addEventListener('mouseleave', () => {
        btn.style.transform = '';
      });
    });
  }

  // ------------------------------------------------------------------
  //  PRICING CARD 3D TILT
  // ------------------------------------------------------------------
  if (isFinePointer && !prefersReduced) {
    const plans = document.querySelectorAll('.plan');
    plans.forEach((plan) => {
      plan.addEventListener('mousemove', (e) => {
        const r = plan.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        const rx = (-py * 6).toFixed(2);
        const ry = (px * 6).toFixed(2);
        plan.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-6px)`;
      });
      plan.addEventListener('mouseleave', () => {
        plan.style.transform = '';
      });
    });
  }

  // ------------------------------------------------------------------
  //  MOBILE MENU
  // ------------------------------------------------------------------
  const toggle = document.querySelector('.nav__toggle');
  const menu = document.getElementById('mobileMenu');
  if (toggle && menu) {
    toggle.addEventListener('click', () => {
      const open = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!open));
      if (open) {
        menu.removeAttribute('data-open');
        menu.hidden = true;
      } else {
        menu.hidden = false;
        requestAnimationFrame(() => menu.setAttribute('data-open', 'true'));
      }
    });
    menu.addEventListener('click', (e) => {
      if (e.target.tagName === 'A') {
        toggle.setAttribute('aria-expanded', 'false');
        menu.removeAttribute('data-open');
        menu.hidden = true;
      }
    });
  }

  // ------------------------------------------------------------------
  //  LIVE EXAM TIMER (count down)
  // ------------------------------------------------------------------
  const timerEl = document.getElementById('examTimer');
  if (timerEl) {
    let seconds = 28 * 60 + 14;
    setInterval(() => {
      seconds = seconds > 0 ? seconds - 1 : 28 * 60 + 14;
      const m = Math.floor(seconds / 60);
      const s = seconds % 60;
      timerEl.textContent = String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0');
    }, 1000);
  }

  // ------------------------------------------------------------------
  //  LIVE EXAM PROGRESS — slowly creeps up
  // ------------------------------------------------------------------
  const progressFill = document.querySelector('.examapp__progress-fill');
  const progressMeta = document.querySelector('.examapp__progress-meta strong');
  if (progressFill && progressMeta) {
    let q = 12;
    let pct = 48;
    setInterval(() => {
      pct = Math.min(96, pct + 4);
      q = Math.min(24, q + 1);
      progressFill.style.width = pct + '%';
      progressMeta.textContent = q;
      if (pct >= 96) {
        setTimeout(() => { pct = 48; q = 12; }, 2500);
      }
    }, 4500);
  }

  // ------------------------------------------------------------------
  //  EXAM OPTION AUTO-CYCLE — selection moves between options
  // ------------------------------------------------------------------
  const examOpts = document.querySelectorAll('.examapp__opt');
  if (examOpts.length && !prefersReduced) {
    let idx = 1; // B is selected to start
    setInterval(() => {
      examOpts.forEach((o) => o.classList.remove('examapp__opt--selected'));
      idx = (idx + 1) % examOpts.length;
      examOpts[idx].classList.add('examapp__opt--selected');
      const radio = examOpts[idx].querySelector('input[type="radio"]');
      if (radio) radio.checked = true;
    }, 3500);
  }

  // ------------------------------------------------------------------
  //  MARQUEE: pause on hover handled by CSS,
  //  this scales speed with scroll velocity for delight
  // ------------------------------------------------------------------
  const marquee = document.querySelector('.marquee__track');
  if (marquee && !prefersReduced) {
    let lastY = window.scrollY;
    let lastT = performance.now();
    let baseDur = 32;
    document.addEventListener('scroll', () => {
      const now = performance.now();
      const dy = window.scrollY - lastY;
      const dt = now - lastT;
      const v = Math.min(2.4, Math.abs(dy) / Math.max(1, dt) * 8);
      const newDur = Math.max(8, baseDur / (1 + v));
      marquee.style.animationDuration = newDur + 's';
      lastY = window.scrollY;
      lastT = now;
    }, { passive: true });
  }

  // ------------------------------------------------------------------
  //  HEADLINE PARALLAX on hero (subtle)
  // ------------------------------------------------------------------
  const heroTitle = document.querySelector('.hero__title');
  if (heroTitle && isFinePointer && !prefersReduced) {
    const hero = document.querySelector('.hero');
    hero.addEventListener('mousemove', (e) => {
      const r = hero.getBoundingClientRect();
      const px = (e.clientX / r.width - 0.5);
      const py = (e.clientY / r.height - 0.5);
      heroTitle.style.transform = `translate(${px * -8}px, ${py * -4}px)`;
    });
    hero.addEventListener('mouseleave', () => {
      heroTitle.style.transform = '';
    });
  }

})();
