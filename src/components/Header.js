/**
 * WESTON DIGITAL — SITE HEADER & NAVIGATION
 * Connected directly to the single landing page sections:
 * - #hero (01. HOMEPAGE)
 * - #who-we-are (02. SQUAD ROSTER)
 * - #collective-works (03. COLLECTIVE WORKS)
 * - #reels-vault (04. 9:16 VIDEO VAULT)
 * - #case-study (05. CASE STUDY)
 * - #services-workflow (06. SERVICES & SPRINT)
 * - #commission-intake (07. COMMISSION INTAKE)
 */

export function renderHeader(currentRoute = '#/') {
  return `
    <header class="site-header" id="main-header">
      <div class="site-container header-inner">
        <a href="#hero" onclick="window.scrollToSection('hero', event)" class="brand-logo" aria-label="Weston Digital Homepage">
          <span class="brand-icon-mark">W</span>
          <span>WESTON DIGITAL</span>
          <span class="brand-tagline-badge">STUDIO</span>
        </a>

        <nav class="desktop-nav" aria-label="Primary Navigation">
          <ul class="nav-links">
            <li><a href="#members" onclick="window.scrollToSection('members', event)" class="nav-link">MEMBERS</a></li>
            <li><a href="#websites" onclick="window.scrollToSection('websites', event)" class="nav-link">WEBSITES</a></li>
            <li><a href="#reels" onclick="window.scrollToSection('reels', event)" class="nav-link">REELS</a></li>
            <li hidden style="display: none;"><a href="#clients" onclick="window.scrollToSection('clients', event)" class="nav-link">CLIENTS</a></li>
            <li><a href="#services-workflow" onclick="window.scrollToSection('services-workflow', event)" class="nav-link">WORKFLOW</a></li>
            <li><a href="#commission-intake" onclick="window.scrollToSection('commission-intake', event)" class="nav-link">CONTACT</a></li>
          </ul>
        </nav>

        <div class="header-actions">
          <a href="#commission-intake" onclick="window.scrollToSection('commission-intake', event)" class="btn btn-primary btn-sm" id="header-cta-btn">
            <span>START PROJECT</span>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </a>
        </div>
      </div>
    </header>

    <!-- Mobile Drawer (Hamburger Menu) -->
    <div class="mobile-drawer" id="mobile-drawer" aria-hidden="true">
      <div class="mobile-drawer-header">
        <a href="#hero" class="brand-logo drawer-brand-logo" onclick="window.scrollToHero(event)" aria-label="Weston Digital Homepage & Hero Section" title="Go to Weston Digital Hero Section">
          <span class="brand-icon-mark">W</span>
          <span>WESTON DIGITAL</span>
          <span class="brand-tagline-badge">STUDIO</span>
        </a>
        <button class="mobile-menu-btn" id="mobile-drawer-close" aria-label="Close mobile menu">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
        </button>
      </div>

      <ul class="mobile-nav-list">
        <li><a href="#hero" class="mobile-nav-link" onclick="window.scrollToHero(event)"><span>00. HOME // WESTON DIGITAL</span> <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 18l6-6-6-6"/></svg></a></li>
        <li><a href="#members" class="mobile-nav-link" onclick="window.scrollToSection('members', event)"><span>01. MEMBERS</span> <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 18l6-6-6-6"/></svg></a></li>
        <li><a href="#websites" class="mobile-nav-link" onclick="window.scrollToSection('websites', event)"><span>02. WEBSITES</span> <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 18l6-6-6-6"/></svg></a></li>
        <li><a href="#reels" class="mobile-nav-link" onclick="window.scrollToSection('reels', event)"><span>03. REELS</span> <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 18l6-6-6-6"/></svg></a></li>
        <li hidden style="display: none;"><a href="#clients" class="mobile-nav-link" onclick="window.scrollToSection('clients', event)"><span>04. CLIENTS</span> <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 18l6-6-6-6"/></svg></a></li>
        <li><a href="#services-workflow" class="mobile-nav-link" onclick="window.scrollToSection('services-workflow', event)"><span>05. WORKFLOW & CADENCE</span> <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 18l6-6-6-6"/></svg></a></li>
        <li><a href="#commission-intake" class="mobile-nav-link" onclick="window.scrollToSection('commission-intake', event)"><span>06. CONTACT</span> <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 18l6-6-6-6"/></svg></a></li>
      </ul>

      <div class="mobile-drawer-footer">
        <a href="#commission-intake" class="btn btn-primary" style="width: 100%; justify-content: center;" onclick="window.scrollToSection('commission-intake', event)">
          INITIATE A COMMISSION
        </a>
      </div>
    </div>

    <!-- Mobile Bottom App Bar -->
    <nav class="mobile-bottom-bar" aria-label="Mobile Bottom Navigation">
      <a href="#hero" onclick="window.scrollToHero(event)" class="mobile-bottom-item">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>
        <span>HOME</span>
      </a>
      <a href="#members" onclick="window.scrollToSection('members', event)" class="mobile-bottom-item">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
        <span>MEMBERS</span>
      </a>
      <a href="#websites" onclick="window.scrollToSection('websites', event)" class="mobile-bottom-item">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><polygon points="12 8 8 12 12 16 16 12 12 8"></polygon></svg>
        <span>WEBSITES</span>
      </a>
      <a href="#reels" onclick="window.scrollToSection('reels', event)" class="mobile-bottom-item">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>
        <span>REELS</span>
      </a>
      <a href="#clients" onclick="window.scrollToSection('clients', event)" class="mobile-bottom-item" hidden style="display: none;">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path></svg>
        <span>CLIENTS</span>
      </a>
      <a href="#commission-intake" onclick="window.scrollToSection('commission-intake', event)" class="mobile-bottom-item">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
        <span>INQUIRE</span>
      </a>
    </nav>
  `;
}

