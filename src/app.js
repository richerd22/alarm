(function () {
  "use strict";
  var $ = function (id) { return document.getElementById(id); };
  var all = function (sel, root) { return [].slice.call((root || document).querySelectorAll(sel)); };
  var norm = function (s) { return (s || "").normalize("NFKD").replace(/[̀-ͯ]/g, "").toLowerCase(); };
  function readJSON(id) { try { return JSON.parse($(id).textContent); } catch (e) { return null; } }
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }

  /* theme: system by default, remembered per viewer */
  var tb = $("theme-btn"), root = document.documentElement;
  function isDark() { var t = root.dataset.theme; return t ? t === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches; }
  function label() { if (tb) tb.textContent = isDark() ? "House lights" : "Lights down"; }
  if (tb) { label(); tb.addEventListener("click", function () { var n = isDark() ? "light" : "dark"; root.dataset.theme = n; store("alarm-theme", n); label(); }); }

  /* reading progress */
  var pr = $("progress");
  if (pr) window.addEventListener("scroll", function () {
    var h = document.documentElement, max = h.scrollHeight - h.clientHeight;
    pr.style.width = (max > 0 ? (h.scrollTop / max) * 100 : 0) + "%";
  }, { passive: true });

  /* footnotes: hover or focus shows the source title */
  all("sup.fn a").forEach(function (a) {
    var li = $("src-" + a.dataset.n); if (li) a.title = li.textContent.trim();
  });

  /* chip groups + search filter helper */
  function filter(input, chipsSel, items, attrS, attrK) {
    var q = $(input), k = "", chips = all(chipsSel);
    function go() {
      var t = norm(q ? q.value.trim() : ""), n = 0;
      items.forEach(function (el) {
        var m = (!t || norm(el.dataset[attrS] || el.textContent).indexOf(t) > -1) && (!k || el.dataset[attrK] === k);
        el.classList.toggle("hide", !m); if (m) n++;
      });
      return n;
    }
    chips.forEach(function (b) { b.addEventListener("click", function () { k = b.dataset[attrK]; chips.forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); }); after(go()); }); });
    var cnt = null, after = function (n) { if (cnt) cnt.textContent = n + " of " + items.length; };
    if (q) q.addEventListener("input", function () { after(go()); });
    return function (c) { cnt = c; after(go()); };
  }
  [["ci", "#cities"], ["te", "#tests"], ["co", "#codes"], ["mo", "#moments"]].forEach(function (t) {
    var rows = all("#" + t[0] + "-list tr");
    if (rows.length) filter(t[0] + "-q", t[1] + " .chips button", rows, "s", "k")($(t[0] + "-cnt"));
  });
  var gl = all("#gl-list li");
  if (gl.length) filter("gl-q", "#glossary .chips button", gl, "s", "x")(null);
  var tl = all("#tl-list li");
  if (tl.length) filter(null, "#timeline .chips button", tl, "s", "era")(null);

  /* the pull box: pull the hook and it taps its number, round by round, onto the register tape */
  var pb = $("pbox");
  if (pb) {
    var inp = $("pb-n"), hook = $("pb-pull"), marks = $("pb-marks"), read = $("pb-read"), lamp = $("pb-lamp"), ac = null, timers = [];
    var still = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    function num() { var v = (inp.value || "").replace(/\D/g, "").slice(0, 4); return v || "1212"; }
    inp.addEventListener("input", function () { inp.value = inp.value.replace(/\D/g, "").slice(0, 4); if (!hook.disabled) read.textContent = "Box " + num(); });
    function bell() {
      try {
        if (!ac) ac = new (window.AudioContext || window.webkitAudioContext)();
        var t = ac.currentTime, out = ac.createGain(); out.gain.value = .22; out.connect(ac.destination);
        [[1, 1], [2.76, .45], [5.4, .22], [8.9, .1]].forEach(function (p) {
          var o = ac.createOscillator(), g = ac.createGain();
          o.type = "sine"; o.frequency.value = 610 * p[0];
          g.gain.setValueAtTime(p[1], t); g.gain.exponentialRampToValueAtTime(.0008, t + 1.6 / p[0] + .25);
          o.connect(g); g.connect(out); o.start(t); o.stop(t + 2);
        });
      } catch (e) {}
    }
    function at(ms, fn) { timers.push(setTimeout(fn, ms)); }
    function put(tag) { marks.appendChild(document.createElement(tag)); var w = marks.scrollWidth, box = marks.parentNode.clientWidth - 24; marks.style.transform = "translate(" + Math.min(0, box - w) + "px,-50%)"; }
    hook.addEventListener("click", function () {
      var n = num(), t = 0, ROUNDS = 3;
      timers.forEach(clearTimeout); timers = [];
      marks.innerHTML = ""; marks.style.transform = "translate(0,-50%)";
      hook.disabled = true; inp.disabled = true; hook.classList.add("down");
      for (var r = 0; r < ROUNDS; r++) {
        (function (r) { at(t, function () { read.textContent = "Box " + n + " - round " + (r + 1) + " of " + ROUNDS; }); })(r);
        n.split("").forEach(function (ch, k) {
          var taps = ch === "0" ? 10 : +ch;
          for (var q = 0; q < taps; q++) {
            at(t, function () { bell(); put("i"); if (!still) { lamp.classList.add("on"); setTimeout(function () { lamp.classList.remove("on"); }, 140); } });
            t += 330;
          }
          if (k < n.length - 1) { at(t, function () { put("b"); }); t += 750; }
        });
        if (r < ROUNDS - 1) { at(t, function () { put("u"); }); t += 1500; }
      }
      at(t + 300, function () { read.textContent = "Box " + n + " - received"; hook.disabled = false; inp.disabled = false; hook.classList.remove("down"); });
    });
  }
  /* quiz */
  var qd = readJSON("quiz-data"), qz = $("quiz");
  if (qd && qz) {
    var score = 0, done = 0;
    qd.forEach(function (q, i) {
      var d = document.createElement("div"); d.className = "q";
      d.innerHTML = "<p><b>" + (i + 1) + ".</b> " + q.q.replace(/</g, "&lt;") + "</p>";
      q.options.forEach(function (o, j) {
        var b = document.createElement("button"); b.type = "button"; b.textContent = o;
        b.addEventListener("click", function () {
          if (d.dataset.done) return; d.dataset.done = 1; done++;
          if (j === q.answer) { score++; b.classList.add("right"); } else { b.classList.add("wrong"); d.querySelectorAll("button")[q.answer].classList.add("right"); }
          var w = document.createElement("p"); w.className = "why";
          w.innerHTML = q.why.replace(/</g, "&lt;") + (q.section ? ' <a href="/' + q.section + '/">Read more</a>' : "") + (done === qd.length ? " <b>Score: " + score + " of " + qd.length + ".</b>" : "");
          d.appendChild(w);
        });
        d.appendChild(b);
      });
      qz.appendChild(d);
    });
  }
})();
