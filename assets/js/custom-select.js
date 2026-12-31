/* ==========================================================================
   CUSTOM FROSTED GLASS DROPDOWN (assets/js/custom-select.js)
   Automatically upgrades every .field-select <select> into an Apple-style
   translucent dropdown menu while keeping the underlying <select> synced
   for forms, filters, resets, and dynamic options (MutationObserver).
   Zero inline styles.
   ========================================================================== */

(function () {
  function closeAll(except) {
    document.querySelectorAll(".cselect.is-open").forEach((el) => {
      if (el !== except) {
        el.classList.remove("is-open");
        const trig = el.querySelector(".cselect-trigger");
        if (trig) trig.setAttribute("aria-expanded", "false");
      }
    });
  }

  function buildOptions(select, menu, labelEl) {
    menu.innerHTML = "";
    const options = Array.from(select.options);
    const activeOpt = options[select.selectedIndex] || options[0];
    if (activeOpt) {
      labelEl.textContent = activeOpt.textContent;
    }

    options.forEach((opt) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "cselect-option" + (opt.value === select.value ? " is-selected" : "");
      btn.setAttribute("role", "option");
      btn.setAttribute("aria-selected", opt.value === select.value ? "true" : "false");
      btn.setAttribute("data-value", opt.value);

      btn.innerHTML = `
        <span>${opt.textContent}</span>
        <svg class="cselect-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <polyline points="20 6 9 17 4 12"></polyline>
        </svg>
      `;

      btn.addEventListener("click", () => {
        select.value = opt.value;
        select.dispatchEvent(new Event("change", { bubbles: true }));
        labelEl.textContent = opt.textContent;
        menu.querySelectorAll(".cselect-option").forEach((o) => {
          const isMatch = o.getAttribute("data-value") === opt.value;
          o.classList.toggle("is-selected", isMatch);
          o.setAttribute("aria-selected", isMatch ? "true" : "false");
        });
        const wrapper = select.closest(".cselect");
        if (wrapper) {
          wrapper.classList.remove("is-open");
          const trig = wrapper.querySelector(".cselect-trigger");
          if (trig) trig.setAttribute("aria-expanded", "false");
        }
      });

      menu.appendChild(btn);
    });
  }

  function enhanceSelect(select) {
    if (select.dataset.enhanced === "true") return;
    select.dataset.enhanced = "true";

    const wrapper = document.createElement("div");
    wrapper.className = "cselect";
    select.parentNode.insertBefore(wrapper, select);
    wrapper.appendChild(select);
    select.classList.add("cselect-native");
    select.setAttribute("tabindex", "-1");

    const trigger = document.createElement("button");
    trigger.type = "button";
    trigger.className = "cselect-trigger";
    trigger.setAttribute("aria-haspopup", "listbox");
    trigger.setAttribute("aria-expanded", "false");

    const labelEl = document.createElement("span");
    labelEl.className = "cselect-label";

    trigger.innerHTML = "";
    trigger.appendChild(labelEl);
    trigger.insertAdjacentHTML(
      "beforeend",
      `<svg class="cselect-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"></polyline></svg>`
    );

    const menu = document.createElement("div");
    menu.className = "cselect-menu";
    menu.setAttribute("role", "listbox");

    wrapper.appendChild(trigger);
    wrapper.appendChild(menu);

    buildOptions(select, menu, labelEl);

    trigger.addEventListener("click", (e) => {
      e.stopPropagation();
      const willOpen = !wrapper.classList.contains("is-open");
      closeAll(wrapper);
      wrapper.classList.toggle("is-open", willOpen);
      trigger.setAttribute("aria-expanded", willOpen ? "true" : "false");
    });

    // Keep synced when JS updates select.value programmatically (e.g. Reset or Book Slot button)
    select.addEventListener("change", () => {
      const opt = select.options[select.selectedIndex];
      if (opt) labelEl.textContent = opt.textContent;
      menu.querySelectorAll(".cselect-option").forEach((o) => {
        const isMatch = o.getAttribute("data-value") === select.value;
        o.classList.toggle("is-selected", isMatch);
        o.setAttribute("aria-selected", isMatch ? "true" : "false");
      });
    });

    // Rebuild menu when dynamic options are appended (e.g. categories from stock.js)
    const mo = new MutationObserver(() => buildOptions(select, menu, labelEl));
    mo.observe(select, { childList: true });

    // Also sync on form reset
    if (select.form) {
      select.form.addEventListener("reset", () => {
        setTimeout(() => select.dispatchEvent(new Event("change")), 0);
      });
    }
  }

  function initAll() {
    document.querySelectorAll("select.field-select").forEach(enhanceSelect);

    document.addEventListener("click", () => closeAll(null));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeAll(null);
    });
  }

  document.addEventListener("DOMContentLoaded", initAll);

  // Expose helper so stock.js Reset button immediately refreshes visible custom label
  window.syncCustomSelects = function () {
    document.querySelectorAll("select.field-select").forEach((sel) => {
      sel.dispatchEvent(new Event("change"));
    });
  };
})();
