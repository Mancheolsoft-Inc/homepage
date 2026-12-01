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

  // idle counter
  var num = document.getElementById("gold"), rateEl = document.getElementById("rate"), tap = document.getElementById("tap");
  if (!num) return;
  var gold = 12480, rate = 7, reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  function fmt(n) { return Math.floor(n).toLocaleString("en-US"); }
  function draw() { num.textContent = fmt(gold); rateEl.textContent = "+" + fmt(rate * 10) + " / sec"; }
  draw();
  setInterval(function () { gold += rate * (reduce ? 10 : 1); draw(); }, reduce ? 1000 : 100);
  if (tap) tap.addEventListener("click", function () { gold += rate * 20; rate = Math.ceil(rate * 1.15); draw(); });
})();
