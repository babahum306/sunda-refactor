// Progressive enhancement: the site works without this file.
(function () {
  var root = document.documentElement;
  var KEY = "sunda-theme";

  // Mobile menu
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });
  }

  // Theme switcher: changes data-theme and remembers the choice in this browser
  var select = document.getElementById("theme-select");
  if (select) {
    select.value = root.getAttribute("data-theme");
    select.addEventListener("change", function () {
      root.setAttribute("data-theme", select.value);
      try { localStorage.setItem(KEY, select.value); } catch (e) {}
    });
  }
})();
