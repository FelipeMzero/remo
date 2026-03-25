/* ============================================
   MAIN.JS — Oriximiná Website
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  initTemplates();
  initHeroSlider();
  initMobileNav();
  initScrollEffects();
  initSearchOverlay();
  initScrollReveal();
});

/* ---------- Template Loader ---------- */
async function initTemplates() {
  try {
    const headerEl = document.getElementById('header-template');
    const footerEl = document.getElementById('footer-template');

    if (headerEl) {
      const headerRes = await fetch('templates/header.html');
      if (headerRes.ok) {
        headerEl.innerHTML = await headerRes.text();
        initMobileNav();
        initSearchOverlay();
      }
    }

    if (footerEl) {
      const footerRes = await fetch('templates/footer.html');
      if (footerRes.ok) {
        footerEl.innerHTML = await footerRes.text();
      }
    }
  } catch (e) {
    console.log('Templates inline — skip fetch');
  }
}

/* ---------- Hero Slider ---------- */
function initHeroSlider() {
  const slides = document.querySelectorAll('.hero-slide');
  const dots = document.querySelectorAll('.hero-dot');
  if (slides.length === 0) return;

  let current = 0;
  let interval;

  function goTo(index) {
    slides[current].classList.remove('active');
    if (dots[current]) dots[current].classList.remove('active');

    current = (index + slides.length) % slides.length;

    slides[current].classList.add('active');
    if (dots[current]) dots[current].classList.add('active');
  }

  function next() {
    goTo(current + 1);
  }

  function prev() {
    goTo(current - 1);
  }

  function startAutoplay() {
    interval = setInterval(next, 5000);
  }

  function stopAutoplay() {
    clearInterval(interval);
  }

  // Controls
  const btnNext = document.querySelector('.hero-btn-next');
  const btnPrev = document.querySelector('.hero-btn-prev');

  if (btnNext) {
    btnNext.addEventListener('click', () => {
      stopAutoplay();
      next();
      startAutoplay();
    });
  }

  if (btnPrev) {
    btnPrev.addEventListener('click', () => {
      stopAutoplay();
      prev();
      startAutoplay();
    });
  }

  // Dots
  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => {
      stopAutoplay();
      goTo(i);
      startAutoplay();
    });
  });

  startAutoplay();
}

/* ---------- Mobile Navigation ---------- */
function initMobileNav() {
  const hamburger = document.querySelector('.hamburger');
  const mobileNav = document.querySelector('.mobile-nav');
  const overlay = document.querySelector('.mobile-overlay');

  if (!hamburger || !mobileNav) return;

  function toggleNav() {
    hamburger.classList.toggle('active');
    mobileNav.classList.toggle('active');
    if (overlay) overlay.classList.toggle('active');
    document.body.style.overflow = mobileNav.classList.contains('active') ? 'hidden' : '';
  }

  function closeNav() {
    hamburger.classList.remove('active');
    mobileNav.classList.remove('active');
    if (overlay) overlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  hamburger.addEventListener('click', toggleNav);
  if (overlay) overlay.addEventListener('click', closeNav);

  // Close on link click
  mobileNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', closeNav);
  });
}

/* ---------- Scroll Effects ---------- */
function initScrollEffects() {
  const header = document.querySelector('.header');
  const scrollTop = document.querySelector('.scroll-top');

  window.addEventListener('scroll', () => {
    const y = window.scrollY;

    // Header shadow
    if (header) {
      header.classList.toggle('scrolled', y > 50);
    }

    // Scroll to top button
    if (scrollTop) {
      scrollTop.classList.toggle('visible', y > 400);
    }
  });

  // Scroll to top click
  if (scrollTop) {
    scrollTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
}

/* ---------- Search Overlay ---------- */
function initSearchOverlay() {
  const searchBtn = document.querySelector('.header-search-btn');
  const searchOverlay = document.querySelector('.search-overlay');
  const searchClose = document.querySelector('.search-close');
  const searchInput = document.querySelector('.search-overlay input');

  if (!searchBtn || !searchOverlay) return;

  searchBtn.addEventListener('click', () => {
    searchOverlay.classList.add('active');
    if (searchInput) searchInput.focus();
  });

  if (searchClose) {
    searchClose.addEventListener('click', () => {
      searchOverlay.classList.remove('active');
    });
  }

  searchOverlay.addEventListener('click', (e) => {
    if (e.target === searchOverlay) {
      searchOverlay.classList.remove('active');
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && searchOverlay.classList.contains('active')) {
      searchOverlay.classList.remove('active');
    }
  });
}

/* ---------- Scroll Reveal (Intersection Observer) ---------- */
function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal');
  if (reveals.length === 0) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  reveals.forEach(el => observer.observe(el));
}
