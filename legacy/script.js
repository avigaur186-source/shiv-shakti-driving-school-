/* =========================================================
   Shiv Shakti Driving School — site script
   ---------------------------------------------------------
   EDIT ONLY THIS BLOCK to update contact details everywhere.
   ========================================================= */
const SITE = {
  phoneDisplay: "+91 98285 94160",       // shown on the page
  phoneRaw: "919828594160",              // used in tel: links (country code, no +)
  whatsapp: "919828594160",              // used in wa.me links
  email: "info@shivshaktidrivingschool.in",
  address: "Jhalamand Circle, New Pali Road, Jodhpur, Rajasthan 342008",
  hours: "Mon – Sun · 7:00 AM – 7:00 PM",
  owner: "Shiv Prakash Gaur"
};
/* ========================================================= */

(function () {
  "use strict";

  /* ---------- 1. Bind contact details ---------- */
  document.querySelectorAll('[data-site="phone"]').forEach(function (el) { el.textContent = SITE.phoneDisplay; });
  document.querySelectorAll('[data-site="address"]').forEach(function (el) { el.textContent = SITE.address; });
  document.querySelectorAll('[data-site="hours"]').forEach(function (el) { el.textContent = SITE.hours; });
  document.querySelectorAll('[data-site="email"]').forEach(function (el) { el.textContent = SITE.email; });

  document.querySelectorAll('a[data-href="tel"]').forEach(function (el) { el.href = "tel:+" + SITE.phoneRaw; });
  document.querySelectorAll('a[data-href="mailto"]').forEach(function (el) { el.href = "mailto:" + SITE.email; });

  function waLink(text) {
    return "https://wa.me/" + SITE.whatsapp + "?text=" + encodeURIComponent(text);
  }
  document.querySelectorAll('a[data-href="wa"]').forEach(function (el) {
    el.href = waLink(el.dataset.waText || "Namaste! Mujhe driving class ke bare me jaankari chahiye.");
    el.target = "_blank";
    el.rel = "noopener";
  });

  /* ---------- 2. Sticky nav shadow ---------- */
  var nav = document.getElementById("nav");
  var onScroll = function () {
    if (nav) nav.classList.toggle("is-scrolled", window.scrollY > 8);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------- 3. Mobile menu ---------- */
  var toggle = document.getElementById("navToggle");
  var links = document.getElementById("navLinks");
  if (toggle && links) {
    toggle.addEventListener("click", function () {
      var open = links.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
    links.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        links.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        links.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* ---------- 4. Reveal on scroll ---------- */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("in"); });
  }

  /* ---------- 5. Count-up stats ---------- */
  function countUp(el) {
    var target = parseInt(el.dataset.count, 10) || 0;
    var duration = 1400;
    var done = false;

    function finish() {
      if (done) return;
      done = true;
      el.textContent = target >= 1000 ? target.toLocaleString("en-IN") : target;
    }

    var start = null;
    function frame(ts) {
      if (start === null) start = ts;
      var p = Math.min((ts - start) / duration, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      var value = Math.round(target * eased);
      el.textContent = value >= 1000 ? value.toLocaleString("en-IN") : value;
      if (p < 1) requestAnimationFrame(frame);
      else finish();
    }
    requestAnimationFrame(frame);
    // Safety net: lead the counter to its final value even if rAF was throttled.
    setTimeout(finish, duration + 400);
  }

  var counters = document.querySelectorAll("[data-count]");
  if (counters.length && "IntersectionObserver" in window) {
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          countUp(entry.target);
          cio.unobserve(entry.target);
        }
      });
    }, { threshold: 0.6 });
    counters.forEach(function (el) { cio.observe(el); });
  } else {
    counters.forEach(function (el) { el.textContent = el.dataset.count; });
  }

  /* ---------- 6. Course buttons prefill the form ---------- */
  var courseSelect = document.getElementById("fcourse");
  document.querySelectorAll("[data-course]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      if (!courseSelect) return;
      courseSelect.value = btn.dataset.course;
      var nameField = document.getElementById("fname");
      if (nameField) setTimeout(function () { nameField.focus({ preventScroll: true }); }, 500);
    });
  });

  /* ---------- 7. Enquiry form → WhatsApp ---------- */
  var form = document.getElementById("enrollForm");
  var ok = document.getElementById("formOk");

  function setError(name, msg) {
    var input = document.getElementById("f" + name);
    var err = document.querySelector('[data-err="' + name + '"]');
    if (input) input.classList.toggle("is-bad", Boolean(msg));
    if (err) err.textContent = msg || "";
    return !msg;
  }

  function validate() {
    var name = document.getElementById("fname");
    var phone = document.getElementById("fphone");
    var okName = name.value.trim().length >= 2 || setError("name", "Please enter your name.");
    var digits = phone.value.replace(/\D/g, "").slice(-10);
    var okPhone = /^[6-9]\d{9}$/.test(digits)
      ? setError("phone", "")
      : setError("phone", "Enter a valid 10-digit Indian mobile number.");
    return okName && okPhone;
  }

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!validate()) return;

      var name = document.getElementById("fname").value.trim();
      var phone = document.getElementById("fphone").value.replace(/\D/g, "").slice(-10);
      var course = courseSelect ? courseSelect.value : "Car Driving (LMV)";
      var time = document.getElementById("ftime").value;
      var message = document.getElementById("fmsg").value.trim();

      var text =
        "Namaste Shiv Shakti Driving School! 🙏\n\n" +
        "Name: " + name + "\n" +
        "Mobile: " + phone + "\n" +
        "Course: " + course + "\n" +
        "Preferred time: " + time +
        (message ? "\nNote: " + message : "") +
        "\n\nMujhe free trial class book karni hai.";

      var url = waLink(text);
      var win = window.open(url, "_blank", "noopener");

      if (ok) {
        ok.hidden = false;
        ok.textContent = "Thank you, " + name + "! Your enquiry is ready in WhatsApp — press send and we will reply shortly. ";
        var fallback = document.createElement("a");
        fallback.href = url;
        fallback.target = "_blank";
        fallback.rel = "noopener";
        fallback.textContent = "Tap here if WhatsApp did not open.";
        ok.appendChild(fallback);
      }
      if (!win) window.location.href = url;
      form.reset();
    });

    document.getElementById("fphone").addEventListener("input", function (e) {
      e.target.value = e.target.value.replace(/[^\d\s+-]/g, "").slice(0, 14);
      setError("phone", "");
    });
    document.getElementById("fname").addEventListener("input", function () { setError("name", ""); });
  }

  /* ---------- 8. Footer year ---------- */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();
