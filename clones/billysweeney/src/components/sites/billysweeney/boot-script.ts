// Inline script for <head>. It does what the source does before React would
// be ready: Modernizr's html class straight away, then on DOMContentLoaded
// (jQuery's document ready) the scroll reset, dark-mode theme and the cover
// timers, so the intro animation keeps the source's timing to the millisecond.
export const BOOT_SCRIPT = `(function () {
  var html = document.documentElement;
  html.classList.add(("ontouchstart" in window || "DocumentTouch" in window) ? "touchevents" : "no-touchevents");
  document.addEventListener("DOMContentLoaded", function () {
    var body = document.body;
    if (history.scrollRestoration) history.scrollRestoration = "manual";
    if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches && body.classList.contains("theme--16")) {
      body.classList.remove("theme--16");
      body.classList.add("theme--00");
    }
    setTimeout(function () { body.classList.remove("cover--is--visible"); }, 1750);
    setTimeout(function () { body.classList.remove("is--loading"); }, 3250);
  });
})();`;
