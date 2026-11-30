/* SPEECH TRACE — interactions */
(function () {
  'use strict';

  /* ---------- mobile menu ---------- */
  const menuToggle = document.getElementById('menu-toggle');
  const nav = document.getElementById('nav');

  if (menuToggle && nav) {
    menuToggle.addEventListener('click', () => {
      const open = nav.classList.toggle('is-open');
      menuToggle.setAttribute('aria-expanded', String(open));
      menuToggle.setAttribute('aria-label', open ? '收起菜单' : '展开菜单');
    });
    nav.querySelectorAll('.nav__link').forEach((link) => {
      link.addEventListener('click', () => {
        nav.classList.remove('is-open');
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.setAttribute('aria-label', '展开菜单');
      });
    });
  }

  /* ---------- active nav link ---------- */
  const navLinks = Array.from(document.querySelectorAll('.nav__link'));
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  let ticking = false;
  function updateActiveNav() {
    const marker = window.scrollY + 140;
    let current = null;
    sections.forEach((section) => {
      if (section.offsetTop <= marker && section.offsetTop + section.offsetHeight > marker) {
        current = section.id;
      }
    });
    navLinks.forEach((link) => {
      link.classList.toggle('is-active', link.getAttribute('href') === '#' + current);
    });
    ticking = false;
  }
  window.addEventListener('scroll', () => {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(updateActiveNav);
    }
  }, { passive: true });
  updateActiveNav();

  /* ---------- scroll reveal ---------- */
  const revealTargets = document.querySelectorAll(
    '.section-head, .about__prose, .about__facts, .stat, .talk-card, .thread__head, .thread__rail li'
  );
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if ('IntersectionObserver' in window && !reduceMotion) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

    revealTargets.forEach((el) => {
      el.classList.add('reveal');
      revealObserver.observe(el);
    });
  }

  /* ---------- talk filters ---------- */
  const filters = Array.from(document.querySelectorAll('.filter'));
  const talks = Array.from(document.querySelectorAll('.talk-card'));
  const countLabel = document.getElementById('archive-count');
  const emptyLabel = document.getElementById('archive-empty');

  function pad(n) { return String(n).padStart(2, '0'); }

  filters.forEach((button) => {
    button.addEventListener('click', () => {
      filters.forEach((b) => b.classList.toggle('is-active', b === button));
      const filter = button.dataset.filter;
      let visible = 0;
      talks.forEach((talk) => {
        const show = filter === 'all' || talk.dataset.category === filter;
        talk.classList.toggle('is-hidden', !show);
        if (show) {
          visible += 1;
          talk.classList.add('is-visible');
        }
      });
      if (countLabel) countLabel.textContent = '共 ' + pad(visible) + ' 场';
      if (emptyLabel) emptyLabel.hidden = visible !== 0;
    });
  });

  /* ---------- image lightbox ---------- */
  const lightbox = document.getElementById('lightbox');
  const lightboxImage = document.getElementById('lightbox-image');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxClose = document.getElementById('lightbox-close');
  let lastFocused = null;

  function openLightbox(button) {
    if (!lightbox) return;
    lastFocused = document.activeElement;
    lightboxImage.src = button.dataset.full;
    lightboxImage.alt = button.querySelector('img')?.alt || '演讲现场图片';
    lightboxCaption.textContent = button.dataset.caption || '';
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
    lightboxClose?.focus();
  }

  function closeLightbox() {
    if (!lightbox || lightbox.hidden) return;
    lightbox.hidden = true;
    lightboxImage.src = '';
    document.body.style.overflow = '';
    lastFocused?.focus();
  }

  document.querySelectorAll('.media-button').forEach((button) => {
    button.addEventListener('click', () => openLightbox(button));
  });
  lightboxClose?.addEventListener('click', closeLightbox);
  lightbox?.addEventListener('click', (event) => {
    if (event.target === lightbox || event.target.classList.contains('lightbox__figure')) closeLightbox();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeLightbox();
  });
})();
