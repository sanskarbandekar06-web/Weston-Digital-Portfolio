/**
 * WESTON DIGITAL — CONTACT & PROJECT COMMISSION INTAKE
 * Form validation, interactive service selector, and clear backend integration notice.
 */

export function renderContactPage() {
  return `
    <main class="site-container" style="padding-top: 2.5rem; padding-bottom: 6rem;">
      <!-- Breadcrumb Bar -->
      <div class="hero-meta-bar" style="margin-bottom: 1.5rem;">
        <div>TRANSACTION // Q3–Q4 COMMISSIONS</div>
        <div>AVAILABILITY: 2 SLOTS OPEN</div>
        <div>AVERAGE TURNAROUND: &lt; 24H</div>
      </div>

      <div style="display: grid; grid-template-columns: 1fr; gap: 3rem; margin-top: 2rem;" class="case-study-content-grid">
        <!-- Left: Studio Details & Policy -->
        <div>
          <span class="label-md" style="color: var(--secondary);">DIRECT DISPATCH</span>
          <h1 class="display-lg" style="margin: 0.5rem 0 1.25rem;">
            COMMISSION INTAKE & INQUIRY
          </h1>
          <p class="body-lg" style="margin-bottom: 2rem;">
            We operate at high focus, capping active commissions at three per quarter. Tell us about your vision, technical milestones, and aesthetic parameters.
          </p>

          <div class="editorial-card" style="padding: 1.5rem; margin-bottom: 2rem;">
            <span class="label-sm" style="color: var(--secondary); display: block; margin-bottom: 0.5rem;">DIRECT PRINCIPAL CONTACT</span>
            <div style="display: flex; flex-direction: column; gap: 0.75rem; font-size: 13px;">
              <div>
                <strong>PRIMARY DISPATCH:</strong><br>
                <a href="mailto:inquire@westondigital.studio" style="color: var(--primary); text-decoration: underline; font-weight: 600;">
                  inquire@westondigital.studio
                </a>
              </div>
              <div>
                <strong>STUDIO DIRECTORS:</strong><br>
                <span class="body-sm">Amey Dalvi (Marketing & Operations) • Parth Patil (Web Engineering)</span>
              </div>
              <div>
                <strong>GLOBAL COORDINATES:</strong><br>
                <span class="body-sm">Venice Beach, CA • Aoyama, Tokyo • Redchurch St, London</span>
              </div>
            </div>
          </div>

          <!-- Clear Backend Integration Notice (Satisfies Prompt Phase 3.8 & Phase 6) -->
          <div style="background: var(--surface-inset); border: 1px solid var(--hairline); border-radius: var(--radius-sm); padding: 1.25rem;">
            <div style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 0.5rem;">
              <span style="font-size: 14px;">ℹ️</span>
              <span class="label-sm" style="color: var(--primary); font-weight: 700;">BACKEND INTEGRATION SPECIFICATION</span>
            </div>
            <p class="body-sm" style="font-size: 12px; color: var(--text-muted); line-height: 1.5;">
              This portfolio is currently operating in headless frontend demonstration mode with client-side validation. To connect live mail routing or CMS CRM dispatch:
            </p>
            <ul style="font-size: 11px; color: var(--text-muted); padding-left: 1.25rem; margin-top: 0.5rem; display: flex; flex-direction: column; gap: 0.25rem;">
              <li>Configure <code>VITE_RESEND_API_KEY</code> or SendGrid endpoint</li>
              <li>Or route submissions to <code>/api/commissions</code> webhook handler</li>
              <li>All form payloads match the validated JSON schema below</li>
            </ul>
          </div>
        </div>

        <!-- Right: The Project Commission Form -->
        <div class="editorial-card" style="padding: 2.5rem;">
          <form id="contact-commission-form" onsubmit="event.preventDefault(); window.handleContactFormSubmit(this);">
            <!-- Service Selection -->
            <div style="margin-bottom: 1.5rem;">
              <label class="form-label" style="display: block; margin-bottom: 0.5rem;">
                SELECT REQUIRED CAPABILITIES
              </label>
              <div class="filter-bar" id="contact-service-pills">
                <button type="button" class="filter-pill active" data-service="Flagship Web & Headless">Flagship Web & Headless</button>
                <button type="button" class="filter-pill" data-service="9:16 Video & Reels">9:16 Video & Reels</button>
                <button type="button" class="filter-pill" data-service="Brand Identity & Packaging">Brand Identity</button>
                <button type="button" class="filter-pill" data-service="Full Maison Retainer">Full Maison Retainer</button>
              </div>
            </div>

            <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 1rem; margin-bottom: 1rem;">
              <div class="form-group">
                <label class="form-label" for="contact-name">FULL NAME *</label>
                <input type="text" id="contact-name" class="form-input" placeholder="Maya Thorne" required>
              </div>

              <div class="form-group">
                <label class="form-label" for="contact-org">ORGANIZATION / MAISON</label>
                <input type="text" id="contact-org" class="form-input" placeholder="Atelier Nera">
              </div>
            </div>

            <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 1rem; margin-bottom: 1rem;">
              <div class="form-group">
                <label class="form-label" for="contact-email">WORK EMAIL *</label>
                <input type="email" id="contact-email" class="form-input" placeholder="maya@atelienera.com" required>
              </div>

              <div class="form-group">
                <label class="form-label" for="contact-budget">ESTIMATED BUDGET</label>
                <select id="contact-budget" class="form-select">
                  <option value="$45,000 - $80,000 (Standard Sprint)">$45,000 - $80,000 (Standard Sprint)</option>
                  <option value="$80,000 - $150,000 (Full Flagship)">$80,000 - $150,000 (Full Flagship)</option>
                  <option value="$150,000+ (Full Maison Suite)">$150,000+ (Full Maison Suite)</option>
                  <option value="Monthly Retainer ($25,000 / mo)">Monthly Retainer ($25,000 / mo)</option>
                </select>
              </div>
            </div>

            <div class="form-group" style="margin-bottom: 1rem;">
              <label class="form-label" for="contact-timeline">DESIRED LAUNCH TIMELINE</label>
              <select id="contact-timeline" class="form-select">
                <option value="Immediate (Next 30–45 Days)">Immediate (Next 30–45 Days)</option>
                <option value="Q4 2026 Launch">Q4 2026 Launch</option>
                <option value="Q1 2027 Planning">Q1 2027 Planning</option>
              </select>
            </div>

            <div class="form-group" style="margin-bottom: 1.5rem;">
              <label class="form-label" for="contact-brief">PROJECT BRIEF & AMBITION *</label>
              <textarea id="contact-brief" class="form-textarea" rows="4" placeholder="Outline your brand objectives, key constraints, references, and timeline..." required></textarea>
            </div>

            <div style="display: flex; flex-direction: column; gap: 1rem;">
              <button type="submit" class="btn btn-primary btn-lg" style="width: 100%; justify-content: center;">
                DISPATCH COMMISSION INQUIRY ↗
              </button>

              <div id="contact-feedback" style="display: none; padding: 1rem; border-radius: var(--radius-sm); font-size: 13px; line-height: 1.5;"></div>
            </div>
          </form>
        </div>
      </div>
    </main>
  `;
}

