// ══════════════════════════════════════════
// Meritron Global — main.js
// Handles: mobile nav toggle, sticky nav shadow,
// scroll-reveal animations, and service tabs.
// ══════════════════════════════════════════

document.addEventListener('DOMContentLoaded', function () {

  // ── Mobile hamburger menu ──────────────────
  var hamburger = document.getElementById('hamburger');
  var navMenu = document.getElementById('navMenu');

  if (hamburger && navMenu) {
    hamburger.addEventListener('click', function () {
      navMenu.classList.toggle('open');
      hamburger.classList.toggle('open');
    });

    // Close mobile menu when a link is clicked
    navMenu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        navMenu.classList.remove('open');
        hamburger.classList.remove('open');
      });
    });
  }

  // ── Sticky nav shadow on scroll ─────────────
  var mainNav = document.getElementById('mainNav');
  if (mainNav) {
    var onScroll = function () {
      if (window.scrollY > 10) {
        mainNav.classList.add('scrolled');
      } else {
        mainNav.classList.remove('scrolled');
      }
    };
    window.addEventListener('scroll', onScroll);
    onScroll(); // run once on load
  }

  // ── Scroll-reveal animations ────────────────
  var revealEls = document.querySelectorAll('.reveal');
  if (revealEls.length) {
    if ('IntersectionObserver' in window) {
      var observer = new IntersectionObserver(function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            obs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

      revealEls.forEach(function (el) {
        observer.observe(el);
      });
    } else {
      // Fallback: no IntersectionObserver support — just show everything
      revealEls.forEach(function (el) {
        el.classList.add('visible');
      });
    }
  }

  // ── Service tabs (AI & Data / Software Engineering / Staffing) ──
  var tabBtns = document.querySelectorAll('.tab-btn[data-tab]');
  if (tabBtns.length) {
    tabBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var target = btn.getAttribute('data-tab');

        // Update buttons
        tabBtns.forEach(function (b) {
          b.classList.toggle('active', b === btn);
        });

        // Update panels
        document.querySelectorAll('.tab-panel').forEach(function (panel) {
          panel.classList.toggle('active', panel.id === 'tab-' + target);
        });
      });
    });
  }

});
