/**
 * WESTON DIGITAL — SITE FOOTER
 */

export function renderFooter() {
  return `
    <footer class="site-footer" id="main-footer">
      <div class="site-container">
        <div class="footer-top-grid">
          <div class="footer-brand">
            <h3>WESTON DIGITAL</h3>
            <p>Editorial creative direction, digital brand architecture, and campaign choreography for distinguished global maisons and culture-shaping enterprises.</p>
            <div style="margin-top: 1.25rem;">
              <span class="badge-chip">● GLOBAL COLLECTIVE EDITION 24.1</span>
            </div>
          </div>

          <div class="footer-col">
            <h4 class="footer-col-title">STUDIO COORDINATES</h4>
            <div class="footer-col-list">
              <div>
                <strong>VENICE BEACH</strong><br>
                <span>Abbot Kinney Blvd<br>CA 90291, USA</span>
              </div>
              <div style="margin-top: 0.75rem;">
                <strong>LONDON</strong><br>
                <span>Redchurch St, Shoreditch<br>E2 7DD, United Kingdom</span>
              </div>
            </div>
          </div>

          <div class="footer-col">
            <h4 class="footer-col-title">GLOBAL LABS</h4>
            <div class="footer-col-list">
              <div>
                <strong>TOKYO</strong><br>
                <span>Aoyama, Minato-ku<br>107-0062, Japan</span>
              </div>
              <div style="margin-top: 0.75rem;">
                <strong>NYC</strong><br>
                <span>Crosby St, SoHo<br>NY 10012, USA</span>
              </div>
            </div>
          </div>

          <div class="footer-col">
            <h4 class="footer-col-title">DIRECT INQUIRIES & DISPATCH</h4>
            <ul class="footer-col-list">
              <li>
                <span style="font-size: 10px; font-weight: 700; letter-spacing: 0.12em; color: var(--text-muted); display: block; margin-bottom: 0.25rem;">STUDIO EMAIL</span>
                <a href="mailto:digitalweston@outlook.com" style="font-weight: 600; color: var(--primary); font-size: 13.5px;" title="Email Weston Digital">digitalweston@outlook.com ↗</a>
              </li>
              <li style="margin-top: 0.85rem;">
                <span style="font-size: 10px; font-weight: 700; letter-spacing: 0.12em; color: var(--text-muted); display: block; margin-bottom: 0.35rem;">WHATSAPP / DIRECT LINES</span>
                <div style="display: flex; flex-direction: column; gap: 0.5rem;">
                  <a href="https://wa.me/919867009590" target="_blank" rel="noopener noreferrer" class="footer-whatsapp-link" title="Open WhatsApp chat with +91 98670 09590">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#25D366" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink: 0;"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>
                    <span>+91 98670 09590</span>
                    <span style="font-size: 10px; color: var(--text-muted); font-weight: normal;">(WhatsApp ↗)</span>
                  </a>
                  <a href="https://wa.me/919225255941" target="_blank" rel="noopener noreferrer" class="footer-whatsapp-link" title="Open WhatsApp chat with +91 92252 55941">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#25D366" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink: 0;"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>
                    <span>+91 92252 55941</span>
                    <span style="font-size: 10px; color: var(--text-muted); font-weight: normal;">(WhatsApp ↗)</span>
                  </a>
                </div>
              </li>
              <li style="margin-top: 0.85rem; padding-top: 0.65rem; border-top: 1px solid var(--hairline-subtle);">
                <div style="display: flex; gap: 1rem; flex-wrap: wrap;">
                  <a href="https://instagram.com" target="_blank" rel="noopener" style="font-size: 12px;">Instagram ↗</a>
                  <a href="https://vimeo.com" target="_blank" rel="noopener" style="font-size: 12px;">Vimeo ↗</a>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div class="footer-bottom">
          <div>
            © 2026 WESTON DIGITAL STUDIO LLC • COLOPHON • PRIVACY FRAMEWORK
          </div>
          <div>
            SET IN OSWALD & SPACE GROTESK • ALL RIGHTS RESERVED
          </div>
        </div>
      </div>
    </footer>
  `;
}
