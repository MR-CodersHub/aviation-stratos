/* ==========================================================================
   Stratos.aero — Shared Navbar, Theme (Dark/Light) & RTL Toggle
   ========================================================================== */

(function initThemeAndDirEarly() {
  const savedTheme = localStorage.getItem('stratos-theme');
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
    document.documentElement.classList.add('dark');
  } else {
    document.documentElement.classList.remove('dark');
  }

  const savedDir = localStorage.getItem('stratos-dir');
  if (savedDir === 'rtl' || savedDir === 'ltr') {
    document.documentElement.setAttribute('dir', savedDir);
  } else {
    const rtlLangs = ['ar', 'he', 'fa', 'ur'];
    const lang = (navigator.language || 'en').slice(0, 2).toLowerCase();
    document.documentElement.setAttribute('dir', rtlLangs.includes(lang) ? 'rtl' : 'ltr');
  }
})();

document.addEventListener('DOMContentLoaded', () => {
  const mount = document.getElementById('site-navbar');
  if (!mount) return;

  const isInPages = window.location.pathname.includes('/pages/');
  const base = isInPages ? '../' : '';
  const pagesBase = isInPages ? '' : 'pages/';
  const currentFile = (window.location.pathname.split('/').pop() || 'index.html').toLowerCase();

  const links = [
    { label: 'Home', href: `${base}index.html`, file: 'index.html' },
    { label: 'Home 2', href: `${pagesBase}home-2.html`, file: 'home-2.html' },
    { label: 'About', href: `${pagesBase}about.html`, file: 'about.html' },
    { label: 'Services', href: `${pagesBase}services.html`, file: 'services.html', match: ['services.html', 'service-details.html'] },
    { label: 'Blog', href: `${pagesBase}blog.html`, file: 'blog.html', match: ['blog.html', 'blog-details.html'] },
    { label: 'Pricing', href: `${pagesBase}pricing.html`, file: 'pricing.html' },
    { label: 'Contact', href: `${pagesBase}contact.html`, file: 'contact.html' }
  ];

  const navLinksHtml = links
    .map((item) => {
      const isActive = item.match ? item.match.includes(currentFile) : currentFile === item.file;
      return `<a href="${item.href}" class="${isActive ? 'active' : ''}">${item.label}</a>`;
    })
    .join('');

  const isDark = document.documentElement.classList.contains('dark');
  const isRtl = document.documentElement.getAttribute('dir') === 'rtl';

  mount.innerHTML = `
    <header class="site-header">
      <div class="header-inner">
        <a href="${base}index.html" class="brand-logo" aria-label="Stratos Home">
          <img src="${base}assets/images/stratos-logo.png" alt="Stratos Logo" class="h-8 w-8 object-contain rounded-md" />
          <span>Stratos</span>
        </a>

        <nav class="nav-pill" id="navPill" aria-label="Primary Navigation">
          ${navLinksHtml}
        </nav>

        <div class="header-actions">
          <button type="button" class="icon-toggle-btn" id="themeToggleBtn" aria-label="Toggle Dark or Light Mode" title="Toggle Dark/Light Mode">
            <i data-lucide="${isDark ? 'sun' : 'moon'}" class="w-4 h-4"></i>
            <span class="hidden sm:inline">${isDark ? 'Light' : 'Dark'}</span>
          </button>
          <button type="button" class="icon-toggle-btn" id="rtlToggleBtn" aria-label="Toggle RTL or LTR Layout" title="Toggle RTL/LTR">
            <i data-lucide="arrow-left-right" class="w-3.5 h-3.5"></i>
            <span>${isRtl ? 'LTR' : 'RTL'}</span>
          </button>
          <a href="${pagesBase}contact.html" class="header-cta">Get Started</a>
          <button class="mobile-menu-btn" id="mobileMenuBtn" aria-label="Toggle navigation menu" aria-expanded="false">
            <i data-lucide="menu" class="w-5 h-5"></i>
          </button>
        </div>
      </div>
    </header>
  `;

  // Scroll glass effect
  const header = mount.querySelector('.site-header');
  const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 40);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Mobile menu toggle
  const menuBtn = document.getElementById('mobileMenuBtn');
  const navPill = document.getElementById('navPill');
  if (menuBtn && navPill) {
    menuBtn.addEventListener('click', () => {
      const open = navPill.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', String(open));
    });
    navPill.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => {
        navPill.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Dark / Light Mode toggle
  const themeBtn = document.getElementById('themeToggleBtn');
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const nowDark = document.documentElement.classList.toggle('dark');
      localStorage.setItem('stratos-theme', nowDark ? 'dark' : 'light');
      themeBtn.innerHTML = `<i data-lucide="${nowDark ? 'sun' : 'moon'}" class="w-4 h-4"></i><span class="hidden sm:inline">${nowDark ? 'Light' : 'Dark'}</span>`;
      if (window.lucide) window.lucide.createIcons();
    });
  }

  // RTL / LTR toggle
  const rtlBtn = document.getElementById('rtlToggleBtn');
  if (rtlBtn) {
    rtlBtn.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('dir') === 'rtl' ? 'rtl' : 'ltr';
      const next = current === 'rtl' ? 'ltr' : 'rtl';
      document.documentElement.setAttribute('dir', next);
      localStorage.setItem('stratos-dir', next);
      rtlBtn.querySelector('span').textContent = next === 'rtl' ? 'LTR' : 'RTL';
    });
  }

  if (window.lucide) window.lucide.createIcons();
});
