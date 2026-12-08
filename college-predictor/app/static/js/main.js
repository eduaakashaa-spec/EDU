// EduAakashaa – Frontend JS

document.addEventListener('DOMContentLoaded', () => {
  // Collapsible nav toggle (all screen sizes)
  const hamburger = document.getElementById('hamburger');
  const nav = document.getElementById('nav');

  if (hamburger && nav) {
    const closeNav = () => {
      nav.classList.remove('open');
      hamburger.classList.remove('active');
      hamburger.setAttribute('aria-expanded', 'false');
    };

    hamburger.addEventListener('click', (e) => {
      e.stopPropagation();
      nav.classList.toggle('open');
      hamburger.classList.toggle('active');
      hamburger.setAttribute('aria-expanded', String(nav.classList.contains('open')));
    });

    // Close after picking a destination (but let dropdown parents expand)
    nav.querySelectorAll('.nav__link').forEach(link => {
      link.addEventListener('click', () => {
        if (!link.closest('.nav__item--dropdown')) closeNav();
      });
    });

    // Close when clicking outside the menu
    document.addEventListener('click', (e) => {
      if (nav.classList.contains('open') &&
          !nav.contains(e.target) && !hamburger.contains(e.target)) {
        closeNav();
      }
    });

    // Close on Escape
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeNav();
    });
  }

  // Grouped dropdown toggles. The top-level item is a category (href="#"), so
  // never navigate on click. Below 1024px the nav is a panel and the dropdown
  // is an accordion toggled by tap; above that it opens on hover (CSS).
  const dropdownItems = document.querySelectorAll('.nav__item--dropdown');
  dropdownItems.forEach(item => {
    const link = item.querySelector('.nav__link');
    if (link) {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        if (window.innerWidth <= 1024) {
          // accordion: only one section open at a time
          dropdownItems.forEach(o => { if (o !== item) o.classList.remove('open'); });
          item.classList.toggle('open');
        }
      });
    }
  });

  // A wide (mega) dropdown must not run past the right edge of the window: shift it left by the overhang.
  document.querySelectorAll('.nav__dropdown--mega').forEach(menu => {
    const item = menu.closest('.nav__item--dropdown');
    if (!item) return;
    item.addEventListener('mouseenter', () => {
      menu.style.marginLeft = '';
      if (window.innerWidth <= 1024) return;
      const over = menu.getBoundingClientRect().right - (document.documentElement.clientWidth - 12);
      if (over > 0) menu.style.marginLeft = (-over) + 'px';
    });
  });

  // Sidebar active link highlight on scroll
  const sidebar = document.getElementById('sidebar');
  if (sidebar) {
    const sidebarLinks = sidebar.querySelectorAll('.sidebar__link');
    const sections = [];

    sidebarLinks.forEach(link => {
      const href = link.getAttribute('href');
      if (href && href.startsWith('#')) {
        const target = document.querySelector(href);
        if (target) sections.push({ el: target, link });
      }
    });

    const updateActive = () => {
      const scrollY = window.scrollY + 200;
      let current = null;

      sections.forEach(({ el, link }) => {
        if (el.offsetTop <= scrollY) {
          current = link;
        }
      });

      sidebarLinks.forEach(l => l.classList.remove('active'));
      if (current) current.classList.add('active');
    };

    window.addEventListener('scroll', updateActive, { passive: true });
    updateActive();
  }

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        // Keep the URL in step and tell pages that switch tabs or panels on the hash (admin mentorship tabs, guide, city explorer); a pushState alone does not fire hashchange.
        const href = anchor.getAttribute('href');
        if (location.hash !== href) {
          history.pushState(null, '', href);
          window.dispatchEvent(new HashChangeEvent('hashchange'));
        }
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // Sticky header shadow on scroll
  const header = document.getElementById('header');
  if (header) {
    window.addEventListener('scroll', () => {
      header.style.boxShadow = window.scrollY > 50
        ? '0 2px 12px rgba(0,0,0,0.08)'
        : 'none';
    }, { passive: true });
  }
});
