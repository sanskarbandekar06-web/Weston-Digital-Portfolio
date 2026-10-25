/**
 * WESTON DIGITAL — APPLICATION ENTRY POINT
 */

import './styles/main.css';
import { initRouter } from './router.js';
import { renderReelModal, initReelModal } from './components/ReelModal.js';
import { renderMemberModal, initMemberModal } from './components/MemberModal.js';
import { initToastSystem } from './components/Toast.js';

document.addEventListener('DOMContentLoaded', () => {
  const app = document.getElementById('app');
  if (!app) return;

  app.innerHTML = `
    <div id="header-mount"></div>
    <div id="content-mount"></div>
    <div id="footer-mount"></div>
    <div id="modal-mount">
      ${renderReelModal()}
      ${renderMemberModal()}
    </div>
    <div id="toast-mount"></div>
  `;

  // Initialize Global Component Services
  initToastSystem();
  initReelModal();
  initMemberModal();

  // Initialize Routing
  initRouter();
});
