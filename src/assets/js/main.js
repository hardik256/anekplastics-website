// Mobile menu toggle
(function () {
  var btn = document.querySelector(".menu-btn");
  var menu = document.getElementById("menu");
  if (btn && menu) {
    btn.addEventListener("click", function () {
      var open = menu.classList.toggle("open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }
  // Prefill product in enquiry form from ?product=
  var select = document.getElementById("product-select");
  var product = new URLSearchParams(location.search).get("product");
  if (select && product) {
    for (var i = 0; i < select.options.length; i++) {
      if (select.options[i].text === product) { select.selectedIndex = i; break; }
    }
  }
})();

// Hero slider: dots + auto-advance every 5s (pauses on hover/touch)
(function () {
  var track = document.getElementById("slides");
  var dots = document.querySelectorAll("#dots button");
  if (!track || !dots.length) return;
  var n = dots.length, i = 0, paused = false;
  function go(k) { i = (k + n) % n; track.scrollTo({ left: track.clientWidth * i }); mark(); }
  function mark() { dots.forEach(function (d, k) { d.setAttribute("aria-current", k === i ? "true" : "false"); }); }
  dots.forEach(function (d, k) { d.addEventListener("click", function () { go(k); }); });
  track.addEventListener("scroll", function () { var k = Math.round(track.scrollLeft / track.clientWidth); if (k !== i) { i = k; mark(); } });
  ["mouseenter", "touchstart"].forEach(function (e) { track.addEventListener(e, function () { paused = true; }, { passive: true }); });
  track.addEventListener("mouseleave", function () { paused = false; });
  mark();
  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    setInterval(function () { if (!paused && !document.hidden) go(i + 1); }, 5000);
  }
})();
