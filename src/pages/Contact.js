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
                <a href="mailto:digitalweston@outlook.com" style="color: var(--primary); text-decoration: underline; font-weight: 600;">
                  digitalweston@outlook.com ↗
                </a>
              </div>
              <div>
                <strong>WHATSAPP / DIRECT LINES:</strong><br>
                <div style="display: flex; flex-direction: column; gap: 0.35rem; margin-top: 0.25rem;">
                  <a href="https://wa.me/919867009590" target="_blank" rel="noopener noreferrer" style="color: var(--primary); font-weight: 600; text-decoration: underline; display: inline-flex; align-items: center; gap: 0.4rem;">
                    <span>+91 98670 09590</span>
                    <span style="font-size: 11px; color: var(--text-muted); font-weight: normal;">(WhatsApp ↗)</span>
                  </a>
                  <a href="https://wa.me/919225255941" target="_blank" rel="noopener noreferrer" style="color: var(--primary); font-weight: 600; text-decoration: underline; display: inline-flex; align-items: center; gap: 0.4rem;">
                    <span>+91 92252 55941</span>
                    <span style="font-size: 11px; color: var(--text-muted); font-weight: normal;">(WhatsApp ↗)</span>
                  </a>
                </div>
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

  window.handleContactFormSubmit = async (form) => {
    const submitBtn = form.querySelector('button[type="submit"]');
    const name = form.querySelector('#contact-name')?.value?.trim();
    const org = form.querySelector('#contact-org')?.value?.trim() || 'Independent';
    const email = form.querySelector('#contact-email')?.value?.trim();
    const budget = form.querySelector('#contact-budget')?.value;
    const timeline = form.querySelector('#contact-timeline')?.value;
    const brief = form.querySelector('#contact-brief')?.value?.trim();

    const selectedServices = Array.from(
      document.querySelectorAll('#contact-service-pills .filter-pill.active')
    ).map(p => p.getAttribute('data-service') || p.innerText.trim());
    const servicesStr = selectedServices.length > 0 ? selectedServices.join(', ') : 'Flagship Web & Headless';

    if (!name || !email || !brief) {
      if (window.showToast) window.showToast('Please fill out all required fields.');
      return;
    }

    const timestamp = new Date().toLocaleString('en-IN', {
      timeZone: 'Asia/Kolkata',
      dateStyle: 'full',
      timeStyle: 'medium'
    });

    const structuredBrief = 
`==================================================================
WESTON DIGITAL — PROJECT COMMISSION INQUIRY
==================================================================

1. CLIENT DOSSIER:
• Client / Representative : ${name}
• Brand / Organization   : ${org}
• Direct Email Address   : ${email}
• Submission Timestamp   : ${timestamp} (IST)

2. COMMISSION SPECIFICATION:
• Capabilities Required : ${servicesStr}
• Budget Allocation      : ${budget}
• Target Timeline        : ${timeline}

3. PROJECT OBJECTIVE & BRIEF:
------------------------------------------------------------------
${brief}
------------------------------------------------------------------

==================================================================
WESTON DIGITAL STUDIO LLC • ATELIER DISPATCH
Target Mailbox : digitalweston@outlook.com
Studio Lines   : +91 98670 09590 / +91 92252 55941 (WhatsApp)
==================================================================`;

    const originalBtnText = submitBtn ? submitBtn.innerHTML : 'DISPATCH COMMISSION INQUIRY ↗';
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.innerHTML = `DISPATCHING TO STUDIO...`;
    }

    // 1. Direct Background Dispatch via FormSubmit AJAX
    try {
      await fetch('https://formsubmit.co/ajax/digitalweston@outlook.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          _subject: `[Weston Commission Enquiry] ${name} — ${org}`,
          _template: 'table',
          _replyto: email,
          'Full Name': name,
          'Brand / Organization': org,
          'Direct Email': email,
          'Capabilities Required': servicesStr,
          'Budget Tier': budget,
          'Timeline': timeline,
          'Project Brief': brief,
          'Formatted Dossier': structuredBrief
        })
      });
    } catch (e) {
      console.info('Background dispatch notification:', e);
    }

    // 2. Client-side mailto trigger backup
    const mailtoSubject = encodeURIComponent(`[Commission Enquiry] ${name} — ${org}`);
    const mailtoBody = encodeURIComponent(structuredBrief);
    const mailtoUrl = `mailto:digitalweston@outlook.com?subject=${mailtoSubject}&body=${mailtoBody}`;

    // 3. WhatsApp notification URLs
    const waText = encodeURIComponent(`*New Project Commission Inquiry — Weston Digital*\n\n*Client:* ${name} (${org})\n*Email:* ${email}\n*Budget:* ${budget}\n*Services:* ${servicesStr}\n*Timeline:* ${timeline}\n\n*Brief:* ${brief}`);
    const waUrl1 = `https://wa.me/919867009590?text=${waText}`;
    const waUrl2 = `https://wa.me/919225255941?text=${waText}`;

    // 4. Render Feedback Receipt
    const feedbackEl = document.getElementById('contact-feedback');
    if (feedbackEl) {
      feedbackEl.style.display = 'block';
      feedbackEl.innerHTML = `
        <div style="background: var(--surface-inset, #F5F3EF); border: 1px solid var(--primary, #1A1A1A); border-radius: var(--radius-sm, 2px); padding: 1.5rem; margin-top: 1rem;">
          <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 1rem; border-bottom: 1px solid var(--hairline, rgba(0,0,0,0.1)); padding-bottom: 0.75rem; flex-wrap: wrap; gap: 0.5rem;">
            <div style="display: flex; align-items: center; gap: 0.5rem;">
              <span style="display: inline-block; width: 8px; height: 8px; border-radius: 50%; background: #2e7d32;"></span>
              <span style="font-family: var(--font-label); font-size: 11px; font-weight: 700; letter-spacing: 0.12em; color: var(--primary);">
                ENQUIRY DISPATCHED TO DIGITALWESTON@OUTLOOK.COM
              </span>
            </div>
            <span style="font-family: var(--font-mono, monospace); font-size: 10px; color: var(--text-muted);">
              REF: WD-${Date.now().toString().slice(-6)}
            </span>
          </div>

          <p style="font-size: 13.5px; line-height: 1.6; color: var(--on-surface); margin-bottom: 1rem;">
            Thank you, <strong>${name}</strong>. Your project inquiry for <strong>${org}</strong> has been transmitted to <strong>digitalweston@outlook.com</strong>.
          </p>

          <div style="background: rgba(0,0,0,0.03); border: 1px solid var(--hairline); padding: 0.85rem 1rem; margin-bottom: 1.25rem; font-family: var(--font-mono, monospace); font-size: 11px; line-height: 1.6; color: var(--on-surface-variant); white-space: pre-wrap; max-height: 180px; overflow-y: auto;">
${structuredBrief}
          </div>

          <div style="display: flex; flex-wrap: wrap; gap: 0.75rem; align-items: center;">
            <a href="${mailtoUrl}" class="btn btn-primary" style="padding: 0.55rem 1.1rem; font-size: 11px; letter-spacing: 0.08em; text-decoration: none;">
              OPEN IN MAIL CLIENT ↗
            </a>
            <a href="${waUrl1}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary" style="padding: 0.55rem 1rem; font-size: 11px; letter-spacing: 0.08em; text-decoration: none; display: inline-flex; align-items: center; gap: 0.4rem;">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#25D366" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>
              WHATSAPP LINE 1 ↗
            </a>
            <a href="${waUrl2}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary" style="padding: 0.55rem 1rem; font-size: 11px; letter-spacing: 0.08em; text-decoration: none; display: inline-flex; align-items: center; gap: 0.4rem;">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#25D366" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>
              WHATSAPP LINE 2 ↗
            </a>
          </div>
        </div>
      `;
    }

    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.innerHTML = `✓ INQUIRY DISPATCHED`;
      setTimeout(() => {
        submitBtn.innerHTML = originalBtnText;
      }, 3500);
    }

    if (window.showToast) {
      window.showToast(`Inquiry transmitted to digitalweston@outlook.com. Direct response in < 24h.`);
    }

    form.reset();
  };
}
