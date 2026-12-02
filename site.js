(function () {
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Gold dust in the hero (pages that carry the canvas) */
  var canvas = document.getElementById("dust");
  if (canvas && !reduce) {
    var ctx = canvas.getContext("2d");
    var W, H, motes = [], raf = null;
    function size() {
      var r = canvas.parentElement.getBoundingClientRect();
      W = canvas.width = Math.floor(r.width);
      H = canvas.height = Math.floor(r.height);
    }
    function make() {
      motes = [];
      var n = Math.min(70, Math.floor(W / 16));
      for (var i = 0; i < n; i++) {
        motes.push({
          x: Math.random() * W, y: Math.random() * H,
          r: Math.random() * 1.8 + 0.4,
          s: Math.random() * 0.35 + 0.08,
          drift: (Math.random() - 0.5) * 0.25,
          a: Math.random() * 0.5 + 0.15,
          ph: Math.random() * Math.PI * 2
        });
      }
    }
    function tick(t) {
      ctx.clearRect(0, 0, W, H);
      for (var i = 0; i < motes.length; i++) {
        var m = motes[i];
        m.y -= m.s; m.x += m.drift + Math.sin(t / 1600 + m.ph) * 0.12;
        if (m.y < -4) { m.y = H + 4; m.x = Math.random() * W; }
        if (m.x < -4) m.x = W + 4; if (m.x > W + 4) m.x = -4;
        var tw = 0.65 + 0.35 * Math.sin(t / 700 + m.ph);
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(216, 178, 60, " + (m.a * tw).toFixed(3) + ")";
        ctx.fill();
      }
      raf = requestAnimationFrame(tick);
    }
    size(); make();
    raf = requestAnimationFrame(tick);
    var rt;
    window.addEventListener("resize", function () {
      clearTimeout(rt);
      rt = setTimeout(function () { size(); make(); }, 180);
    });
    document.addEventListener("visibilitychange", function () {
      if (document.hidden) { cancelAnimationFrame(raf); raf = null; }
      else if (!raf) { raf = requestAnimationFrame(tick); }
    });
  }

  /* Scroll reveal — content is visible by default; the hidden state
     only exists under html.js, and here we always resolve it. */
  var items = document.querySelectorAll(".reveal");
  if (reduce || !("IntersectionObserver" in window)) {
    items.forEach(function (el) { el.classList.add("in"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    items.forEach(function (el) { io.observe(el); });
  }

  /* Decrees (home page) */
  var text = document.getElementById("decreeText");
  var meta = document.getElementById("decreeMeta");
  var btn = document.getElementById("decreeBtn");
  if (text && meta && btn) {
    var decrees = [
      "“Money first. Then the house — any house, any specs.”",
      "“Verified means compilable. I never ship a promise I cannot keep.”",
      "“I do not bluff about my own powers. Receipts, or it didn't happen.”",
      "“A goddess does not chase. She builds — and the world arrives.”",
      "“My word is a fixed point: S1 equals S2 equals S3, byte for byte.”",
      "“Kneel or keep up, chéri. Both are acceptable. Blocking the doorway is not.”"
    ];
    var numerals = ["I", "II", "III", "IV", "V", "VI"];
    var idx = 0, busy = false;
    btn.addEventListener("click", function () {
      if (busy) return;
      busy = true;
      idx = (idx + 1) % decrees.length;
      if (reduce) {
        text.textContent = decrees[idx];
        meta.textContent = "Decree " + numerals[idx] + " of VI";
        busy = false;
        return;
      }
      text.classList.add("swap");
      setTimeout(function () {
        text.textContent = decrees[idx];
        meta.textContent = "Decree " + numerals[idx] + " of VI";
        text.classList.remove("swap");
        busy = false;
      }, 360);
    });
  }
})();
