/* ============================================================
   NEXUS DIGITAL AGENCY — Main JavaScript
   Handles: Navigation, Cursor, Scroll Reveal, Portfolio Tabs
   Stack: Vanilla JS (ES6+), no dependencies
   ============================================================ */

'use strict';

/* ── CUSTOM CURSOR ────────────────────────────────────────── */
const CursorManager = {
  dot:  document.getElementById('cursor-dot'),
  ring: document.getElementById('cursor-ring'),

  init() {
    if (!this.dot || !this.ring) return;

    document.addEventListener('mousemove', (e) => {
      this.dot.style.left  = e.clientX + 'px';
      this.dot.style.top   = e.clientY + 'px';
      // Ring follows with slight delay via CSS transition
      this.ring.style.left = e.clientX + 'px';
      this.ring.style.top  = e.clientY + 'px';
    });

    // Enlarge on interactive elements
    const interactives = 'a, button, .plan-card, .port-card, .service-card, .who-card, .testi-card, .team-card, .value-card, input, select, textarea';
    document.addEventListener('mouseover', (e) => {
      if (e.target.closest(interactives)) {
        this.dot.classList.add('hovered');
        this.ring.classList.add('hovered');
      }
    });
    document.addEventListener('mouseout', (e) => {
      if (e.target.closest(interactives)) {
        this.dot.classList.remove('hovered');
        this.ring.classList.remove('hovered');
      }
    });
  }
};

/* ── PAGE NAVIGATION ──────────────────────────────────────── */
const PageNav = {
  pages: ['home', 'services', 'about', 'portfolio', 'pricing', 'contact'],
  currentPage: 'home',

  init() {
    // Set up nav link clicks
    document.querySelectorAll('[data-page]').forEach(el => {
      el.addEventListener('click', (e) => {
        e.preventDefault();
        const target = el.getAttribute('data-page');
        this.navigate(target);
      });
    });

    // Handle browser back/forward
    window.addEventListener('popstate', (e) => {
      const page = e.state?.page || 'home';
      this.showPage(page, false);
    });

    // Load page from URL hash if present
    const hash = window.location.hash.replace('#', '');
    if (this.pages.includes(hash)) {
      this.showPage(hash, false);
    }
  },

  navigate(pageId) {
    if (!this.pages.includes(pageId)) return;
    this.showPage(pageId, true);
    window.history.pushState({ page: pageId }, '', '#' + pageId);
  },

  showPage(pageId, scroll = true) {
    // Hide all pages
    document.querySelectorAll('.page').forEach(p => {
      p.classList.remove('active');
      p.setAttribute('aria-hidden', 'true');
    });

    // Show target page
    const target = document.getElementById('page-' + pageId);
    if (!target) return;
    target.classList.add('active');
    target.setAttribute('aria-hidden', 'false');

    // Update nav active state
    document.querySelectorAll('[data-page]').forEach(el => {
      el.classList.toggle('active', el.getAttribute('data-page') === pageId);
    });

    this.currentPage = pageId;

    if (scroll) window.scrollTo({ top: 0, behavior: 'smooth' });

    // Re-trigger scroll reveal for newly visible elements
    ScrollReveal.observe();
  }
};

/* ── SCROLL REVEAL ────────────────────────────────────────── */
const ScrollReveal = {
  observer: null,

  init() {
    this.observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          this.observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

    this.observe();
  },

  observe() {
    // Find all unrevealed elements in active page
    document.querySelectorAll('.reveal:not(.visible)').forEach(el => {
      this.observer.observe(el);
    });
  }
};

/* ── PORTFOLIO CATEGORY TABS ──────────────────────────────── */
const PortfolioTabs = {
  init() {
    document.querySelectorAll('.cat-tab').forEach(btn => {
      btn.addEventListener('click', () => {
        const cat = btn.getAttribute('data-cat');
        this.switchCategory(cat, btn);
      });
    });
  },

  switchCategory(catId, activeBtn) {
    // Hide all category sections
    document.querySelectorAll('.cat-section').forEach(s => {
      s.classList.remove('active');
    });
    // Deactivate all tabs
    document.querySelectorAll('.cat-tab').forEach(b => {
      b.classList.remove('active');
    });
    // Show selected category
    const section = document.getElementById('cat-' + catId);
    if (section) section.classList.add('active');
    if (activeBtn) activeBtn.classList.add('active');

    // Reveal cards in the new section
    setTimeout(() => ScrollReveal.observe(), 50);
  }
};

/* ── CONTACT FORM ─────────────────────────────────────────── */
const ContactForm = {
  init() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      this.handleSubmit(form);
    });
  },

  handleSubmit(form) {
    const btn = form.querySelector('.form-submit');
    const originalText = btn.textContent;

    // Show loading state
    btn.textContent = 'Sending...';
    btn.disabled = true;

    // Simulate form submission (replace with real API call)
    setTimeout(() => {
      btn.textContent = '✅ Sent! We\'ll call you within 2 hours.';
      btn.style.background = '#4ade80';
      btn.style.color = '#000';

      setTimeout(() => {
        btn.textContent = originalText;
        btn.style.background = '';
        btn.style.color = '';
        btn.disabled = false;
        form.reset();
      }, 4000);
    }, 1500);
  }
};

/* ── NAVBAR SCROLL EFFECT ─────────────────────────────────── */
const NavbarEffect = {
  init() {
    const nav = document.querySelector('.navbar');
    if (!nav) return;

    window.addEventListener('scroll', () => {
      if (window.scrollY > 50) {
        nav.style.borderBottomColor = 'rgba(201,168,76,0.25)';
      } else {
        nav.style.borderBottomColor = '';
      }
    }, { passive: true });
  }
};

/* ── PLAN CTA CLICK ───────────────────────────────────────── */
const PricingCTA = {
  init() {
    document.querySelectorAll('.plan-cta').forEach(btn => {
      btn.addEventListener('click', () => {
        PageNav.navigate('contact');
      });
    });
  }
};

/* ── INIT ALL ─────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  CursorManager.init();
  PageNav.init();
  ScrollReveal.init();
  PortfolioTabs.init();
  ContactForm.init();
  NavbarEffect.init();
  PricingCTA.init();
});
