(function () {
  // language toggle (ko/en)
  var root = document.documentElement, key = "mc-lang";
  function setLang(l) {
    root.setAttribute("data-lang", l); root.lang = l;
    var b = document.getElementById("lang"); if (b) b.textContent = l === "ko" ? "English" : "한국어";
    try { localStorage.setItem(key, l); } catch (e) {}
  }
  var saved = null; try { saved = localStorage.getItem(key); } catch (e) {}
  setLang(saved === "en" || saved === "ko" ? saved : ((navigator.language || "ko").indexOf("ko") === 0 ? "ko" : "en"));
  var lb = document.getElementById("lang");
  if (lb) lb.addEventListener("click", function () { setLang(root.getAttribute("data-lang") === "ko" ? "en" : "ko"); });
})();
