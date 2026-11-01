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
            <p>From websites to social campaigns, we bring creative ideas to life through design, technology, and storytelling.</p>
            <div style="margin-top: 1.25rem;">
              <span class="badge-chip">INDEPENDENT DIGITAL CREATIVE AGENCY · INDIA</span>
            </div>
          </div>

          <div class="footer-col">
            <h4 class="footer-col-title">OUR SERVICES</h4>
            <div class="footer-col-list">
              <div>
                <strong>SOCIAL MEDIA & MARKETING</strong><br>
                <span>Help to grow your business online and make it more attractive.</span>
              </div>
              <div style="margin-top: 0.85rem;">
                <strong>WEBSITES REDESIGN AND DEVELOPMENT</strong><br>
                <span>Modernising existing websites, create new websites and enhance the digital experiences.</span>
              </div>
            </div>
          </div>

          <div class="footer-col">
            <h4 class="footer-col-title">STUDIO</h4>
            <div class="footer-col-list">
              <div>
                <strong>LOCATION</strong><br>
                <span>India — Remote Studio</span>
              </div>
              <div style="margin-top: 0.85rem;">
                <strong>TEAM</strong><br>
                <span>Digital Creative Agency</span>
              </div>
              <div style="margin-top: 0.85rem;">
                <strong>WHAT WE DO</strong><br>
                <span>Web, Marketing &amp; Creative Solutions</span>
              </div>
            </div>
          </div>

          <div class="footer-col">
            <h4 class="footer-col-title">GET IN TOUCH</h4>
            <ul class="footer-col-list">
              <li>
                <span style="font-size: 10px; font-weight: 700; letter-spacing: 0.12em; color: var(--text-muted); display: block; margin-bottom: 0.25rem;">EMAIL</span>
                <a href="mailto:digitalweston@outlook.com" class="footer-email-link" onclick="window.handleFooterEmailClick(event)" title="Email Weston Digital (opens default mail app and copies address)">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink: 0;"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
                  <span>digitalweston@outlook.com</span>
                  <span style="font-size: 10px; color: var(--text-muted);">↗</span>
                </a>
                <div class="footer-email-actions">
                  <a href="https://mail.google.com/mail/?view=cm&fs=1&to=digitalweston@outlook.com" target="_blank" rel="noopener noreferrer" class="footer-email-pill" title="Compose in Gmail Web">Gmail ↗</a>
                  <a href="https://outlook.live.com/mail/0/deeplink/compose?to=digitalweston@outlook.com" target="_blank" rel="noopener noreferrer" class="footer-email-pill" title="Compose in Outlook Web">Outlook ↗</a>
                  <button type="button" class="footer-email-pill" onclick="window.copyEmailAddress('digitalweston@outlook.com', this)" title="Copy email address to clipboard">Copy</button>
                </div>
              </li>
              <li style="margin-top: 0.85rem;">
                <span style="font-size: 10px; font-weight: 700; letter-spacing: 0.12em; color: var(--text-muted); display: block; margin-bottom: 0.35rem;">WHATSAPP</span>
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
            </ul>
          </div>
        </div>

        <div class="footer-bottom">
          <div>
            © 2026 WESTON DIGITAL. ALL RIGHTS RESERVED.
          </div>
          <div>
            INDEPENDENTLY BUILT. CREATIVELY DRIVEN.
          </div>
        </div>
      </div>
    </footer>
  `;
}

// Global helpers for bulletproof email handling
if (typeof window !== 'undefined') {
  window.handleFooterEmailClick = (e) => {
    const email = 'digitalweston@outlook.com';
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(email).catch(() => { });
    }
    if (window.showToast) {
      window.showToast(`✓ Copied ${email} to clipboard! Opening mail client...`);
    }
  };

  window.copyEmailAddress = (email, btn) => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(email).then(() => {
        if (btn) {
          const originalText = btn.innerText;
          btn.innerText = '✓ Copied!';
          setTimeout(() => { btn.innerText = originalText; }, 2000);
        }
        if (window.showToast) {
          window.showToast(`✓ Copied ${email} to clipboard!`);
        }
      }).catch(() => {
        if (window.showToast) window.showToast(`Email: ${email}`);
      });
    }
  };
}
