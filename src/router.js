/**
 * WESTON DIGITAL — CLIENT-SIDE ROUTER
 * Powered by a single unified landing page architecture with dedicated sub-sections:
 * - #hero: Landing page hero & squad principal photos
 * - #members: Direct scroll to the 4 core craftsmen photos
 * - #clients: 4 featured clients + button to #/clients-vault
 * - #reels: 4 featured reels + button to #/reels-vault
 * - #websites: 4 featured websites + button to #/websites-vault
 * - Dedicated sub-views (Clients Vault, Reels Vault, Websites Vault, Client Dossiers)
 *   with instant EXIT buttons returning to the main landing page.
 */

import { renderHomePage, initHomeEvents } from './pages/Home.js';
import { renderClientDetailPage } from './pages/ClientDetail.js';
import { renderClientsVaultPage } from './pages/ClientsVault.js';
import { renderReelsPortfolioPage, initReelsEvents } from './pages/ReelsPortfolio.js';
import { renderWebsitesVaultPage, initWebsitesVaultEvents } from './pages/WebsitesVault.js';
import { renderHeader, initHeaderEvents } from './components/Header.js';
import { renderFooter } from './components/Footer.js';

export function handleRoute() {
  const hash = window.location.hash || '#hero';
  const appHeader = document.getElementById('header-mount');
  const appContent = document.getElementById('content-mount');
  const appFooter = document.getElementById('footer-mount');

  // Render Header if not already present
  if (appHeader && (!appHeader.children.length || !document.getElementById('main-header'))) {
    appHeader.innerHTML = renderHeader(hash);
    initHeaderEvents();
  }

  // Render Footer if not already present
  if (appFooter && (!appFooter.children.length || !document.querySelector('.site-footer'))) {
    appFooter.innerHTML = renderFooter();
  }

  // Cleanup visualizer if leaving previous view
  if (typeof window.cleanupAudioVisualizer === 'function') {
    window.cleanupAudioVisualizer();
  }

  // 1. Client Dossier Route (What we did for them & handling scope)
  if (hash.startsWith('#/client/')) {
    const slug = hash.replace('#/client/', '');
    if (appContent) {
      appContent.innerHTML = renderClientDetailPage(slug);
      const clientName = slug.replace(/-/g, ' ').toUpperCase();
      document.title = `${clientName} Client Dossier — Weston Digital`;
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
    return;
  }

  // 2. Clients Vault Route (Extended Section)
  if (hash === '#/clients-vault') {
    if (appContent) {
      appContent.innerHTML = renderClientsVaultPage();
      document.title = 'Clients Vault // All Partnerships — Weston Digital';
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
    return;
  }

  // 3. Reels Vault Route (Extended Section)
  if (hash === '#/reels-vault') {
    if (appContent) {
      appContent.innerHTML = renderReelsPortfolioPage();
      initReelsEvents();
      document.title = 'Reels Vault // 9:16 Vertical Cinema — Weston Digital';
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
    return;
  }

  // 4. Websites Vault Route (Extended Section)
  if (hash === '#/websites-vault') {
    if (appContent) {
      appContent.innerHTML = renderWebsitesVaultPage();
      initWebsitesVaultEvents();
      document.title = 'Websites Vault // Digital Platforms — Weston Digital';
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
    return;
  }

  // Section mappings for landing page sections
  const sectionMap = {
    '#/': 'hero',
    '#': 'hero',
    '': 'hero',
    '#hero': 'hero',
    '#/members': 'members',
    '#members': 'members',
    '#/who-we-are': 'members',
    '#who-we-are': 'members',
    '#/clients': 'clients',
    '#clients': 'clients',
    '#/reels': 'reels',
    '#reels': 'reels',
    '#/websites': 'websites',
    '#websites': 'websites',
    '#/works': 'websites',
    '#collective-works': 'websites',
    '#/case-study': 'case-study',
    '#case-study': 'case-study',
    '#/services': 'services-workflow',
    '#services-workflow': 'services-workflow',
    '#/workflow': 'services-workflow',
    '#/contact': 'commission-intake',
    '#commission-intake': 'commission-intake',
    '#cms-architecture': 'cms-architecture'
  };

  // Determine target section
  let targetSection = sectionMap[hash];
  if (!targetSection && hash.startsWith('#/case-study/')) {
    targetSection = 'case-study';
  } else if (!targetSection && hash.startsWith('#')) {
    targetSection = hash.replace(/^#\/?/, '');
  }
  if (!targetSection) {
    targetSection = 'hero';
  }

  // Ensure landing page is mounted in appContent
  const heroElement = document.getElementById('hero');
  if (!heroElement) {
    appContent.innerHTML = renderHomePage();
    initHomeEvents();
    document.title = 'Weston Digital — High-Fashion Editorial Creative Studio & Atelier';
  }

  // Smoothly scroll to target section
  if (targetSection && targetSection !== 'hero') {
    setTimeout(() => {
      const el = document.getElementById(targetSection);
      if (el) {
        const headerHeight = document.getElementById('main-header')?.offsetHeight || 70;
        const elementPosition = el.getBoundingClientRect().top + window.pageYOffset;
        const offsetPosition = Math.max(0, elementPosition - headerHeight - 12);
        window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
      }
    }, heroElement ? 10 : 80);
  } else {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

export function initRouter() {
  window.addEventListener('hashchange', handleRoute);
  window.addEventListener('load', handleRoute);
  handleRoute();
}
