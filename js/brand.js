/**
 * REMEDOVA brand layer: 3D rotating logo (pure CSS 3D, no libraries) + loading screen.
 * The 3D version is built only on desktop-class screens and when the user has not asked
 * for reduced motion; otherwise the static logo stays in place as the fallback.
 */
(function () {
  "use strict";

  var LAYERS = 14;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  var desktop = window.matchMedia("(min-width: 769px)");
  var logos = Array.prototype.slice.call(document.querySelectorAll("[data-logo3d]"));
  var observer = null;

  function allow3d() {
    return desktop.matches && !reduce.matches;
  }

  function img(src) {
    var el = document.createElement("img");
    el.src = src;
    el.alt = "";
    el.decoding = "async";
    el.draggable = false;
    return el;
  }

  function face(cls, front) {
    var f = document.createElement("div");
    f.className = "logo3d__face " + cls;
    f.appendChild(img(front));
    var sheen = document.createElement("div");
    sheen.className = "logo3d__sheen";
    f.appendChild(sheen);
    return f;
  }

  function build(el) {
    if (el.classList.contains("is-3d")) return;
    var front = el.getAttribute("data-front");
    var edge = el.getAttribute("data-edge");
    if (!front || !edge) return;

    var scene = document.createElement("div");
    scene.className = "logo3d__scene";
    scene.setAttribute("aria-hidden", "true");
    var body = document.createElement("div");
    body.className = "logo3d__body";

    for (var i = 0; i < LAYERS; i++) {
      var layer = document.createElement("div");
      layer.className = "logo3d__layer";
      layer.style.setProperty("--k", String(i / (LAYERS - 1) - 0.5));
      layer.appendChild(img(edge));
      body.appendChild(layer);
    }
    body.appendChild(face("logo3d__face--front", front));
    body.appendChild(face("logo3d__face--back", front));
    scene.appendChild(body);
    el.style.setProperty("--mask", 'url("' + new URL(front, document.baseURI).href + '")');
    el.appendChild(scene);
    el.classList.add("is-3d");

    if (observer) observer.observe(el);
  }

  function destroy(el) {
    var scene = el.querySelector(".logo3d__scene");
    if (scene) scene.remove();
    el.classList.remove("is-3d", "is-paused");
    if (observer) observer.unobserve(el);
  }

  function sync() {
    logos.forEach(function (el) {
      if (allow3d()) build(el);
      else destroy(el);
    });
  }

  if ("IntersectionObserver" in window) {
    observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        entry.target.classList.toggle("is-paused", !entry.isIntersecting);
      });
    }, { threshold: 0.05 });
  }

  sync();
  [desktop, reduce].forEach(function (mq) {
    if (mq.addEventListener) mq.addEventListener("change", sync);
    else if (mq.addListener) mq.addListener(sync);
  });

  /* ---------- Loading screen (first visit per browser session) ---------- */
  var loader = document.getElementById("brandLoader");
  if (!loader) return;
  var started = Date.now();
  var minShow = allow3d() ? 1800 : 700;
  var finished = false;

  function finish() {
    if (finished) return;
    finished = true;
    loader.classList.add("is-done");
    try { sessionStorage.setItem("rm_loaded", "1"); } catch (_e) { /* storage unavailable */ }
    setTimeout(function () {
      if (loader.parentNode) loader.parentNode.removeChild(loader);
    }, 800);
  }

  function scheduleFinish() {
    setTimeout(finish, Math.max(0, minShow - (Date.now() - started)));
  }

  if (document.documentElement.classList.contains("no-loader")) {
    finish();
  } else if (document.readyState === "complete") {
    scheduleFinish();
  } else {
    window.addEventListener("load", scheduleFinish);
    setTimeout(finish, 4500); // failsafe if a resource stalls
  }
})();
