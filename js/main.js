/* =========================================================
   Community Wellbeing Hub - main script
   Plain JavaScript, no libraries. Each feature checks that its
   HTML exists first, so this one file can be loaded on every page.
   ========================================================= */

document.addEventListener("DOMContentLoaded", function () {
  setupHamburgerMenu();
  setupEventFilters();
  setupBookingWizard();
  setupContactForm();
});

/* ---------- 1. Hamburger menu (mobile navigation) ---------- */
function setupHamburgerMenu() {
  const button = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");
  if (!button || !nav) return;

  button.addEventListener("click", function () {
    const isOpen = nav.classList.toggle("open");
    // aria-expanded tells screen-reader users whether the menu is open
    button.setAttribute("aria-expanded", isOpen);
    button.textContent = isOpen ? "✕ Close" : "☰ Menu";
  });
}

/* ---------- 2. Event category filter (events page) ---------- */
function setupEventFilters() {
  const buttons = document.querySelectorAll(".filter-btn");
  const events = document.querySelectorAll(".event-card");
  const status = document.getElementById("filter-status");
  if (buttons.length === 0) return;

  buttons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      const category = btn.dataset.filter;   // e.g. "all", "mental-health"

      // Update which button looks/announces as selected
      buttons.forEach(b => b.setAttribute("aria-pressed", "false"));
      btn.setAttribute("aria-pressed", "true");

      // Show matching events, hide the rest
      let shown = 0;
      events.forEach(function (card) {
        const match = category === "all" || card.dataset.category === category;
        card.hidden = !match;
        if (match) shown++;
      });

      // Live region announces the result count to screen readers
      status.textContent = "Showing " + shown + " event" + (shown === 1 ? "" : "s");
    });
  });
}

/* ---------- 3. Multi-step booking wizard (booking page) ---------- */
function setupBookingWizard() {
  const form = document.getElementById("booking-form");
  if (!form) return;

  const steps = form.querySelectorAll(".wizard-step");
  const progressItems = document.querySelectorAll(".progress li");
  let current = 0;

  // If the user came from an event's "Book" button, preselect that event
  // e.g. booking.html?event=yoga
  const params = new URLSearchParams(window.location.search);
  const preselected = params.get("event");
  if (preselected) form.elements["event"].value = preselected;

  // Show one step at a time and update the progress bar
  function showStep(index) {
    steps.forEach((step, i) => (step.hidden = i !== index));
    progressItems.forEach(function (item, i) {
      item.classList.toggle("active", i === index);
      item.classList.toggle("done", i < index);
      if (i === index) item.setAttribute("aria-current", "step");
      else item.removeAttribute("aria-current");
    });
    // Move focus to the step heading so screen readers announce the new step
    steps[index].querySelector("h2").focus();
    current = index;
  }

  // Check required fields in the current step only
  function validateStep(index) {
    const fields = steps[index].querySelectorAll("[required]");
    let firstInvalid = null;

    fields.forEach(function (field) {
      const errorEl = document.getElementById(field.id + "-error");
      if (!field.checkValidity()) {
        field.setAttribute("aria-invalid", "true");
        errorEl.textContent = field.dataset.error;   // friendly message from HTML
        if (!firstInvalid) firstInvalid = field;
      } else {
        field.removeAttribute("aria-invalid");
        errorEl.textContent = "";
      }
    });

    if (firstInvalid) firstInvalid.focus();   // take the user straight to the problem
    return firstInvalid === null;
  }

  // Fill in the "check your answers" summary on the final step
  function buildSummary() {
    const eventSelect = form.elements["event"];
    const eventText = eventSelect.options[eventSelect.selectedIndex].text;
    document.getElementById("summary").innerHTML =
      "<p><strong>Event:</strong> " + escapeHtml(eventText) + "</p>" +
      "<p><strong>Places:</strong> " + escapeHtml(form.elements["places"].value) + "</p>" +
      "<p><strong>Name:</strong> " + escapeHtml(form.elements["name"].value) + "</p>" +
      "<p><strong>Email:</strong> " + escapeHtml(form.elements["email"].value) + "</p>";
  }

  // "Next" buttons
  form.querySelectorAll("[data-next]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      if (validateStep(current)) {
        if (current + 1 === steps.length - 1) buildSummary();
        showStep(current + 1);
      }
    });
  });

  // "Back" buttons - no validation needed, and data entered is kept
  form.querySelectorAll("[data-back]").forEach(function (btn) {
    btn.addEventListener("click", () => showStep(current - 1));
  });

  // Final submit - prototype only, nothing is sent to a server
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    form.hidden = true;
    document.querySelector(".progress").hidden = true;
    const success = document.getElementById("booking-success");
    success.hidden = false;
    success.querySelector("h2").focus();
  });

  // Don't steal focus on first page load
  steps.forEach((step, i) => (step.hidden = i !== 0));
}

/* ---------- 4. Contact form validation (contact page) ---------- */
function setupContactForm() {
  const form = document.getElementById("contact-form");
  if (!form) return;

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    let firstInvalid = null;

    form.querySelectorAll("[required]").forEach(function (field) {
      const errorEl = document.getElementById(field.id + "-error");
      if (!field.checkValidity()) {
        field.setAttribute("aria-invalid", "true");
        errorEl.textContent = field.dataset.error;
        if (!firstInvalid) firstInvalid = field;
      } else {
        field.removeAttribute("aria-invalid");
        errorEl.textContent = "";
      }
    });

    if (firstInvalid) {
      firstInvalid.focus();
      return;
    }

    form.hidden = true;
    const success = document.getElementById("contact-success");
    success.hidden = false;
    success.querySelector("h2").focus();
  });
}

/* ---------- Helper ----------
   Stops user-typed text being treated as HTML (prevents
   script injection when we show the summary). */
function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}
