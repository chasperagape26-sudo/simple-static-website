(function() {
  // Theme and mobile navigation utilities.
  // This module handles persistent dark/light mode and the mobile hamburger menu toggle.
  
  // Initialize theme on page load
  function initializeTheme() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    applyTheme(savedTheme);
  }

  // Apply theme to the document
  function applyTheme(theme) {
    const htmlElement = document.documentElement;
    const themeIcon = document.querySelector('.theme-icon');

    if (theme === 'dark') {
      htmlElement.setAttribute('data-theme', 'dark');
      if (themeIcon) themeIcon.textContent = '☀️';
    } else {
      htmlElement.removeAttribute('data-theme');
      if (themeIcon) themeIcon.textContent = '🌙';
    }

    localStorage.setItem('theme', theme);
  }

  // Set up event listener
  function setupThemeToggle() {
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
      themeToggle.addEventListener('click', function() {
        const currentTheme = localStorage.getItem('theme') || 'light';
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        applyTheme(newTheme);
      });
    }
  }

  // Set up mobile navigation toggle
  function setupMobileNavToggle() {
    const navToggle = document.getElementById('mobileMenuToggle');
    const siteNav = document.getElementById('siteNav');
    if (navToggle && siteNav) {
      // Toggle the mobile menu and update ARIA state for accessibility
      navToggle.addEventListener('click', function() {
        const isOpen = siteNav.classList.toggle('open');
        navToggle.setAttribute('aria-expanded', String(isOpen));
      });

      // Close the mobile menu when a navigation link is selected
      siteNav.querySelectorAll('a').forEach(function(link) {
        link.addEventListener('click', function() {
          siteNav.classList.remove('open');
          navToggle.setAttribute('aria-expanded', 'false');
        });
      });
    }
  }

  // Run on DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function() {
      initializeTheme();
      setupThemeToggle();
      setupMobileNavToggle();
    });
  } else {
    initializeTheme();
    setupThemeToggle();
    setupMobileNavToggle();
  }
})();