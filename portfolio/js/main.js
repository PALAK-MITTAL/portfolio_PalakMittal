document.addEventListener('DOMContentLoaded', () => {

  /* ===== SMOOTH SCROLL (Lenis) ===== */
  let lenis;
  if (window.Lenis) {
    lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
    function raf(time) { lenis.raf(time); requestAnimationFrame(raf); }
    requestAnimationFrame(raf);
    if (window.gsap) lenis.on('scroll', ScrollTrigger.update);
  }

  /* ===== GSAP SETUP ===== */
  if (window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
  }

  /* ===== NAVBAR ===== */
  const navbar = document.getElementById('navbar');
  const navLinks = document.getElementById('navLinks');
  const navToggle = document.getElementById('navToggle');
  const navLinkEls = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    navbar.style.padding = window.scrollY > 40 ? '0.4rem 0' : '1rem 0';
  }, { passive: true });

  navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    navToggle.classList.toggle('open');
  });
  navLinkEls.forEach(link => link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    navToggle.classList.remove('open');
  }));

  const sections = document.querySelectorAll('section[id]');
  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(sec => {
      const top = sec.offsetTop - 140;
      if (window.scrollY >= top) current = sec.getAttribute('id');
    });
    navLinkEls.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === '#' + current);
    });
  }, { passive: true });

  /* ===== TYPED.JS ROLE ROTATOR ===== */
  if (window.Typed) {
    new Typed('#typedRole', {
      strings: TYPED_ROLES,
      typeSpeed: 45,
      backSpeed: 25,
      backDelay: 1500,
      loop: true,
      smartBackspace: true
    });
  }

  /* ===== SKILL ORBIT RENDER ===== */
  const orbitContainer = document.getElementById('orbitSpheres');
  const categoryContainer = document.getElementById('skillCategories');
  const ringRadii = { languages: 130, frameworks: 200, tools: 270, ai: 200 };

  function renderOrbit(filterKey) {
    orbitContainer.innerHTML = '';
    Object.entries(SKILLS_DATA).forEach(([cat, items]) => {
      if (filterKey !== 'all' && filterKey !== cat) return;
      const radius = ringRadii[cat];
      items.forEach((skill, i) => {
        const angle = (i / items.length) * Math.PI * 2 + (cat.length * 0.4);
        const x = Math.cos(angle) * radius;
        const y = Math.sin(angle) * radius;
        const el = document.createElement('div');
        el.className = 'skill-sphere';
        el.style.left = `calc(50% + ${x}px - 37px)`;
        el.style.top = `calc(50% + ${y}px - 37px)`;
        el.innerHTML = `<span>${skill}</span>`;
        orbitContainer.appendChild(el);
      });
    });
  }
  renderOrbit('all');

  const cats = ['all', ...Object.keys(SKILLS_DATA)];
  cats.forEach(cat => {
    const pill = document.createElement('button');
    pill.className = 'cat-pill' + (cat === 'all' ? ' active' : '');
    pill.textContent = cat === 'all' ? 'All' : CATEGORY_LABELS[cat];
    pill.addEventListener('click', () => {
      document.querySelectorAll('.cat-pill').forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      renderOrbit(cat);
    });
    categoryContainer.appendChild(pill);
  });

  /* ===== VANILLA TILT ===== */
  if (window.VanillaTilt) {
    VanillaTilt.init(document.querySelectorAll('[data-tilt]'), {
      max: 8, speed: 400, glare: true, 'max-glare': 0.15, scale: 1.02
    });
  }

  /* ===== PROJECT EXPAND ===== */
  document.querySelectorAll('[data-expand]').forEach(btn => {
    btn.addEventListener('click', () => {
      const card = btn.closest('.project-card');
      card.classList.toggle('expanded');
      btn.textContent = card.classList.contains('expanded') ? '− Collapse details' : '+ Expand details';
    });
  });

  /* ===== RIPPLE BUTTONS ===== */
  document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', function (e) {
      const rect = this.getBoundingClientRect();
      const ripple = document.createElement('span');
      ripple.className = 'ripple';
      const size = Math.max(rect.width, rect.height);
      ripple.style.width = ripple.style.height = size + 'px';
      ripple.style.left = (e.clientX - rect.left - size / 2) + 'px';
      ripple.style.top = (e.clientY - rect.top - size / 2) + 'px';
      this.appendChild(ripple);
      setTimeout(() => ripple.remove(), 650);
    });
  });

  /* ===== ACHIEVEMENT COUNTERS ===== */
  const counters = document.querySelectorAll('.achieve-num');
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseFloat(el.getAttribute('data-count'));
      const suffix = el.getAttribute('data-suffix') || '';
      const isDecimal = String(target).includes('.');
      let current = 0;
      const duration = 1400;
      const start = performance.now();
      function step(now) {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        current = target * eased;
        el.textContent = (isDecimal ? current.toFixed(2) : Math.floor(current)) + suffix;
        if (progress < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
      counterObserver.unobserve(el);
    });
  }, { threshold: 0.5 });
  counters.forEach(el => counterObserver.observe(el));

  /* ===== CONTACT FORM VALIDATION ===== */
  const form = document.getElementById('contactForm');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let valid = true;
    const name = document.getElementById('fName');
    const email = document.getElementById('fEmail');
    const msg = document.getElementById('fMessage');
    const errName = document.getElementById('errName');
    const errEmail = document.getElementById('errEmail');
    const errMsg = document.getElementById('errMessage');
    const status = document.getElementById('formStatus');

    errName.textContent = ''; errEmail.textContent = ''; errMsg.textContent = ''; status.textContent = '';

    if (!name.value.trim()) { errName.textContent = 'Please enter your name.'; valid = false; }
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRe.test(email.value.trim())) { errEmail.textContent = 'Please enter a valid email.'; valid = false; }
    if (msg.value.trim().length < 10) { errMsg.textContent = 'Message should be at least 10 characters.'; valid = false; }

    if (valid) {
      status.textContent = 'Thanks — this demo form doesn\'t send yet, but you can reach me directly at palakmittal130404@gmail.com.';
      form.reset();
    }
  });

  /* ===== BACK TO TOP ===== */
  document.getElementById('backToTop').addEventListener('click', () => {
    if (lenis) lenis.scrollTo(0); else window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ===== ANCHOR LINKS via LENIS ===== */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href');
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      if (lenis) lenis.scrollTo(target, { offset: -80 });
      else target.scrollIntoView({ behavior: 'smooth' });
    });
  });

  /* ===== SCROLL-TRIGGERED ANIMATIONS ===== */
  function initScrollAnimations() {
    if (!window.gsap || !window.ScrollTrigger) {
      document.querySelectorAll('.reveal').forEach(el => el.style.opacity = 1);
      return;
    }

    // Hero entrance
    gsap.set('.hero-title .line', { y: 40, opacity: 0 });
    gsap.timeline({ delay: 0.2 })
      .to('.hero-title .line', { y: 0, opacity: 1, duration: 0.9, stagger: 0.12, ease: 'power3.out' }, 0)
      .fromTo('.hero-kicker', { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.6 }, 0)
      .fromTo('.hero-role, .hero-desc, .hero-actions, .hero-socials', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.7, stagger: 0.1 }, 0.3)
      .fromTo('.hero-visual', { opacity: 0, scale: 0.85 }, { opacity: 1, scale: 1, duration: 1, ease: 'power3.out' }, 0.2);

    // Generic reveal on scroll
    document.querySelectorAll('.reveal').forEach((el, i) => {
      gsap.fromTo(el, { opacity: 0, y: 40 }, {
        opacity: 1, y: 0, duration: 0.9, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 85%' }
      });
    });

    // Section titles character-ish mask reveal
    document.querySelectorAll('.section-title').forEach(el => {
      gsap.fromTo(el, { opacity: 0, y: 30, filter: 'blur(6px)' }, {
        opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.9, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 88%' }
      });
    });

    // Timeline fill
    gsap.to('#timelineFill', {
      height: '100%',
      ease: 'none',
      scrollTrigger: { trigger: '.timeline', start: 'top 70%', end: 'bottom 60%', scrub: 1 }
    });

    // Project cards stagger
    gsap.fromTo('.project-card', { opacity: 0, y: 60, scale: 0.96 }, {
      opacity: 1, y: 0, scale: 1, duration: 0.8, stagger: 0.15, ease: 'power3.out',
      scrollTrigger: { trigger: '.projects-grid', start: 'top 80%' }
    });

    // Orbit wrap zoom-in
    gsap.fromTo('.skills-orbit-wrap', { opacity: 0, scale: 0.8 }, {
      opacity: 1, scale: 1, duration: 1, ease: 'power3.out',
      scrollTrigger: { trigger: '.skills-orbit-wrap', start: 'top 75%' }
    });

    // Parallax aurora on scroll
    gsap.to('.aurora', {
      backgroundPosition: '0 60%',
      ease: 'none',
      scrollTrigger: { trigger: 'body', start: 'top top', end: 'bottom bottom', scrub: 1 }
    });
  }

  window.addEventListener('portfolio:ready', initScrollAnimations);
  // fallback in case loader already fired before listener attached
  if (document.body.classList.contains('loaded')) initScrollAnimations();
});
