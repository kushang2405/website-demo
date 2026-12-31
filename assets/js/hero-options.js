/* ==========================================================================
   INTERACTIVE HERO GALLERY CONTROLLER (hero-options.js)
   Powers sticky jump bar, Option 5 live Spotlight search, Option 6 QR,
   and Option 8 live Retail vs Hospital segmented toggle.
   ========================================================================== */

(function () {
  document.addEventListener("DOMContentLoaded", function () {
    // 1. Sticky Picker Jump Buttons
    const jumpBtns = document.querySelectorAll("[data-jump]");
    jumpBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const targetId = btn.getAttribute("data-jump");
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        }
        jumpBtns.forEach((b) => b.classList.remove("is-active"));
        btn.classList.add("is-active");
      });
    });

    // 2. Option 5 Live Spotlight Medicine Search
    const searchInput = document.getElementById("heroSpotlightInput");
    const resultsWrap = document.getElementById("heroSpotlightResults");
    function renderSpotlight(query) {
      if (!resultsWrap || !window.SITE_DATA) return;
      const q = (query || "").trim().toLowerCase();
      const matches = window.SITE_DATA.medicines
        .filter(
          (m) =>
            !q ||
            m.brand.toLowerCase().includes(q) ||
            m.generic.toLowerCase().includes(q) ||
            m.manufacturer.toLowerCase().includes(q)
        )
        .slice(0, 4);

      if (!matches.length) {
        resultsWrap.innerHTML = `<div class="h5-res-card"><span class="text-sm text-muted">No matching formulation found.</span></div>`;
        return;
      }

      resultsWrap.innerHTML = matches
        .map(
          (m) => `
          <div class="h5-res-card">
            <div>
              <div class="text-sm font-semibold text-ink">${m.brand}</div>
              <div class="text-xs text-muted">${m.generic}</div>
            </div>
            <div class="text-right font-mono-data">
              <div class="text-sm font-semibold text-ink">₹${m.ptc.toFixed(2)}</div>
              <div class="text-xs text-muted">PTR ₹${m.ptr.toFixed(2)}</div>
            </div>
          </div>`
        )
        .join("");
    }
    if (searchInput) {
      searchInput.addEventListener("input", () => renderSpotlight(searchInput.value));
      renderSpotlight("");
    }

    // 3. Option 6 Mini QR Code
    if (document.getElementById("heroOpt6Qr") && window.renderComplianceQR) {
      window.renderComplianceQR("heroOpt6Qr", window.SITE_DATA.brand.websiteUrl);
    }

    // 4. Option 8 Live Retail vs Hospital Segmented Toggle
    const segBtns = document.querySelectorAll("[data-h8-mode]");
    const h8Grid = document.getElementById("hero8PreviewGrid");
    const h8Data = {
      hospital: [
        { k: "PTR & PTC pricing", v: "Full disclosure", d: "Shows manufacturer, purchase price (PTR), selling price (PTC), and MRP for IPD & attached clinic pharmacies." },
        { k: "Critical care ledger", v: "Batch ready", d: "Transparent tables for high-MRP injections like Meropenem, Piperacillin, and Polymyxin-B." },
        { k: "Inspection QR standee", v: "Zero login", d: "Instant A5 printable billing counter QR linking straight to active licences and pharmacist photo." },
      ],
      retail: [
        { k: "Licence verification", v: "Form 20 & 21", d: "Displays firm name, licence holder identity, exact premises address, and validity dates clearly." },
        { k: "Pharmacist record", v: "UPPC verified", d: "Shows appointed registered pharmacist portrait, degree, registration number, and duty shift." },
        { k: "Weekly stock list", v: "7-day cycle", d: "Simple Excel/CSV upload updates public medicine availability in under two minutes." },
      ],
    };

    function renderH8(mode) {
      if (!h8Grid) return;
      h8Grid.innerHTML = h8Data[mode]
        .map(
          (item) => `
          <div class="glass-panel h8-card">
            <div class="text-xs font-medium text-accent mb-1">${item.k}</div>
            <div class="text-xl font-semibold text-ink mb-2">${item.v}</div>
            <p class="text-sm text-ink-2 m-0 leading-relaxed">${item.d}</p>
          </div>`
        )
        .join("");
    }
    segBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const mode = btn.getAttribute("data-h8-mode");
        segBtns.forEach((b) => b.classList.remove("is-active"));
        btn.classList.add("is-active");
        renderH8(mode);
      });
    });
    renderH8("hospital");
  });
})();
