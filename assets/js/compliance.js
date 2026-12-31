/* ==========================================================================
   COMPLIANCE & QR STANDEE CONTROLLER (compliance.html)
   ========================================================================== */

(function () {
  document.addEventListener("DOMContentLoaded", function () {
    const licencesContainer = document.getElementById("licencesGrid");
    if (!licencesContainer || !window.SITE_DATA) return;

    // Render Drug Licences dynamically
    licencesContainer.innerHTML = window.SITE_DATA.licences
      .map(
        (lic) => `
        <article class="licence-card" data-reveal>
          <div class="licence-card-head">
            <span class="licence-form-type">${lic.form}</span>
            <span class="status-badge status-ok">${lic.status}</span>
          </div>
          <div class="licence-number">${lic.number}</div>
          <div class="licence-meta-grid">
            <div>
              <div class="licence-meta-label">Valid From</div>
              <div class="licence-meta-val">${lic.validFrom}</div>
            </div>
            <div>
              <div class="licence-meta-label">Valid Upto</div>
              <div class="licence-meta-val">${lic.validUpto}</div>
            </div>
          </div>
          <div>
            <div class="licence-meta-label">Issuing Authority</div>
            <div class="licence-meta-val">${lic.authority}</div>
          </div>
        </article>
      `
      )
      .join("");

    // Render QR Standee
    if (window.renderComplianceQR) {
      window.renderComplianceQR("standeeQrCode", window.SITE_DATA.brand.websiteUrl);
    }

    // Print Standee
    const printBtn = document.getElementById("printStandeeBtn");
    if (printBtn) {
      printBtn.addEventListener("click", () => {
        window.print();
      });
    }

    // Copy Compliance URL
    const copyBtn = document.getElementById("copyComplianceUrlBtn");
    if (copyBtn) {
      copyBtn.addEventListener("click", () => {
        const url = window.SITE_DATA.brand.websiteUrl;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard
            .writeText(url)
            .then(() => window.showToast("Compliance URL copied to clipboard."))
            .catch(() => window.showToast("URL ready: " + url));
        } else {
          window.showToast("URL ready: " + url);
        }
      });
    }

    // Trigger reveal observer on dynamically injected licence cards
    const newReveals = licencesContainer.querySelectorAll("[data-reveal]");
    if ("IntersectionObserver" in window) {
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) {
              e.target.classList.add("is-revealed");
              obs.unobserve(e.target);
            }
          });
        },
        { threshold: 0.1 }
      );
      newReveals.forEach((el) => obs.observe(el));
    } else {
      newReveals.forEach((el) => el.classList.add("is-revealed"));
    }
  });
})();
