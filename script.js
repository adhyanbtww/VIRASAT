// Virasat – small interactions
document.addEventListener("DOMContentLoaded", function () {

  // 1. Mobile menu toggle
  var btn = document.getElementById("menuBtn");
  var nav = document.getElementById("nav");
  if (btn && nav) {
    btn.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      btn.setAttribute("aria-expanded", open);
      btn.textContent = open ? "Close" : "Menu";
    });
    nav.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        nav.classList.remove("open");
        btn.setAttribute("aria-expanded", "false");
        btn.textContent = "Menu";
      });
    });
  }

  // 2. Header shadow once the page scrolls
  var header = document.querySelector(".site-header");
  function onScroll() {
    if (header) header.classList.toggle("scrolled", window.scrollY > 10);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // 3. Hero image: zoom follows the cursor (the zoom itself is CSS)
  var art = document.querySelector(".hero-art");
  if (art) {
    var media = art.querySelector("img");
    art.addEventListener("mousemove", function (e) {
      var r = art.getBoundingClientRect();
      var x = ((e.clientX - r.left) / r.width) * 100;
      var y = ((e.clientY - r.top) / r.height) * 100;
      media.style.transformOrigin = x + "% " + y + "%";
    });
    art.addEventListener("mouseleave", function () {
      media.style.transformOrigin = "50% 50%";
    });
  }

  // 4. Heritage page: filter sites by region
  var chips = document.querySelectorAll(".chip");
  var sites = document.querySelectorAll(".site");
  chips.forEach(function (chip) {
    chip.addEventListener("click", function () {
      var pick = chip.dataset.filter;
      chips.forEach(function (c) { c.setAttribute("aria-pressed", c === chip); });
      sites.forEach(function (s) {
        s.hidden = !(pick === "all" || s.dataset.region === pick);
      });
    });
  });

  // 5. Feedback form validation
  var form = document.getElementById("feedbackForm");
  if (form) {
    var ok = document.getElementById("formOk");
    var rules = {
      name: function (v) { return v.trim().length >= 2 ? "" : "Please enter your name (at least 2 letters)."; },
      email: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? "" : "Please enter a valid email, like name@example.com."; },
      message: function (v) { return v.trim().length >= 10 ? "" : "Please write at least 10 characters."; }
    };
    function check(field) {
      var input = form.elements[field];
      var msg = rules[field](input.value);
      var wrap = input.closest(".field");
      wrap.classList.toggle("invalid", msg !== "");
      wrap.querySelector(".err").textContent = msg;
      return msg === "";
    }
    Object.keys(rules).forEach(function (f) {
      form.elements[f].addEventListener("blur", function () { check(f); });
    });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var valid = Object.keys(rules).map(check).every(Boolean);
      ok.classList.remove("show");
      if (valid) {
        ok.textContent = "Thank you, " + form.elements.name.value.trim() + ". Your feedback has been noted.";
        ok.classList.add("show");
        form.reset();
      }
    });
  }

  // 6. Footer year
  var yr = document.getElementById("year");
  if (yr) yr.textContent = new Date().getFullYear();
});