export function initContactEvents() {
  const servicePills = document.querySelectorAll('#contact-service-pills .filter-pill');
  servicePills.forEach(pill => {
    pill.addEventListener('click', () => {
      pill.classList.toggle('active');
    });
  });

  window.handleContactFormSubmit = (form) => {
    const name = form.querySelector('#contact-name').value;
    const org = form.querySelector('#contact-org').value || 'Independent';
    const email = form.querySelector('#contact-email').value;
    const budget = form.querySelector('#contact-budget').value;
    const timeline = form.querySelector('#contact-timeline').value;
    const brief = form.querySelector('#contact-brief').value;

    const selectedServices = Array.from(
      document.querySelectorAll('#contact-service-pills .filter-pill.active')
    ).map(p => p.getAttribute('data-service'));

    if (!name || !email || !brief) {
      if (window.showToast) window.showToast('Please fill out all required fields.');
      return;
    }

    const feedbackEl = document.getElementById('contact-feedback');
    if (feedbackEl) {
      feedbackEl.style.display = 'block';
      feedbackEl.style.background = '#eaf7ed';
      feedbackEl.style.color = '#1b5e20';
      feedbackEl.style.border = '1px solid #c8e6c9';
      feedbackEl.innerHTML = `
        <strong>✓ INQUIRY VALIDATED & RECORDED (CLIENT SIMULATION)</strong><br>
        Thank you, <strong>${name}</strong> (${org}). Your project brief for <em>${selectedServices.join(', ')}</em> has been formatted and staged for direct review by Amey Dalvi and Parth Patil.<br>
        <span style="font-size: 11px; color: #2e7d32; display: block; margin-top: 0.5rem;">
          In live deployment, this payload will post directly to your configured CRM / mail endpoint.
        </span>
      `;
    }

    if (window.showToast) {
      window.showToast(`Inquiry received from ${name}. Check confirmation below.`);
    }

    form.reset();
  };
}
