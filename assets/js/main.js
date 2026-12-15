(function () {
  var toggle = document.querySelector("[data-nav-toggle]");
  var nav = document.querySelector("[data-nav]");
  if (!toggle || !nav) return;

  var desktop = window.matchMedia("(min-width: 1061px)");

  function setOpen(open) {
    toggle.setAttribute("aria-expanded", String(open));
    nav.classList.toggle("is-open", open);
  }

  toggle.addEventListener("click", function () {
    setOpen(toggle.getAttribute("aria-expanded") !== "true");
  });

  nav.addEventListener("click", function (e) {
    if (e.target.closest("a")) setOpen(false);
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
      setOpen(false);
      toggle.focus();
    }
  });

  document.addEventListener("click", function (e) {
    if (!e.target.closest("[data-site-header]")) setOpen(false);
  });

  function closeOnDesktop() {
    if (desktop.matches) setOpen(false);
  }
  desktop.addEventListener("change", closeOnDesktop);
  window.addEventListener("resize", closeOnDesktop);
})();

(function () {
  var form = document.querySelector("[data-request-form]");
  if (!form) return;

  var phone = form.elements.phone;
  var email = form.elements.email;
  var date = form.elements.start_date;
  var status = form.querySelector("[data-form-status]");
  var phoneStar = form.querySelector('[data-req="phone"]');
  var emailStar = form.querySelector('[data-req="email"]');

  var now = new Date();
  date.min = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);

  function syncRequired() {
    var byEmail = form.elements.contact_method.value === "Email";
    email.required = byEmail;
    phone.required = !byEmail;
    emailStar.hidden = !byEmail;
    phoneStar.hidden = byEmail;
  }

  form.addEventListener("change", function (e) {
    if (e.target.name === "contact_method") syncRequired();
  });
  syncRequired();

  // Interim delivery: opens a pre-filled email until a form backend is wired up.
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var f = form.elements;
    var lines = [
      "Name: " + f.name.value,
      "Phone: " + f.phone.value,
      "Email: " + f.email.value,
      "Service address: " + f.service_address.value,
      "Preferred contact: " + f.contact_method.value,
      "Desired start date: " + f.start_date.value,
      "",
      "Notes:",
      f.notes.value
    ];
    window.location.href =
      "mailto:" + form.dataset.to +
      "?subject=" + encodeURIComponent("Service request: " + f.name.value) +
      "&body=" + encodeURIComponent(lines.join("\n"));
    status.textContent = "Your email app should open with this request ready to send. If it doesn't, email " + form.dataset.to + " or call (540) 949-0160.";
    status.hidden = false;
  });
})();
