/* ==========================================================================
   DOCTORS & APPOINTMENT BOOKING CONTROLLER (doctors.html)
   ========================================================================== */

(function () {
  document.addEventListener("DOMContentLoaded", function () {
    const filterBtns = document.querySelectorAll("[data-doc-filter]");
    const docCards = document.querySelectorAll("[data-doc-specialty]");
    const doctorSelect = document.getElementById("bookDoctor");
    const form = document.getElementById("appointmentForm");
    const confirmBox = document.getElementById("bookingConfirmBox");

    // Specialty filter
    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.getAttribute("data-doc-filter");
        filterBtns.forEach((b) => b.classList.remove("is-active"));
        btn.classList.add("is-active");

        docCards.forEach((card) => {
          const cardKey = card.getAttribute("data-doc-specialty");
          card.classList.toggle("is-hidden", key !== "all" && cardKey !== key);
        });
      });
    });

    // Quick select doctor from card button
    document.querySelectorAll("[data-select-doctor]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const name = btn.getAttribute("data-select-doctor");
        if (doctorSelect) {
          doctorSelect.value = name;
          doctorSelect.dispatchEvent(new Event("change"));
        }
        const target = document.getElementById("book-appointment");
        if (target) {
          target.scrollIntoView({ behavior: "smooth" });
        }
      });
    });

    // Minimum booking date = today
    const dateInput = document.getElementById("bookDate");
    if (dateInput) {
      const today = new Date().toISOString().split("T")[0];
      dateInput.min = today;
      dateInput.value = today;
    }

    // Appointment form submission
    if (form) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const patient = document.getElementById("bookName").value.trim();
        const phone = document.getElementById("bookPhone").value.trim();
        const doc = doctorSelect.value;
        const date = document.getElementById("bookDate").value;
        const slot = document.getElementById("bookSlot").value;

        if (!patient || !phone) {
          if (window.showToast) window.showToast("Please fill in your name and mobile number.");
          return;
        }

        const ref = "AMC-" + Math.floor(100000 + Math.random() * 899999);
        confirmBox.innerHTML = `
          <strong>Demo Appointment Request Confirmed — Ref: ${ref}</strong><br>
          Patient: ${patient} (${phone}) · Consulting: ${doc}<br>
          Preferred Date &amp; Slot: ${date} (${slot}). This is a live client demo; no SMS was sent.
        `;
        confirmBox.classList.add("is-visible");
        form.reset();
        if (dateInput) dateInput.value = new Date().toISOString().split("T")[0];

        if (window.showToast) {
          window.showToast(`OPD request logged (Ref: ${ref})`);
        }
      });
    }
  });
})();
