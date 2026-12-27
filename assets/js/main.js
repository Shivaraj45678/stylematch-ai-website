/* StyleMatch AI — Lightweight progressive enhancement JS */
(function () {
  'use strict';

  // 1. Sticky header scroll state
  const header = document.querySelector('.site-header');
  if (header) {
    const onScroll = () => {
      header.classList.toggle('scrolled', window.scrollY > 16);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  // 2. Accessible mobile menu toggle
  const menuBtn = document.querySelector('.menu-toggle');
  const navList = document.querySelector('.nav-links');
  if (menuBtn && navList) {
    const setOpen = (open) => {
      navList.classList.toggle('open', open);
      menuBtn.setAttribute('aria-expanded', String(open));
      menuBtn.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
    };

    menuBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      setOpen(!navList.classList.contains('open'));
    });

    navList.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setOpen(false));
    });

    document.addEventListener('click', (e) => {
      if (navList.classList.contains('open') && !navList.contains(e.target) && !menuBtn.contains(e.target)) {
        setOpen(false);
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navList.classList.contains('open')) {
        setOpen(false);
        menuBtn.focus();
      }
    });
  }

  // 3. Scroll reveal (respects reduced motion)
  const reveals = document.querySelectorAll('.reveal');
  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reveals.length > 0) {
    if (reducedMotion || !('IntersectionObserver' in window)) {
      reveals.forEach((el) => el.classList.add('visible'));
    } else {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('visible');
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
      );
      reveals.forEach((el) => io.observe(el));
    }
  }

  // 4. Interactive genuine prototype screenshot switcher (Home page)
  const tabs = document.querySelectorAll('.showcase-tab[data-shot]');
  const stageImg = document.getElementById('showcase-image');
  const stageCaption = document.getElementById('showcase-caption');

  if (tabs.length > 0 && stageImg) {
    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const src = tab.getAttribute('data-shot');
        const alt = tab.getAttribute('data-alt') || '';
        const cap = tab.getAttribute('data-caption') || '';

        tabs.forEach((t) => {
          t.classList.remove('active');
          t.setAttribute('aria-selected', 'false');
        });
        tab.classList.add('active');
        tab.setAttribute('aria-selected', 'true');

        stageImg.style.opacity = '0.25';
        const pre = new Image();
        pre.onload = () => {
          stageImg.src = src;
          stageImg.alt = alt;
          stageImg.style.opacity = '1';
          if (stageCaption) {
            stageCaption.innerHTML = cap;
          }
        };
        pre.onerror = () => {
          stageImg.style.opacity = '1';
        };
        pre.src = src;
      });
    });
  }

  // 5. Dynamic copyright year fallback
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
