/**
 * WESTON DIGITAL — BRANDED 404 PAGE
 */

export function renderNotFoundPage() {
  return `
    <main class="site-container" style="padding-top: 5rem; padding-bottom: 8rem; text-align: center;">
      <span class="label-md" style="color: var(--secondary);">ERROR 404 // UNRESOLVED CO-ORDINATES</span>
      <h1 class="display-xl" style="font-size: clamp(64px, 12vw, 140px); margin: 1rem 0; line-height: 0.9;">
        404
      </h1>
      <p class="headline-sm" style="margin-bottom: 1rem;">
        THE REQUESTED ARTIFACT DOES NOT EXIST WITHIN THE ATELIER ARCHIVE.
      </p>
      <p class="body-md" style="max-width: 500px; margin: 0 auto 2.5rem; color: var(--text-muted);">
        The coordinate you entered has either moved, been re-cataloged in a newer volume, or remains restricted under private client embargo.
      </p>

      <div style="display: flex; justify-content: center; gap: 1rem; flex-wrap: wrap;">
        <a href="#/" class="btn btn-primary">
          RETURN TO HOMEPAGE INDEX
        </a>
        <a href="#/works" class="btn btn-secondary">
          EXPLORE WORKS ARCHIVE ↗
        </a>
      </div>
    </main>
  `;
}
