// main.js — Ananta Raj Portfolio

document.addEventListener('DOMContentLoaded', () => {

  // ── Navbar scroll effect ──
  const navbar = document.querySelector('.navbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 40);
    });
  }

  // ── Hamburger Menu Toggle ──
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.querySelector('.nav-links');
  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      navLinks.classList.toggle('active');
      document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
    });

    // Close menu when clicking a link
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
        document.body.style.overflow = '';
      });
    });
  }

  // ── Reveal on scroll ──
  const revealEls = document.querySelectorAll('.reveal-up, .reveal-fade, .reveal-scale');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(el => {
      if (el.isIntersecting) {
        el.target.classList.add('visible');
        observer.unobserve(el.target);
      }
    });
  }, { threshold: 0.12 });
  revealEls.forEach(el => observer.observe(el));

  // ── Doc modal open/close ──
  window.openDoc = function(id) {
    const modal = document.getElementById(id);
    if (modal) {
      modal.classList.add('open');
      document.body.style.overflow = 'hidden';
    }
  };
  window.closeDoc = function(id) {
    const modal = document.getElementById(id);
    if (modal) {
      modal.classList.remove('open');
      document.body.style.overflow = '';
    }
  };

  // Close modal on background click
  document.querySelectorAll('.doc-modal-bg').forEach(bg => {
    bg.addEventListener('click', () => {
      const modal = bg.closest('.doc-modal');
      if (modal) {
        modal.classList.remove('open');
        document.body.style.overflow = '';
      }
    });
  });

  // ── Gantt bar animation on scroll ──
  const ganttFills = document.querySelectorAll('.gantt-fill');
  if (ganttFills.length) {
    const ganttObs = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          const target = e.target.dataset.width;
          e.target.style.width = target;
          ganttObs.unobserve(e.target);
        }
      });
    }, { threshold: 0.3 });
    ganttFills.forEach(f => {
      const w = f.style.width;
      f.dataset.width = w;
      f.style.width = '0%';
      ganttObs.observe(f);
    });
  }

  // ── Escape key closes modals ──
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.doc-modal.open').forEach(m => {
        m.classList.remove('open');
        document.body.style.overflow = '';
      });
    }
  });

  // ── Dossier Hub tab switching ──
  window.switchDossier = function(btn, paneId) {
    const container = btn.closest('.dossier-container');
    
    // Update nav items
    container.querySelectorAll('.dossier-nav-item').forEach(item => {
      item.classList.remove('active');
    });
    btn.classList.add('active');

    // Update panes
    container.querySelectorAll('.dossier-pane').forEach(pane => {
      pane.classList.remove('active');
    });
    const activePane = document.getElementById(paneId);
    if (activePane) {
      activePane.classList.add('active');
      
      // If WBS tab, ensure Mermaid is rendered
      if (paneId.includes('wbs') && window.mermaid) {
        mermaid.init(undefined, activePane.querySelectorAll('.mermaid'));
      }
    }

    // Reset scroll of content area
    const contentArea = container.querySelector('.dossier-content');
    if (contentArea) contentArea.scrollTop = 0;
  };

  // Initialize Mermaid if present
  if (window.mermaid) {
    mermaid.initialize({
      startOnLoad: true,
      theme: 'neutral',
      fontFamily: 'Inter',
      securityLevel: 'loose'
    });
  }

  console.log('Portfolio loaded — Ananta Raj');
});
