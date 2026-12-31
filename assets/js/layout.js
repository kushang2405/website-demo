/* ==========================================================================
   SHARED LAYOUT LOADER (Header + Mobile Offcanvas + Footer)
   Injects header and footer dynamically into every page so zero markup is
   duplicated across HTML files. Works cleanly on both http:// and file://.
   No theme-switcher logic.
   ========================================================================== */

(function () {
  const NAV_ITEMS = [
    { href: "index.html", label: "Overview", index: "01" },
    { href: "stock.html", label: "Stock & PTR/PTC", index: "02" },
    { href: "compliance.html", label: "Compliance", index: "03" },
    { href: "doctors.html", label: "Doctors", index: "04" },
    { href: "contact.html", label: "Contact", index: "05" },
  ];

  function getActiveFile() {
    const raw = window.location.pathname.split("/").pop();
    if (!raw || raw === "") return "index.html";
    return raw.toLowerCase();
  }

  function renderHeader() {
    const host = document.getElementById("site-header");
    if (!host) return;

    const data = window.SITE_DATA.brand;
    const licence = window.SITE_DATA.licences[0];
    const activeFile = getActiveFile();

    const desktopLinks = NAV_ITEMS.map((item) => {
      const active = activeFile === item.href ? " is-active" : "";
      return `<a class="nav-link${active}" href="${item.href}">${item.label}</a>`;
    }).join("");

    const offcanvasLinks = NAV_ITEMS.map((item) => {
      const active = activeFile === item.href ? " is-active" : "";
      return `
        <a class="offcanvas-link${active}" href="${item.href}">
          <span>${item.label}</span>
          <span class="offcanvas-link-index">${item.index}</span>
        </a>`;
    }).join("");

    host.innerHTML = `
      <header class="site-header-wrap" id="stickyHeader">
        <div class="site-container main-nav-bar">
          <a class="brand-mark" href="index.html" aria-label="${data.name} home">
            <span class="brand-emblem" aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round">
                <path d="M12 5v14M5 12h14"></path>
              </svg>
            </span>
            <span class="brand-name">${data.shortName}</span>
          </a>

          <nav class="desktop-nav" aria-label="Primary navigation">
            ${desktopLinks}
          </nav>

          <div class="header-actions">
            <a class="btn btn-primary btn-sm header-cta-desktop" href="doctors.html#book-appointment">
              Book OPD
            </a>
            <button
              class="mobile-menu-btn"
              id="mobileMenuOpen"
              type="button"
              aria-label="Open navigation menu"
              aria-controls="mobileOffcanvas"
              aria-expanded="false"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
                <line x1="4" y1="7" x2="20" y2="7"></line>
                <line x1="4" y1="12" x2="20" y2="12"></line>
                <line x1="4" y1="17" x2="20" y2="17"></line>
              </svg>
            </button>
          </div>
        </div>

        <div class="scroll-progress-track" aria-hidden="true">
          <div class="scroll-progress-bar" id="scrollProgressBar"></div>
        </div>
      </header>

      <div class="offcanvas-backdrop" id="offcanvasBackdrop" aria-hidden="true"></div>

      <aside
        class="offcanvas-drawer"
        id="mobileOffcanvas"
        aria-label="Mobile navigation"
        aria-hidden="true"
      >
        <div class="offcanvas-head">
          <span class="brand-name">${data.shortName}</span>
          <button
            class="offcanvas-close-btn"
            id="mobileMenuClose"
            type="button"
            aria-label="Close navigation menu"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>

        <div class="offcanvas-body">
          <nav class="offcanvas-nav" aria-label="Mobile menu links">
            ${offcanvasLinks}
          </nav>

          <div class="offcanvas-compliance-card">
            <div class="offcanvas-meta-title">Active drug licence</div>
            <div class="offcanvas-meta-val">${licence.number}</div>
            <div class="offcanvas-meta-title offcanvas-meta-gap">Registered pharmacist</div>
            <div class="offcanvas-meta-val">${window.SITE_DATA.pharmacist.name}</div>
            <div class="offcanvas-meta-title">${window.SITE_DATA.pharmacist.registrationNo}</div>
          </div>
        </div>

        <div class="offcanvas-foot">
          <a class="btn btn-outline btn-sm" href="tel:${data.phone.replace(/\s+/g, "")}">Call desk</a>
          <a class="btn btn-primary btn-sm" href="doctors.html#book-appointment">Book OPD</a>
        </div>
      </aside>
    `;
  }

  function renderFooter() {
    const host = document.getElementById("site-footer");
    if (!host) return;

    const data = window.SITE_DATA.brand;
    const licences = window.SITE_DATA.licences;

    host.innerHTML = `
      <footer class="site-footer">
        <div class="site-container">
          <div class="footer-grid">
            <div>
              <h3 class="footer-brand-name">${data.name}</h3>
              <p class="footer-desc">
                Public login-free disclosure portal for Uttar Pradesh clinics and pharmacies under Circular ${data.circularRef}.
              </p>
              <a class="btn btn-inverse btn-sm" href="compliance.html#qr-standee">
                Printable QR standee
              </a>
            </div>

            <div>
              <h4 class="footer-col-title">Pages</h4>
              <ul class="footer-list">
                ${NAV_ITEMS.map(
                  (item) => `<li><a class="footer-link" href="${item.href}">${item.label}</a></li>`
                ).join("")}
              </ul>
            </div>

            <div>
              <h4 class="footer-col-title">Clinic and pharmacy</h4>
              <ul class="footer-list">
                <li class="footer-link">${data.phone}</li>
                <li class="footer-link">${data.email}</li>
                <li class="footer-desc">${data.address}</li>
              </ul>
            </div>

            <div>
              <h4 class="footer-col-title">Licence record</h4>
              <div class="footer-licence-row">
                <span class="footer-licence-label">Form 20 retail</span>
                <span class="footer-licence-val">${licences[0].number}</span>
              </div>
              <div class="footer-licence-row">
                <span class="footer-licence-label">Form 21 schedule C/C1</span>
                <span class="footer-licence-val">${licences[1].number}</span>
              </div>
              <div class="footer-licence-row">
                <span class="footer-licence-label">UPPC pharmacist reg.</span>
                <span class="footer-licence-val">${window.SITE_DATA.pharmacist.registrationNo}</span>
              </div>
            </div>
          </div>

          <div class="footer-bottom">
            <p class="footer-copy">
              © 2026 ${data.name}. Client demo template with sample illustrative records.
            </p>
            <p class="footer-copy font-mono-data">
              DL: ${licences[0].number}
            </p>
          </div>
        </div>
      </footer>
    `;
  }

  function bindOffcanvas() {
    const openBtn = document.getElementById("mobileMenuOpen");
    const closeBtn = document.getElementById("mobileMenuClose");
    const drawer = document.getElementById("mobileOffcanvas");
    const backdrop = document.getElementById("offcanvasBackdrop");
    if (!openBtn || !drawer || !backdrop) return;

    function openDrawer() {
      drawer.classList.add("is-open");
      backdrop.classList.add("is-open");
      document.body.classList.add("nav-open");
      openBtn.setAttribute("aria-expanded", "true");
      drawer.setAttribute("aria-hidden", "false");
      backdrop.setAttribute("aria-hidden", "false");
    }

    function closeDrawer() {
      drawer.classList.remove("is-open");
      backdrop.classList.remove("is-open");
      document.body.classList.remove("nav-open");
      openBtn.setAttribute("aria-expanded", "false");
      drawer.setAttribute("aria-hidden", "true");
      backdrop.setAttribute("aria-hidden", "true");
    }

    openBtn.addEventListener("click", openDrawer);
    if (closeBtn) closeBtn.addEventListener("click", closeDrawer);
    backdrop.addEventListener("click", closeDrawer);

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && drawer.classList.contains("is-open")) {
        closeDrawer();
      }
    });

    drawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeDrawer);
    });
  }

  function bindScrollChrome() {
    const header = document.getElementById("stickyHeader");
    const progress = document.getElementById("scrollProgressBar");
    if (!header) return;

    function updateScroll() {
      const scrollY = window.scrollY || window.pageYOffset;
      header.classList.toggle("is-scrolled", scrollY > 12);

      if (progress) {
        const docHeight =
          document.documentElement.scrollHeight - window.innerHeight;
        const ratio = docHeight > 0 ? Math.min(scrollY / docHeight, 1) : 0;
        progress.style.transform = `scaleX(${ratio})`;
      }
    }

    window.addEventListener("scroll", updateScroll, { passive: true });
    updateScroll();
  }

  document.addEventListener("DOMContentLoaded", function () {
    renderHeader();
    renderFooter();
    bindOffcanvas();
    bindScrollChrome();
  });
})();
