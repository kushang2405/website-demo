/* ==========================================================================
   CONTACT FORM CONTROLLER (contact.html)
   ========================================================================== */

(function () {
  document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("contactForm");
    const feedback = document.getElementById("contactFeedbackBox");
    if (!form) return;

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("contactName").value.trim();
      const topic = document.getElementById("contactTopic").value;
      if (!name) return;

      feedback.innerHTML = `
        <strong>Thank you, ${name}.</strong> Your inquiry regarding <em>${topic}</em> has been captured in this demo view. In production, this submits straight to the clinic WhatsApp desk and email inbox.
      `;
      feedback.classList.add("is-visible");
      form.reset();

      if (window.showToast) {
        window.showToast("Message received (Demo mode).");
      }
    });
  });
})();
