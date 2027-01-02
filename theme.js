// The site is dark unless the visitor picks light, or asks it to follow their phone or computer. The choice stays in their own browser.
(function () {
  var root = document.documentElement, light = matchMedia("(prefers-color-scheme:light)"), pick = "dark";
  try { pick = localStorage.getItem("theme") || "dark"; } catch (e) { /* storage is off: stay dark */ }
  if (!/^(system|light|dark)$/.test(pick)) pick = "dark";
  function show() {
    var on = pick === "light" || (pick === "system" && light.matches);
    root.dataset.theme = on ? "light" : "dark";
    var bar = document.querySelector("meta[name=theme-color]");
    if (bar) bar.content = on ? "#ffffff" : "#090b0e";
  }
  show();
  light.addEventListener("change", show);
  addEventListener("DOMContentLoaded", function () {
    var box = document.createElement("fieldset");
    box.className = "theme";
    box.innerHTML = "<legend>Colours</legend>" + ["System", "Light", "Dark"].map(function (n) {
      return '<label><input type="radio" name="theme" value="' + n.toLowerCase() + '"><span>' + n + "</span></label>";
    }).join("");
    box.querySelector("[value=" + pick + "]").checked = true;
    box.addEventListener("change", function (e) {
      pick = e.target.value;
      show();
      try { localStorage.setItem("theme", pick); } catch (e) { /* lasts for this page only */ }
    });
    document.querySelector("footer .end").appendChild(box);
  });
})();
