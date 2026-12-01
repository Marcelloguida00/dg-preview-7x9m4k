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

      // Subtle hero depth on desktop
      if (heroParallax && !prefersReducedMotion && window.innerWidth > 980 && scrollY < 800) {
        heroParallax.style.transform = `translate3d(0, ${(scrollY * 0.045).toFixed(1)}px, 0)`;
      }

      // Active navigation state
      let activeId = '';
      for (const sec of sections) {
        const rect = sec.getBoundingClientRect();
        if (rect.top <= 140 && rect.bottom > 140) {
          activeId = `#${sec.id}`;
          break;
        }
      }
      navLinks.forEach((a) => a.classList.toggle('is-active', a.getAttribute('href') === activeId));

      // Timeline spine progress fill
      if (timeline && timelineFill) {
        const rect = timeline.getBoundingClientRect();
        const triggerY = window.innerHeight * 0.62;
        const raw = (triggerY - rect.top) / rect.height;
        const clamped = Math.max(0, Math.min(1, raw));
        timelineFill.style.height = `${(clamped * 100).toFixed(1)}%`;

        timelineSteps.forEach((step) => {
          const sRect = step.getBoundingClientRect();
          step.classList.toggle('is-active', sRect.top < triggerY);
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
     3. Scroll reveal & animated stat counters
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
      { threshold: 0.14, rootMargin: '0px 0px -40px 0px' }
    );
    revealEls.forEach((el) => revealObs.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  const counterEls = document.querySelectorAll('[data-counter]');
  if ('IntersectionObserver' in window && !prefersReducedMotion) {
    const counterObs = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const target = Number(el.dataset.counter);
          const prefix = el.dataset.prefix || '';
          const suffix = el.dataset.suffix || '';
          const duration = 900;
          const start = performance.now();

          function step(now) {
            const progress = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - progress, 3);
            el.textContent = `${prefix}${Math.round(target * eased)}${suffix}`;
            if (progress < 1) requestAnimationFrame(step);
          }
          requestAnimationFrame(step);
          observer.unobserve(el);
        });
      },
      { threshold: 0.4 }
    );
    counterEls.forEach((el) => counterObs.observe(el));
  }

  /* ------------------------------------------------------------------------
     4. Booking Hub (Tabs + Opzione 2 interactive calendar demo)
     ------------------------------------------------------------------------ */
  const tabBtns = Array.from(document.querySelectorAll('.booking-tab'));
  const panels = {
    miodottore: document.getElementById('panel-miodottore'),
    'agenda-studio': document.getElementById('panel-agenda-studio'),
  };

  function activateTab(tabKey) {
    tabBtns.forEach((btn) => {
      const active = btn.dataset.tab === tabKey;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });
    Object.entries(panels).forEach(([key, panel]) => {
      if (panel) panel.classList.toggle('is-active', key === tabKey);
    });
  }

  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => activateTab(btn.dataset.tab));
  });

  // Build next 5 working days dynamically
  const dayStrip = document.getElementById('dayStrip');
  const serviceOptions = Array.from(document.querySelectorAll('.service-opt'));
  const slotBtns = Array.from(document.querySelectorAll('.slot-btn'));
  const summaryEl = document.getElementById('bookingSummary');
  const bookingForm = document.getElementById('studioBookingForm');
  const workspaceEl = document.getElementById('agendaWorkspace');
  const confirmedEl = document.getElementById('bookingConfirmed');
  const confirmedDetails = document.getElementById('confirmedDetails');
  const resetBookingBtn = document.getElementById('resetBookingBtn');

  const dayNames = ['Dom', 'Lun', 'Mar', 'Mer', 'Gio', 'Ven', 'Sab'];
  const monthNames = ['Gen', 'Feb', 'Mar', 'Apr', 'Mag', 'Giu', 'Lug', 'Ago', 'Set', 'Ott', 'Nov', 'Dic'];

  const state = {
    serviceLabel: 'Prima visita nutrizionale (60 min)',
    dateLabel: '',
    slot: '10:30',
  };

  if (dayStrip) {
    const cursor = new Date();
    let added = 0;
    while (added < 5) {
      cursor.setDate(cursor.getDate() + 1);
      const dow = cursor.getDay();
      if (dow === 0 || dow === 6) continue; // skip weekends

      const dLabel = `${dayNames[dow]} ${cursor.getDate()} ${monthNames[cursor.getMonth()]}`;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `day-btn${added === 0 ? ' is-selected' : ''}`;
      btn.dataset.date = dLabel;
      btn.innerHTML = `<span>${dayNames[dow]}</span><strong>${cursor.getDate()} ${monthNames[cursor.getMonth()]}</strong>`;

      if (added === 0) state.dateLabel = dLabel;

      btn.addEventListener('click', () => {
        dayStrip.querySelectorAll('.day-btn').forEach((b) => b.classList.remove('is-selected'));
        btn.classList.add('is-selected');
        state.dateLabel = dLabel;
        renderSummary();
      });

      dayStrip.appendChild(btn);
      added++;
    }
  }

  function renderSummary() {
    if (!summaryEl) return;
    summaryEl.innerHTML = `<strong>Riepilogo:</strong> ${state.serviceLabel} · ${state.dateLabel} alle <strong>${state.slot}</strong>`;
  }

  serviceOptions.forEach((opt) => {
    opt.addEventListener('click', () => {
      serviceOptions.forEach((o) => o.classList.remove('is-selected'));
      opt.classList.add('is-selected');
      state.serviceLabel = opt.dataset.label;
      renderSummary();
    });
  });

  slotBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      slotBtns.forEach((b) => b.classList.remove('is-selected'));
      btn.classList.add('is-selected');
      state.slot = btn.dataset.slot;
      renderSummary();
    });
  });

  // Pre-select service when clicking a pathway CTA
  document.querySelectorAll('[data-select-service]').forEach((link) => {
    link.addEventListener('click', () => {
      const key = link.dataset.selectService;
      const targetOpt = serviceOptions.find((o) => o.dataset.service === key);
      if (targetOpt) targetOpt.click();
    });
  });

  renderSummary();

  if (bookingForm && workspaceEl && confirmedEl) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('bkName').value.trim();
      const email = document.getElementById('bkEmail').value.trim();
      confirmedDetails.textContent =
        `Grazie ${name}. La richiesta per "${state.serviceLabel}" (${state.dateLabel}, ore ${state.slot}) è pronta per essere inviata con conferma a ${email}.`;
      workspaceEl.style.display = 'none';
      confirmedEl.classList.add('is-visible');
    });

    if (resetBookingBtn) {
      resetBookingBtn.addEventListener('click', () => {
        bookingForm.reset();
        confirmedEl.classList.remove('is-visible');
        workspaceEl.style.display = '';
      });
    }
  }

  /* ------------------------------------------------------------------------
     5. Smooth FAQ Accordion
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
     6. Blog Category Filter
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
     7. Privacy-first Click-to-Load Google Maps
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
     8. Custom Interactive Cursor (Desktop fine pointer only)
     ------------------------------------------------------------------------ */
  const hasFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const cursorWrap = document.getElementById('customCursor');
  const cursorDot = document.getElementById('cursorDot');
  const cursorRing = document.getElementById('cursorRing');
  const cursorLabel = document.getElementById('cursorLabel');

  if (hasFinePointer && !prefersReducedMotion && cursorWrap && cursorDot && cursorRing && cursorLabel) {
    document.body.classList.add('has-custom-cursor');

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let cursorVisible = false;

    function resolveCursorState(target) {
      if (!target || !target.closest) return { hover: false, label: '' };
      if (target.closest('input, textarea, select')) return { hover: false, label: '' };
      if (target.closest('a[href="#prenota"], .btn--miodottore, .btn--whatsapp')) {
        return { hover: true, label: 'Prenota' };
      }
      if (target.closest('.article-card')) {
        return { hover: true, label: 'Leggi' };
      }
      if (target.closest('.percorso-card')) {
        return { hover: true, label: 'Scopri' };
      }
      if (target.closest('a, button, .faq-trigger')) {
        return { hover: true, label: '' };
      }
      return { hover: false, label: '' };
    }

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

      const { hover, label } = resolveCursorState(e.target);
      cursorWrap.classList.toggle('is-hover', hover && !label);
      cursorWrap.classList.toggle('is-labeled', Boolean(label));
      if (label && cursorLabel.textContent !== label) {
        cursorLabel.textContent = label;
      }
    }, { passive: true });

    document.addEventListener('pointerdown', () => cursorWrap.classList.add('is-pressed'));
    document.addEventListener('pointerup', () => cursorWrap.classList.remove('is-pressed'));
    document.addEventListener('pointerleave', () => {
      cursorVisible = false;
      cursorWrap.classList.remove('is-visible');
    });

    function tickCursor() {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;
      cursorRing.style.transform = `translate3d(${ringX.toFixed(2)}px, ${ringY.toFixed(2)}px, 0)`;
      requestAnimationFrame(tickCursor);
    }
    requestAnimationFrame(tickCursor);
  }
})();
