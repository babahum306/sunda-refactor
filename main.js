// Optional enhancements. The site works without this file:
// the theme switch and the mobile menu are CSS and HTML only.
(function () {
  var KEY = "personal-pages-theme";

  // Remember the chosen theme between pages (needs JavaScript and localStorage)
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

  // Search: only pages other than the current one are in the list.
  // Pressing Search goes to the first page whose name matches.
  document.querySelectorAll("form[data-search]").forEach(function (form) {
    var msg = form.querySelector(".search-msg");
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var q = form.q.value.trim().toLowerCase();
      if (!q) { if (msg) msg.textContent = ""; return; }
      var options = Array.prototype.slice.call(form.querySelectorAll("option"));
      var hit = options.find(function (o) { return o.value.toLowerCase() === q; }) ||
                options.find(function (o) { return o.value.toLowerCase().indexOf(q) !== -1; });
      if (hit) {
        location.href = hit.getAttribute("data-url");
      } else if (msg) {
        msg.textContent = "Tidak ada halaman yang cocok.";
      }
    });
  });
})();
