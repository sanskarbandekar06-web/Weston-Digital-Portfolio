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
            <h4 class="footer-col-title">DISPATCH & SOCIAL</h4>
            <ul class="footer-col-list">
              <li><a href="https://instagram.com" target="_blank" rel="noopener">Instagram Archive ↗</a></li>
              <li><a href="https://vimeo.com" target="_blank" rel="noopener">Vimeo Lookbooks ↗</a></li>
              <li><a href="https://substack.com" target="_blank" rel="noopener">Substack Dispatches ↗</a></li>
              <li><a href="https://are.na" target="_blank" rel="noopener">Are.na Inquiries ↗</a></li>
              <li style="margin-top: 0.75rem;">
                <span style="font-size: 11px; color: var(--text-muted); display: block;">DIRECT LINE</span>
                <a href="mailto:inquire@westondigital.studio" style="font-weight: 600; color: var(--primary);">inquire@westondigital.studio</a>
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
