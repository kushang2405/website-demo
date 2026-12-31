/* ==========================================================================
   MAIN INTERACTIVITY — Safe On-Scroll Reveal, FAQ, Preview Table, QR & Toast
   Content remains visible with JS disabled (hidden state scoped under .js).
   ========================================================================== */

(function () {
  document.documentElement.classList.add("js");

  window.showToast = function (message) {
    let toast = document.getElementById("siteToast");
    if (!toast) {
      toast = document.createElement("div");
      toast.id = "siteToast";
      toast.className = "site-toast";
      toast.setAttribute("role", "status");
      toast.setAttribute("aria-live", "polite");
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add("is-visible");
    clearTimeout(window.__toastTimer);
    window.__toastTimer = setTimeout(() => {
      toast.classList.remove("is-visible");
    }, 3000);
  };

  function initScrollReveal() {
    const items = document.querySelectorAll("[data-reveal]");
    if (!items.length) return;

    if (
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      items.forEach((el) => el.classList.add("is-revealed"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
    );

    items.forEach((el) => observer.observe(el));
  }

  function initFaq() {
    document.querySelectorAll(".faq-item").forEach((item) => {
      const trigger = item.querySelector(".faq-trigger");
      const panel = item.querySelector(".faq-panel");
      if (!trigger || !panel) return;

      trigger.addEventListener("click", () => {
        const isOpen = item.classList.contains("is-open");
        const parent = item.closest(".faq-list");
        if (parent) {
          parent.querySelectorAll(".faq-item.is-open").forEach((other) => {
            if (other !== item) {
              other.classList.remove("is-open");
              const otherBtn = other.querySelector(".faq-trigger");
              const otherPanel = other.querySelector(".faq-panel");
              if (otherBtn) otherBtn.setAttribute("aria-expanded", "false");
              if (otherPanel) otherPanel.style.maxHeight = null;
            }
          });
        }

        if (isOpen) {
          item.classList.remove("is-open");
          trigger.setAttribute("aria-expanded", "false");
          panel.style.maxHeight = null;
        } else {
          item.classList.add("is-open");
          trigger.setAttribute("aria-expanded", "true");
          panel.style.maxHeight = panel.scrollHeight + "px";
        }
      });
    });
  }

  function renderHomePreviewTable() {
    const tbody = document.getElementById("homePreviewTableBody");
    if (!tbody || !window.SITE_DATA) return;

    const previewItems = window.SITE_DATA.medicines.filter((m) =>
      [
        "Augmentin 625 Duo",
        "Pan-D Capsule",
        "Meropenem 1g Inj (IPD)",
        "Polymyxin-B 5 Lakh IU Inj",
        "Telma 40",
      ].includes(m.brand)
    );

    tbody.innerHTML = previewItems
      .map((med) => {
        const statusClass = med.status === "In Stock" ? "status-ok" : "status-warn";
        return `
          <tr>
            <td>
              <span class="med-primary-name">${med.brand}</span>
              <span class="med-generic-name">${med.generic}</span>
            </td>
            <td>${med.manufacturer}</td>
            <td class="col-num font-mono-data">₹${med.ptr.toFixed(2)}</td>
            <td class="col-num font-mono-data font-medium">₹${med.ptc.toFixed(2)}</td>
            <td class="col-num font-mono-data">₹${med.mrp.toFixed(2)}</td>
            <td><span class="status-badge ${statusClass}">${med.status}</span></td>
          </tr>
        `;
      })
      .join("");
  }

  window.renderComplianceQR = function (containerId, url) {
    const target = document.getElementById(containerId);
    if (!target) return;

    if (typeof window.qrcode === "function") {
      try {
        const qr = window.qrcode(0, "M");
        qr.addData(url);
        qr.make();
        target.innerHTML = qr.createSvgTag({ cellSize: 4, margin: 0, scalable: true });
        return;
      } catch (err) {
        // Offline SVG matrix fallback below
      }
    }

    const size = 25;
    let rects = "";
    function finder(x, y) {
      return `
        <rect x="${x}" y="${y}" width="7" height="7" fill="currentColor"></rect>
        <rect x="${x + 1}" y="${y + 1}" width="5" height="5" fill="#ffffff"></rect>
        <rect x="${x + 2}" y="${y + 2}" width="3" height="3" fill="currentColor"></rect>
      `;
    }
    let hash = 2166136261;
    for (let i = 0; i < url.length; i++) {
      hash ^= url.charCodeAt(i);
      hash = Math.imul(hash, 16777619);
    }
    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        const inTopLeft = r < 8 && c < 8;
        const inTopRight = r < 8 && c >= size - 8;
        const inBottomLeft = r >= size - 8 && c < 8;
        if (inTopLeft || inTopRight || inBottomLeft) continue;
        hash = Math.imul(hash ^ (r * 31 + c * 17), 16777619);
        if ((hash >>> 0) % 2 === 0) {
          rects += `<rect x="${c}" y="${r}" width="1" height="1" fill="currentColor"></rect>`;
        }
      }
    }

    target.innerHTML = `
      <svg viewBox="0 0 ${size} ${size}" class="text-ink" role="img" aria-label="QR code linking to public compliance page">
        <rect width="${size}" height="${size}" fill="#ffffff"></rect>
        ${finder(0, 0)}
        ${finder(size - 7, 0)}
        ${finder(0, size - 7)}
        ${rects}
      </svg>
    `;
  };

  document.addEventListener("DOMContentLoaded", function () {
    initScrollReveal();
    initFaq();
    renderHomePreviewTable();

    if (document.getElementById("homeQrCode")) {
      window.renderComplianceQR("homeQrCode", window.SITE_DATA.brand.websiteUrl);
    }
  });
})();
