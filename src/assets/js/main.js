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
      var t = select.options[i].text; if (t === product || t.indexOf(product + " (") === 0) { select.selectedIndex = i; break; }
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

// Enquiry form: send in the background and stay on our own site
(function () {
  var form = document.getElementById("enquiry-form");
  if (!form || !window.fetch) return;
  var msg = document.getElementById("form-msg");
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var btn = form.querySelector('button[type="submit"]');
    btn.disabled = true; btn.textContent = "Sending…"; msg.textContent = "";
    fetch(form.action, { method: "POST", headers: { Accept: "application/json" }, body: new FormData(form) })
      .then(function (r) { return r.json(); })
      .then(function (d) {
        if (d.success) { window.location.href = "/thank-you/"; }
        else { throw new Error(d.message || "failed"); }
      })
      .catch(function () {
        msg.textContent = "Sorry, your enquiry could not be sent. Please call or WhatsApp us, or email sales@anekplastics.com.";
        btn.disabled = false; btn.textContent = "Submit Enquiry";
      });
  });
})();

// Mega menu: keep the last category you pointed at selected, and close only
// after the mouse has left the whole menu for a moment
(function () {
  var item = document.querySelector(".has-mega");
  if (!item) return;
  var cats = item.querySelectorAll(".mega-cats > li");
  var timer;
  function select(li) { cats.forEach(function (c) { c.classList.toggle("active", c === li); }); }
  cats.forEach(function (li) {
    var link = li.querySelector(".mega-cat");
    var t;
    // short delay so crossing other categories on the way to the products
    // on the right does not switch the selection
    link.addEventListener("mouseenter", function () { t = setTimeout(function () { select(li); }, 180); });
    link.addEventListener("mouseleave", function () { clearTimeout(t); });
    link.addEventListener("focus", function () { select(li); });
  });
  item.addEventListener("mouseenter", function () { clearTimeout(timer); item.classList.add("open"); });
  item.addEventListener("mouseleave", function () {
    clearTimeout(timer);
    timer = setTimeout(function () { item.classList.remove("open"); }, 350);
  });
})();

// Product photo zoom: click any product photo to enlarge; Esc / click / close button to exit
(function () {
  var btns = document.querySelectorAll("[data-zoom]");
  var box = document.getElementById("lightbox");
  if (!btns.length || !box || !box.showModal) return;
  var big = box.querySelector("img"), last;
  btns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      last = btn;
      var img = btn.querySelector("img");
      big.src = btn.getAttribute("data-zoom"); big.alt = img ? img.alt : "";
      box.showModal(); document.body.classList.add("no-scroll");
    });
  });
  box.addEventListener("close", function () { document.body.classList.remove("no-scroll"); if (last) last.focus(); });
  box.addEventListener("click", function () { box.close(); });
})();

// Demo videos: load the YouTube player only when clicked (keeps pages fast)
(function () {
  document.querySelectorAll("[data-yt]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var f = document.createElement("iframe");
      f.src = "https://www.youtube-nocookie.com/embed/" + btn.getAttribute("data-yt") + "?autoplay=1&rel=0";
      f.title = btn.querySelector("img").alt;
      f.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
      f.allowFullscreen = true;
      btn.replaceWith(f);
    });
  });
})();
