(() => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------------
     1. Header elevation, reading progress & scroll-spy
     ------------------------------------------------------------------------ */
  const header = document.getElementById('siteHeader');
  const progressBar = document.getElementById('scrollProgress');
  const navLinks = Array.from(document.querySelectorAll('.nav-links a'));
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  const heroParallax = document.getElementById('heroParallax');
  const timeline = document.getElementById('methodTimeline');
  const timelineFill = document.getElementById('timelineFill');
  const timelineSteps = timeline ? Array.from(timeline.querySelectorAll('.timeline-step')) : [];

  let ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const scrollY = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, (scrollY / docHeight) * 100) : 0;

      if (progressBar) progressBar.style.width = `${pct.toFixed(2)}%`;
      if (header) header.classList.toggle('is-scrolled', scrollY > 18);

      if (heroParallax && !prefersReducedMotion && window.innerWidth > 980 && scrollY < 800) {
        heroParallax.style.transform = `translate3d(0, ${(scrollY * 0.032).toFixed(1)}px, 0)`;
      }

      let activeId = '';
      for (const sec of sections) {
        const rect = sec.getBoundingClientRect();
        if (rect.top <= 140 && rect.bottom > 140) {
          activeId = `#${sec.id}`;
          break;
        }
      }
      navLinks.forEach((a) => a.classList.toggle('is-active', a.getAttribute('href') === activeId));

      if (timeline && timelineFill) {
        const rect = timeline.getBoundingClientRect();
        const triggerY = window.innerHeight * 0.62;
        const clamped = Math.max(0, Math.min(1, (triggerY - rect.top) / rect.height));
        timelineFill.style.height = `${(clamped * 100).toFixed(1)}%`;

        timelineSteps.forEach((step) => {
          step.classList.toggle('is-active', step.getBoundingClientRect().top < triggerY);
        });
      }

      ticking = false;
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ------------------------------------------------------------------------
     2. Mobile drawer
     ------------------------------------------------------------------------ */
  const navToggle = document.getElementById('navToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');

  if (navToggle && mobileDrawer) {
    const closeDrawer = () => {
      mobileDrawer.classList.remove('is-open');
      mobileDrawer.setAttribute('aria-hidden', 'true');
      navToggle.setAttribute('aria-expanded', 'false');
    };

    navToggle.addEventListener('click', () => {
      const open = mobileDrawer.classList.toggle('is-open');
      mobileDrawer.setAttribute('aria-hidden', String(!open));
      navToggle.setAttribute('aria-expanded', String(open));
    });

    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeDrawer);
    });
  }

  /* ------------------------------------------------------------------------
     3. Editorial scroll reveal
     ------------------------------------------------------------------------ */
  const revealEls = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window && !prefersReducedMotion) {
    const revealObs = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -32px 0px' }
    );
    revealEls.forEach((el) => revealObs.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  /* ------------------------------------------------------------------------
     4. Smooth FAQ Accordion
     ------------------------------------------------------------------------ */
  const faqItems = Array.from(document.querySelectorAll('.faq-item'));
  faqItems.forEach((item) => {
    const trigger = item.querySelector('.faq-trigger');
    if (!trigger) return;
    trigger.addEventListener('click', () => {
      const willOpen = !item.classList.contains('is-open');
      faqItems.forEach((other) => {
        other.classList.remove('is-open');
        const t = other.querySelector('.faq-trigger');
        if (t) t.setAttribute('aria-expanded', 'false');
      });
      if (willOpen) {
        item.classList.add('is-open');
        trigger.setAttribute('aria-expanded', 'true');
      }
    });
  });

  /* ------------------------------------------------------------------------
     5. Blog Category Filter
     ------------------------------------------------------------------------ */
  const filterPills = Array.from(document.querySelectorAll('.filter-pill'));
  const articles = Array.from(document.querySelectorAll('.article-card'));

  filterPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      const filter = pill.dataset.filter;
      filterPills.forEach((p) => p.classList.remove('is-active'));
      pill.classList.add('is-active');

      articles.forEach((card) => {
        const match = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('is-hidden', !match);
      });
    });
  });

  /* ------------------------------------------------------------------------
     6. Privacy-first Click-to-Load Google Maps
     ------------------------------------------------------------------------ */
  const loadMapBtn = document.getElementById('loadMapBtn');
  const mapBox = document.getElementById('mapBox');
  const mapPlaceholder = document.getElementById('mapPlaceholder');

  if (loadMapBtn && mapBox && mapPlaceholder) {
    loadMapBtn.addEventListener('click', () => {
      const iframe = document.createElement('iframe');
      iframe.title = 'Mappa studio Dott. Donatino Gravina, Via Guglielmo Sagrera 9, Napoli';
      iframe.loading = 'lazy';
      iframe.referrerPolicy = 'no-referrer-when-downgrade';
      iframe.src = 'https://www.google.com/maps?q=Via+Guglielmo+Sagrera+9,+Napoli&output=embed';
      mapPlaceholder.remove();
      mapBox.appendChild(iframe);
    });
  }

  /* ------------------------------------------------------------------------
     7. Understated Editorial Pointer (Desktop fine pointer only)
     ------------------------------------------------------------------------ */
  const hasFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const cursorWrap = document.getElementById('customCursor');
  const cursorDot = document.getElementById('cursorDot');
  const cursorRing = document.getElementById('cursorRing');

  if (hasFinePointer && !prefersReducedMotion && cursorWrap && cursorDot && cursorRing) {
    document.body.classList.add('has-custom-cursor');

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let cursorVisible = false;

    document.addEventListener('pointermove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursorDot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;

      if (!cursorVisible) {
        ringX = mouseX;
        ringY = mouseY;
        cursorVisible = true;
        cursorWrap.classList.add('is-visible');
      }

      const interactive = Boolean(e.target && e.target.closest && e.target.closest('a, button'));
      cursorWrap.classList.toggle('is-hover', interactive);
    }, { passive: true });

    document.addEventListener('pointerdown', () => cursorWrap.classList.add('is-pressed'));
    document.addEventListener('pointerup', () => cursorWrap.classList.remove('is-pressed'));
    document.addEventListener('pointerleave', () => {
      cursorVisible = false;
      cursorWrap.classList.remove('is-visible');
    });

    function tickCursor() {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;
      cursorRing.style.transform = `translate3d(${ringX.toFixed(2)}px, ${ringY.toFixed(2)}px, 0)`;
      requestAnimationFrame(tickCursor);
    }
    requestAnimationFrame(tickCursor);
  }
})();
