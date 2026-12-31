/* ==========================================================================
   STOCK & PTR/PTC PRICING CONTROLLER (stock.html)
   Live search, category/status filters, hospital PTR/PTC view toggle, CSV export.
   ========================================================================== */

(function () {
  document.addEventListener("DOMContentLoaded", function () {
    const tableBody = document.getElementById("stockTableBody");
    if (!tableBody || !window.SITE_DATA) return;

    const searchInput = document.getElementById("stockSearch");
    const categorySelect = document.getElementById("stockCategory");
    const statusSelect = document.getElementById("stockStatus");
    const resultsCount = document.getElementById("stockResultsCount");
    const emptyState = document.getElementById("stockEmptyState");
    const exportBtn = document.getElementById("exportCsvBtn");
    const resetBtn = document.getElementById("resetFiltersBtn");
    const modeTabs = document.querySelectorAll("[data-view-mode]");

    let currentMode = "hospital";
    let filteredList = [...window.SITE_DATA.medicines];

    // Populate unique categories dynamically
    const categories = Array.from(
      new Set(window.SITE_DATA.medicines.map((m) => m.category))
    ).sort();
    categories.forEach((cat) => {
      const opt = document.createElement("option");
      opt.value = cat;
      opt.textContent = cat;
      categorySelect.appendChild(opt);
    });

    // Populate stats strip
    const totalEl = document.getElementById("statTotalSkus");
    const inStockEl = document.getElementById("statInStock");
    const lowStockEl = document.getElementById("statLowStock");
    const allMeds = window.SITE_DATA.medicines;
    if (totalEl) totalEl.textContent = allMeds.length;
    if (inStockEl)
      inStockEl.textContent = allMeds.filter((m) => m.status === "In Stock").length;
    if (lowStockEl)
      lowStockEl.textContent = allMeds.filter((m) => m.status === "Low Stock").length;

    function updateHospitalColumns() {
      const isHospital = currentMode === "hospital";
      document.querySelectorAll(".hospital-col").forEach((el) => {
        el.classList.toggle("is-hidden", !isHospital);
      });
    }

    function renderRows() {
      const query = (searchInput.value || "").trim().toLowerCase();
      const cat = categorySelect.value;
      const st = statusSelect.value;

      filteredList = window.SITE_DATA.medicines.filter((med) => {
        const matchesQuery =
          !query ||
          med.brand.toLowerCase().includes(query) ||
          med.generic.toLowerCase().includes(query) ||
          med.manufacturer.toLowerCase().includes(query);
        const matchesCat = cat === "all" || med.category === cat;
        const matchesStatus = st === "all" || med.status === st;
        return matchesQuery && matchesCat && matchesStatus;
      });

      resultsCount.textContent = `Showing ${filteredList.length} of ${allMeds.length} listed medicines`;

      if (filteredList.length === 0) {
        tableBody.innerHTML = "";
        emptyState.classList.remove("hidden");
        return;
      }

      emptyState.classList.add("hidden");
      const hiddenClass = currentMode === "hospital" ? "" : " is-hidden";

      tableBody.innerHTML = filteredList
        .map((med) => {
          const statusClass =
            med.status === "In Stock" ? "status-ok" : "status-warn";
          const marginDiff = (((med.mrp - med.ptr) / med.ptr) * 100).toFixed(0);
          return `
            <tr>
              <td>
                <span class="med-primary-name">${med.brand}</span>
                <span class="med-generic-name">${med.generic}</span>
              </td>
              <td>${med.category}</td>
              <td>${med.pack}</td>
              <td class="hospital-col${hiddenClass}">${med.manufacturer}</td>
              <td class="col-num font-mono-data hospital-col${hiddenClass}">₹${med.ptr.toFixed(2)}</td>
              <td class="col-num font-mono-data font-semibold">₹${med.ptc.toFixed(2)}</td>
              <td class="col-num font-mono-data text-ink-muted">₹${med.mrp.toFixed(2)}</td>
              <td class="col-num font-mono-data hospital-col${hiddenClass}">${marginDiff}%</td>
              <td class="col-num font-mono-data">${med.qty}</td>
              <td>
                <span class="status-badge ${statusClass}">${med.status}</span>
              </td>
            </tr>
          `;
        })
        .join("");

      updateHospitalColumns();
    }

    // Event Listeners
    searchInput.addEventListener("input", renderRows);
    categorySelect.addEventListener("change", renderRows);
    statusSelect.addEventListener("change", renderRows);

    resetBtn.addEventListener("click", () => {
      searchInput.value = "";
      categorySelect.value = "all";
      statusSelect.value = "all";
      if (window.syncCustomSelects) window.syncCustomSelects();
      renderRows();
    });

    modeTabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        currentMode = tab.getAttribute("data-view-mode");
        modeTabs.forEach((t) => t.classList.remove("is-active"));
        tab.classList.add("is-active");
        renderRows();
      });
    });

    exportBtn.addEventListener("click", () => {
      const headers = [
        "Brand Name",
        "Generic Name",
        "Category",
        "Pack",
        "Manufacturer",
        "PTR (INR)",
        "PTC (INR)",
        "MRP (INR)",
        "Qty",
        "Status",
      ];
      const rows = filteredList.map((m) =>
        [
          `"${m.brand}"`,
          `"${m.generic}"`,
          `"${m.category}"`,
          `"${m.pack}"`,
          `"${m.manufacturer}"`,
          m.ptr.toFixed(2),
          m.ptc.toFixed(2),
          m.mrp.toFixed(2),
          m.qty,
          `"${m.status}"`,
        ].join(",")
      );
      const csv = [headers.join(","), ...rows].join("\n");
      const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.setAttribute("href", url);
      link.setAttribute("download", "up-fsda-weekly-stock-list.csv");
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);

      if (window.showToast) {
        window.showToast("Exported filtered weekly stock CSV.");
      }
    });

    renderRows();
  });
})();
