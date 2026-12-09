// BI Qlik Jufa — site interactions
(function () {
  document.documentElement.classList.add("js");

  // Mobile navigation
  var toggle = document.querySelector(".nav-toggle");
  var menu = document.getElementById("nav-menu");
  if (toggle && menu) {
    toggle.addEventListener("click", function () {
      var open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!open));
      menu.classList.toggle("is-open", !open);
    });
    menu.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        toggle.setAttribute("aria-expanded", "false");
        menu.classList.remove("is-open");
      }
    });
  }

  // Sticky header shadow
  var header = document.querySelector(".site-header");
  function onScroll() {
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 8);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Reveal on scroll
  var items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add("is-visible"); });
  }

  // Current year
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  // Contact form: FormSubmit needs an absolute URL for the redirect after sending,
  // so build it from whichever host the site is running on.
  document.querySelectorAll("form[data-next]").forEach(function (form) {
    var next = form.querySelector('input[name="_next"]');
    if (next) next.value = new URL(form.getAttribute("data-next"), window.location.origin).href;
  });

  // Pre-select enquiry type from ?interest=training
  var interest = new URLSearchParams(window.location.search).get("interest");
  var select = document.getElementById("interest");
  if (interest && select) {
    Array.prototype.forEach.call(select.options, function (opt) {
      if (opt.value === interest) select.value = interest;
    });
  }
})();