export function initHeaderEvents() {
  const toggleBtn = document.getElementById('mobile-menu-toggle');
  const closeBtn = document.getElementById('mobile-drawer-close');
  const drawer = document.getElementById('mobile-drawer');

  window.closeMobileDrawer = () => {
    if (drawer) {
      drawer.classList.remove('open');
      drawer.setAttribute('aria-hidden', 'true');
      if (toggleBtn) toggleBtn.setAttribute('aria-expanded', 'false');
    }
  };

  window.scrollToHero = (e) => {
    if (e) {
      if (e.preventDefault) e.preventDefault();
      if (e.stopPropagation) e.stopPropagation();
    }
    window.closeMobileDrawer();

    const heroEl = document.getElementById('hero');
    if (heroEl) {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });

      try {
        history.replaceState(null, '', '#hero');
      } catch (_) {}
    } else {
      window.location.hash = '#hero';
    }
  };

  window.scrollToSection = (sectionId, e) => {
    if (e) {
      if (e.preventDefault) e.preventDefault();
      if (e.stopPropagation) e.stopPropagation();
    }
    window.closeMobileDrawer();

    if (sectionId === 'hero') {
      window.scrollToHero(e);
      return;
    }

    const targetEl = document.getElementById(sectionId);
    if (targetEl) {
      const headerHeight = document.getElementById('main-header')?.offsetHeight || 70;
      const elementPosition = targetEl.getBoundingClientRect().top + window.pageYOffset;
      const offsetPosition = Math.max(0, elementPosition - headerHeight - 12);

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });

      try {
        history.replaceState(null, '', `#${sectionId}`);
      } catch (_) {}
    } else {
      window.location.hash = '#/';
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          const headerHeight = document.getElementById('main-header')?.offsetHeight || 70;
          const pos = Math.max(0, el.getBoundingClientRect().top + window.pageYOffset - headerHeight - 12);
          window.scrollTo({ top: pos, behavior: 'smooth' });
        }
      }, 120);
    }
  };

  if (toggleBtn && drawer) {
    toggleBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = drawer.classList.contains('open');
      if (isOpen) {
        window.closeMobileDrawer();
      } else {
        drawer.classList.add('open');
        drawer.setAttribute('aria-hidden', 'false');
        toggleBtn.setAttribute('aria-expanded', 'true');
      }
    });
  }

  if (closeBtn) {
    closeBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      window.closeMobileDrawer();
    });
  }

  document.addEventListener('click', (e) => {
    if (drawer && drawer.classList.contains('open')) {
      if (!drawer.contains(e.target) && (!toggleBtn || !toggleBtn.contains(e.target))) {
        window.closeMobileDrawer();
      }
    }
  });

  // Global Exit-to-Landing-Page helper for sub-sections
  window.exitToLandingPage = (sectionId = 'hero', e) => {
    if (e && e.preventDefault) e.preventDefault();
    window.location.hash = `#${sectionId}`;
    setTimeout(() => {
      window.scrollToSection(sectionId);
    }, 60);
  };

  // Smart Scroll-Up Reveal Header:
  // When scrolling down past 80px, the header slides up smoothly.
  // The moment the user scrolls UP even a tiny bit, it immediately reveals itself!
  const header = document.getElementById('main-header');
  let lastScrollY = window.pageYOffset || document.documentElement.scrollTop;
  let ticking = false;

  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        const currentScrollY = window.pageYOffset || document.documentElement.scrollTop;
        const targetHeader = header || document.getElementById('main-header');
        if (targetHeader) {
          if (currentScrollY <= 40) {
            targetHeader.classList.remove('header-hidden');
            targetHeader.classList.remove('header-scrolled');
          } else if (currentScrollY > lastScrollY && currentScrollY > 80) {
            // Scrolling down: hide header
            targetHeader.classList.add('header-hidden');
            targetHeader.classList.add('header-scrolled');
          } else if (currentScrollY < lastScrollY) {
            // Scrolling up: reveal header IMMEDIATELY on any upward scroll
            targetHeader.classList.remove('header-hidden');
            targetHeader.classList.add('header-scrolled');
          }
        }
        lastScrollY = currentScrollY <= 0 ? 0 : currentScrollY;
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });
}
