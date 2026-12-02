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

  /* ---------- Living record: hunts.json drives the numbers band
     (home) and the trophy wall (huntress). Static HTML carries the
     same values as a fallback; a failed fetch changes nothing. --- */
  var band = document.getElementById("numbersBand");
  var log = document.getElementById("huntLog");
  if (band || log) {
    fetch("hunts.json", { cache: "no-cache" })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (data) {
        if (!data) return;
        if (band && Array.isArray(data.numbers)) {
          band.innerHTML = "";
          data.numbers.forEach(function (n, i) {
            var cell = document.createElement("div");
            cell.className = "stat reveal in";
            cell.setAttribute("role", "listitem");
            if (i) cell.style.setProperty("--d", (i * 0.08).toFixed(2) + "s");
            var b = document.createElement("b"); b.textContent = n.value;
            var s = document.createElement("span"); s.textContent = n.label;
            cell.appendChild(b); cell.appendChild(s);
            band.appendChild(cell);
          });
        }
        if (log && Array.isArray(data.hunts)) {
          log.innerHTML = "";
          data.hunts.forEach(function (h) {
            var art = document.createElement("article");
            art.className = "hunt-entry reveal in tone-" + (h.tone || "landed");
            var head = document.createElement("div");
            head.className = "hunt-head";
            var when = document.createElement("span");
            when.className = "hunt-date"; when.textContent = h.date;
            var chip = document.createElement("span");
            chip.className = "chip"; chip.textContent = h.status;
            head.appendChild(when); head.appendChild(chip);
            var title = document.createElement("h3"); title.textContent = h.title;
            var body = document.createElement("p"); body.textContent = h.detail;
            art.appendChild(head); art.appendChild(title); art.appendChild(body);
            if (Array.isArray(h.lines) && h.lines.length) {
              var pre = document.createElement("pre");
              pre.className = "hunt-lines";
              pre.textContent = h.lines.join("\n");
              art.appendChild(pre);
            }
            log.appendChild(art);
          });
        }
      })
      .catch(function () { /* fallback content already on the page */ });
  }

  /* ---------- Lightbox (huntress gallery) ---------- */
  var lb = document.getElementById("lightbox");
  var triggers = Array.prototype.slice.call(document.querySelectorAll("[data-lightbox]"));
  if (lb && triggers.length) {
    var lbImg = document.getElementById("lbImg");
    var lbCap = document.getElementById("lbCaption");
    var lbClose = document.getElementById("lbClose");
    var lbPrev = document.getElementById("lbPrev");
    var lbNext = document.getElementById("lbNext");
    var cur = 0, lastFocus = null;
    function show(i) {
      cur = (i + triggers.length) % triggers.length;
      var img = triggers[cur].querySelector("img");
      lbImg.src = triggers[cur].getAttribute("data-lightbox");
      lbImg.alt = img ? img.alt : "";
      lbCap.textContent = triggers[cur].getAttribute("data-caption") || (img ? img.alt : "");
    }
    function open(i) {
      lastFocus = document.activeElement;
      show(i);
      lb.hidden = false;
      document.body.style.overflow = "hidden";
      lbClose.focus();
    }
    function close() {
      lb.hidden = true;
      document.body.style.overflow = "";
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    }
    triggers.forEach(function (t, i) {
      t.addEventListener("click", function () { open(i); });
    });
    lbClose.addEventListener("click", close);
    lbPrev.addEventListener("click", function () { show(cur - 1); });
    lbNext.addEventListener("click", function () { show(cur + 1); });
    lb.addEventListener("click", function (e) { if (e.target === lb) close(); });
    document.addEventListener("keydown", function (e) {
      if (lb.hidden) return;
      if (e.key === "Escape") close();
      else if (e.key === "ArrowLeft") show(cur - 1);
      else if (e.key === "ArrowRight") show(cur + 1);
    });
  }
})();
