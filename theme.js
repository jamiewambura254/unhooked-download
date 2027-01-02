// Colours follow the phone or computer until the visitor picks light or dark. The choice stays in their own browser.
(function () {
  var root = document.documentElement, saved = null;
  try { saved = localStorage.getItem("theme"); } catch (e) { /* storage is off: follow the device */ }
  if (saved === "light" || saved === "dark") root.dataset.theme = saved; else saved = "system";
  addEventListener("DOMContentLoaded", function () {
    var box = document.createElement("fieldset");
    box.className = "theme";
    box.innerHTML = "<legend>Colours</legend>" + ["System", "Light", "Dark"].map(function (n) {
      return '<label><input type="radio" name="theme" value="' + n.toLowerCase() + '"><span>' + n + "</span></label>";
    }).join("");
    box.querySelector("[value=" + saved + "]").checked = true;
    box.addEventListener("change", function (e) {
      var t = e.target.value;
      if (t === "system") delete root.dataset.theme; else root.dataset.theme = t;
      try { if (t === "system") localStorage.removeItem("theme"); else localStorage.setItem("theme", t); } catch (e) { /* lasts for this page only */ }
    });
    document.querySelector("footer .wrap").appendChild(box);
  });
})();
