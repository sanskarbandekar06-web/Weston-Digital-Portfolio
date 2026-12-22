/**
 * WESTON DIGITAL — APPLICATION ENTRY POINT
 */

import './styles/main.css';
import { initRouter } from './router.js';
import { renderReelModal, initReelModal } from './components/ReelModal.js';
import { renderMemberModal, initMemberModal } from './components/MemberModal.js';
import { renderProjectDossierModal, initProjectDossierModal } from './components/ProjectDossierModal.js';
import { renderClientDossierModal, initClientDossierModal } from './components/ClientDossierModal.js';
import { initToastSystem } from './components/Toast.js';
import { initAssetPreloader } from './utils/preloader.js';

const HERO_IMAGE_SRC = '/assets/Brutalist%20Geometry%20Beneath%20a%20Pale%20Sky.webp';

function preloadHeroImage() {
  return new Promise((resolve) => {
    const img = new Image();
    img.fetchPriority = 'high';
    img.src = HERO_IMAGE_SRC;

    const done = () => resolve();

    if (img.complete) {
      if (img.decode) {
        img.decode().then(done).catch(done);
      } else {
        done();
      }
      return;
    }

    img.onload = () => {
      if (img.decode) {
        img.decode().then(done).catch(done);
      } else {
        done();
      }
    };
    img.onerror = done;

    // Safety fallback so a slow or offline network never blocks app mount indefinitely
    setTimeout(done, 4000);
  });
}

function bootstrapApp() {
  const app = document.getElementById('app');
  if (!app) return;

  app.innerHTML = `
    <div id="header-mount"></div>
    <div id="content-mount"></div>
    <div id="footer-mount"></div>
    <div id="modal-mount">
      ${renderReelModal()}
      ${renderMemberModal()}
      ${renderProjectDossierModal()}
      ${renderClientDossierModal()}
    </div>
    <div id="toast-mount"></div>
  `;

  // Initialize Global Component Services
  initToastSystem();
  initReelModal();
  initMemberModal();
  initProjectDossierModal();
  initClientDossierModal();

  // Initialize Routing
  initRouter();

  // Preload remaining portfolio images & reels in background
  initAssetPreloader();
}

async function startApp() {
  await preloadHeroImage();
  bootstrapApp();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', startApp);
} else {
  startApp();
}
