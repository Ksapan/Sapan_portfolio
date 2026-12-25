/* ═══════════════════════════════════════════════════════════════
   COMMON — shared by every page (index, projects, project-detail)
   Load order: gsap → ScrollTrigger → transition.js → common.js → page script

   Owns:
     • Local clock (nav, mobile menu, footer) + footer year
     • Scroll progress bar
     • Mobile burger menu
     • Inner-page nav state (always "scrolled" on non-home pages)
     • Footer entrance reveal
   Exposes: window.SITE = { REDUCE_MOTION, BP, isMobile() }
   ═══════════════════════════════════════════════════════════════ */

window.T = s => (window.I18N && window.I18N[s]) || s;
window.LANG = document.documentElement.lang === 'pl' ? 'pl' : 'en';
window.LANG_BASE = window.LANG === 'pl' ? '/pl' : '';

(function () {
  'use strict';

  /* ── Shared constants ─────────────────────────────────────────
     Breakpoints — keep in sync with the scale documented at the top of style.css */
  const BP = { xs: 390, sm: 640, md: 768, lg: 1024, xl: 1100 };
  const REDUCE_MOTION = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  window.SITE = {
    BP,
    REDUCE_MOTION,
    /* "mobile layout" for the scroll-driven sections (about / projects / contact) */
    isMobile: () => window.innerWidth <= BP.lg,
  };

  const isHome = document.body.dataset.page === 'home';

  /* ── Clock + year ── */
  (function () {
    const ids = ['navTime', 'navTimeS', 'footTime', 'nmTime', 'ctTime'];
    const els = ids.map(id => document.getElementById(id)).filter(Boolean);
    const fmt = { timeZone: 'Asia/Kolkata', hour12: false };
    function tick() {
      const t = new Date().toLocaleTimeString('en-GB', fmt);
      els.forEach(el => { el.textContent = t; });
    }
    if (els.length) { tick(); setInterval(tick, 1000); }

    const year = String(new Date().getFullYear());
    const footYear = document.getElementById('footYear');
    if (footYear) footYear.textContent = year;
    const pgYears = document.getElementById('pgYears');
    if (pgYears) pgYears.textContent = '2025 — ' + year;
  })();

  /* ── Scroll progress bar ── */
  (function () {
    const bar = document.getElementById('scrollProgress');
    if (!bar) return;
    let ticking = false;
    function update() {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.width = (total > 0 ? (window.scrollY / total) * 100 : 0) + '%';
      ticking = false;
    }
    window.addEventListener('scroll', () => {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }, { passive: true });
    update();
  })();

  /* ── Inner pages: nav is always in its compact "scrolled" state ──
     (Home page manages the nav itself in script.js — hero ↔ scrolled.) */
  if (!isHome) {
    const nav = document.getElementById('nav');
    if (nav) nav.classList.add('s');
  }

  /* ── Mobile burger menu ── */
  (function () {
    const burger = document.getElementById('navBurger');
    const menu   = document.getElementById('navMobile');
    if (!burger || !menu) return;

    const lock   = () => window.lockScroll && window.lockScroll();
    const unlock = () => window.unlockScroll && window.unlockScroll();
    const isOpen = () => menu.classList.contains('open');

    function setOpen(open) {
      if (open === isOpen()) return;
      burger.classList.toggle('open', open);
      menu.classList.toggle('open', open);
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
      menu.inert = !open; /* closed menu links are not focusable */
      open ? lock() : unlock();
    }

    burger.setAttribute('aria-expanded', 'false');
    menu.inert = true;
    burger.addEventListener('click', () => setOpen(!isOpen()));
    /* Tap on the backdrop, or on any link inside, closes the menu */
    menu.addEventListener('click', e => {
      if (e.target === menu || e.target.closest('a')) setOpen(false);
    }, true);
    document.addEventListener('keydown', e => { if (e.key === 'Escape') setOpen(false); });
    /* bfcache restore (Back/Forward) — make sure the menu is closed */
    window.addEventListener('pageshow', e => { if (e.persisted) setOpen(false); });
  })();

  /* ── Footer entrance ── */
  (function () {
    const footer = document.getElementById('footer');
    if (!footer) return;

    /* Reveal the sticky "curtain" footer only when the end of the page is
       within one screen (see style.css for why it starts hidden). */
    const content = document.querySelector('.page-content');
    if (content && 'IntersectionObserver' in window) {
      const sentinel = document.createElement('div');
      sentinel.setAttribute('aria-hidden', 'true');
      content.appendChild(sentinel);
      new IntersectionObserver(entries => {
        footer.classList.toggle('is-near', entries[0].isIntersecting);
      }, { rootMargin: '0px 0px 100% 0px' }).observe(sentinel);
    } else {
      footer.classList.add('is-near');
    }
    const els = footer.querySelectorAll('.foot-col, .foot-divider, .foot-bottom');
    const revealAll = () => els.forEach(el => el.classList.add('is-visible'));

    if (REDUCE_MOTION || !('IntersectionObserver' in window)) { revealAll(); return; }

    const io = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -20px 0px' });
    els.forEach(el => io.observe(el));
  })();

  /* ── Theme Toggle (Dark / Light) ── */
  (function () {
    const root = document.documentElement;
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    function applyTheme(theme) {
      const next = theme === 'light' ? 'light' : 'dark';
      root.dataset.theme = next;
      try { localStorage.setItem('theme', next); } catch (e) {}
      if (metaTheme) metaTheme.setAttribute('content', next === 'light' ? '#F3F6F3' : '#07090A');
      document.querySelectorAll('[data-theme-toggle]').forEach(btn => {
        btn.setAttribute('aria-pressed', next === 'light' ? 'true' : 'false');
        const lbl = btn.querySelector('.theme-lbl');
        if (lbl) lbl.textContent = next === 'light' ? 'Dark' : 'Light';
      });
    }
    let saved = 'dark';
    try { saved = localStorage.getItem('theme') || 'dark'; } catch (e) {}
    applyTheme(saved);
    document.addEventListener('click', e => {
      const btn = e.target.closest('[data-theme-toggle]');
      if (!btn) return;
      applyTheme(root.dataset.theme === 'light' ? 'dark' : 'light');
    });
  })();

  /* ── Project Quick-Info Modal (for Skills "Used in" cards) ── */
  (function () {
    const DETAILS = {
      'aoh': {
        title: 'AI on Hunt (AOH)',
        type: 'Company Project · Elite Workforce Inc.',
        logo: 'images/logos/aionhunt.png',
        desc: 'Multi-tenant recruitment SaaS platform featuring isolated workspaces for Recruiters, Bench Marketers, and Candidates.',
        points: [
          'Reduced average API response time by 38% (420ms → 260ms) with Redis caching & PostgreSQL indexing.',
          'Supports 210k+ monthly active users with <2% error rate and RBAC multi-tenant isolation.',
          'Built a Manifest V3 Chrome Extension to extract candidate data and autofill external ATS forms.'
        ],
        stack: ['Node.js', 'Express.js', 'React.js', 'MongoDB', 'PostgreSQL', 'Redis', 'Docker', 'AWS'],
        live: 'http://aionhunt.com/'
      },
      'automationowl': {
        title: 'AutomationOwl',
        type: 'Company Project · Elite Workforce Inc.',
        logo: 'images/logos/automationowl.png',
        desc: 'Distributed workflow and AI automation platform orchestrating dynamic multi-step task execution, retries, and webhooks.',
        points: [
          'Implemented Redis-backed BullMQ pipelines processing 520k jobs/day with 99.9% success rate.',
          'Cut downstream task latency by 45% for 12 enterprise clients.',
          'Containerized with Docker and deployed on AWS EC2 behind Nginx.'
        ],
        stack: ['Node.js', 'React.js', 'BullMQ', 'Redis', 'Docker', 'OpenAI API', 'n8n', 'AWS'],
        live: 'https://automationowl.com'
      },
      'yogliving': {
        title: 'YogLiving',
        type: 'Company Project · SM Infosoft',
        logo: 'images/logos/yogliving.png',
        desc: 'Full-stack wellness booking and slot management platform connecting customers with wellness services and partners.',
        points: [
          'Built real-time transactional slot reservation and conflict resolution APIs.',
          'Integrated Razorpay payment gateway with async webhooks for reliable capture & receipts.',
          'Developed partner management and booking workflows across frontend and backend.'
        ],
        stack: ['Next.js', 'React.js', 'Node.js', 'MongoDB', 'Razorpay', 'Webhooks'],
        live: 'https://yogliving.com'
      },
      'payroll': {
        title: 'Payroll & Enterprise ERP System',
        type: 'Company Project · SM Infosoft',
        logo: 'images/logos/sminfosoft.png',
        desc: 'Full-stack ERP and payroll management modules for employee attendance, leave, and statutory compliance (PF, ESIC, TDS).',
        points: [
          'Implemented dynamic salary calculations with configurable components & prorated leave rules.',
          'Structured PostgreSQL relational schemas and MongoDB collections for concurrent multi-branch data.',
          'Built REST APIs for payroll runs, attendance tracking, and geolocation check-in/out.'
        ],
        stack: ['Node.js', 'Express.js', 'React.js', 'PostgreSQL', 'MongoDB', 'REST APIs'],
        code: 'https://github.com/Ksapan/payroll_backend'
      },
      'myjobs': {
        title: 'MYJobs',
        type: 'Personal Project · GitHub',
        logo: 'images/projects/catalog-thumb.webp',
        desc: 'Job discovery platform helping candidates search, filter, and track relevant job opportunities.',
        points: [
          'Clean candidate-focused job search and listing workflow.',
          'Built with JavaScript and modern modular architecture.'
        ],
        stack: ['JavaScript', 'Node.js', 'REST APIs'],
        code: 'https://github.com/Ksapan/MYJobs'
      },
      'ai-interview': {
        title: 'AI Interview & Voice System',
        type: 'Personal Project · Vercel',
        logo: 'images/projects/strata-thumb.webp',
        desc: 'Voice-based AI mock interview platform for interactive candidate assessment and practice.',
        points: [
          'Integrated VAPI AI voice workflows for real-time interview sessions.',
          'Built with TypeScript and deployed on Vercel.'
        ],
        stack: ['TypeScript', 'Next.js', 'VAPI AI', 'Vercel'],
        live: 'https://ai-mock-interview-ten-gilt.vercel.app',
        code: 'https://github.com/Ksapan/AI_MOCK_INTERVIEW'
      },
      'airo': {
        title: 'AIRO Auto Parts Search',
        type: 'Personal Project · Vercel',
        logo: 'images/projects/adaerospace-thumb.webp',
        desc: 'AI-powered automotive parts search and information retrieval application.',
        points: [
          'Connected GPT-based search workflows with structured application data.',
          'Deployed frontend on Vercel with separate backend API.'
        ],
        stack: ['React', 'JavaScript', 'OpenAI API', 'REST APIs', 'Vercel'],
        live: 'https://airo-frontend.vercel.app',
        code: 'https://github.com/Ksapan/airo-frontend'
      },
      'gujrat': {
        title: 'Gujrat Frontend',
        type: 'Personal Project · Vercel',
        logo: 'images/projects/qbl-thumb.webp',
        desc: 'Responsive full-stack web application frontend deployed on Vercel.',
        points: ['Clean modern UI connected to backend server APIs.'],
        stack: ['React', 'JavaScript', 'Vercel'],
        live: 'https://gujrat-frontend-sigma.vercel.app',
        code: 'https://github.com/Ksapan/Gujrat_Frontend'
      },
      'nova': {
        title: 'Nova UI',
        type: 'Personal Project · Vercel',
        logo: 'images/TaskFlow-960.webp',
        desc: 'Custom UI component showcase and interactive interface built with JavaScript.',
        points: ['Focused on clean layout, responsiveness, and modern styling.'],
        stack: ['JavaScript', 'CSS', 'Vercel'],
        live: 'https://nova-sapan.vercel.app',
        code: 'https://github.com/Ksapan/Nova-sapan'
      },
      'book3d': {
        title: '3D Book',
        type: 'Personal Project · Vercel',
        logo: 'images/projects/strata-thumb.webp',
        desc: 'Interactive 3D animated book web experience deployed on Vercel.',
        points: ['Smooth 3D page-turn animations and responsive layout.'],
        stack: ['JavaScript', '3D CSS / Web', 'Vercel'],
        live: 'https://3-d-book-livid.vercel.app',
        code: 'https://github.com/Ksapan/3D-Book'
      },
      'newsmonkey': {
        title: 'NewsMonkey App',
        type: 'Personal Project · Vercel',
        logo: 'images/Domek-960.webp',
        desc: 'Dynamic React news aggregator fetching categorized headlines from a REST API.',
        points: ['Category filtering, pagination, and responsive news cards.'],
        stack: ['React', 'REST API', 'JavaScript', 'Vercel'],
        live: 'https://news-monkey-app-lyart.vercel.app',
        code: 'https://github.com/Ksapan/NewsMonkey-App'
      },
      'mern-ecom': {
        title: 'MERN E-Commerce',
        type: 'Personal Project · GitHub',
        logo: 'images/KAAS-960.webp',
        desc: 'Full-stack e-commerce application with authentication and payment integration.',
        points: ['Product catalog, cart, user auth, and payment flow.'],
        stack: ['MongoDB', 'Express.js', 'React', 'Node.js', 'JWT'],
        code: 'https://github.com/Ksapan/Mern_E_Commerce'
      }
    };

    const ov = document.createElement('div');
    ov.className = 'pj-modal-ov';
    ov.setAttribute('aria-hidden', 'true');
    ov.innerHTML = '<div class="pj-modal" role="dialog" aria-modal="true" aria-labelledby="pjModalTitle"><button type="button" class="pj-modal-close" aria-label="Close">&times;</button><div class="pj-modal-head"><img class="pj-modal-logo" id="pjModalLogo" alt=""><div><h3 class="pj-modal-title" id="pjModalTitle"></h3><div class="pj-modal-meta" id="pjModalMeta"></div></div></div><p class="pj-modal-desc" id="pjModalDesc"></p><ul class="pj-modal-pts" id="pjModalPts"></ul><div class="pj-modal-tags" id="pjModalTags"></div><div class="pj-modal-actions" id="pjModalActions"></div></div>';
    document.body.appendChild(ov);

    function openModal(d) {
      ov.querySelector('#pjModalLogo').src = d.logo || '';
      ov.querySelector('#pjModalTitle').textContent = d.title;
      ov.querySelector('#pjModalMeta').textContent = d.type;
      ov.querySelector('#pjModalDesc').textContent = d.desc;
      ov.querySelector('#pjModalPts').innerHTML = (d.points || []).map(p => '<li>' + p + '</li>').join('');
      ov.querySelector('#pjModalTags').innerHTML = (d.stack || []).map(s => '<span class="sk-tag">' + s + '</span>').join('');
      let btns = '';
      if (d.live) btns += '<a class="btn btn--primary" href="' + d.live + '" target="_blank" rel="noopener noreferrer">View Live Demo</a>';
      if (d.code) btns += '<a class="btn btn--secondary" href="' + d.code + '" target="_blank" rel="noopener noreferrer">View Code</a>';
      ov.querySelector('#pjModalActions').innerHTML = btns;
      ov.classList.add('is-open');
      ov.setAttribute('aria-hidden', 'false');
    }
    function closeModal() {
      ov.classList.remove('is-open');
      ov.setAttribute('aria-hidden', 'true');
    }
    ov.addEventListener('click', e => {
      if (e.target === ov || e.target.closest('.pj-modal-close')) closeModal();
    });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && ov.classList.contains('is-open')) closeModal();
    });
    document.addEventListener('click', e => {
      const card = e.target.closest('#stkPanel .stk-item');
      if (!card) return;
      const key = card.getAttribute('data-key');
      if (!DETAILS[key]) return;
      e.preventDefault();
      try { sessionStorage.setItem('selectedProjectId', key); } catch (err) {}
      window.location.href = '/project.html?id=' + encodeURIComponent(key) + '#' + encodeURIComponent(key);
    });
  })();
})();
