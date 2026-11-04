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
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootstrapApp);
} else {
  bootstrapApp();
}
