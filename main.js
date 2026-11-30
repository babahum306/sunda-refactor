// Optional enhancements. Navigation, the theme switch and the search list all work without this file.
(function () {
  var KEY = "personal-pages-theme";

  // Remember the chosen theme between pages
  try {
    var saved = localStorage.getItem(KEY);
    var radio = saved && document.getElementById("t-" + saved);
    if (radio) radio.checked = true;
  } catch (e) {}
  document.querySelectorAll('input[name="theme"]').forEach(function (r) {
    r.addEventListener("change", function () {
      try { localStorage.setItem(KEY, r.id.replace("t-", "")); } catch (e) {}
    });
  });

  // Search: typing filters the list by page name and preview
  var input = document.getElementById("search-input");
  var list = document.getElementById("page-results");
  if (!input || !list) return;

  var items = Array.prototype.slice.call(list.querySelectorAll("li[data-search]"));
  var none = list.querySelector(".r-none");

  function firstVisibleLink() {
    return list.querySelector("li:not([hidden]) a");
  }

  function filter() {
    var q = input.value.trim().toLowerCase();
    var shown = 0;
    items.forEach(function (li) {
      var match = !q || li.getAttribute("data-search").indexOf(q) !== -1;
      li.hidden = !match;
      if (match) shown++;
    });
    if (none) none.hidden = shown > 0;
  }

  input.addEventListener("input", filter);
  filter();

  input.addEventListener("keydown", function (e) {
    if (e.key === "ArrowDown") {
      var first = firstVisibleLink();
      if (first) { e.preventDefault(); first.focus(); }
    } else if (e.key === "Escape") {
      input.blur();
    }
  });

  input.form.addEventListener("submit", function (e) {
    e.preventDefault();
    var first = firstVisibleLink();
    if (first) location.href = first.getAttribute("href");
  });
})();
