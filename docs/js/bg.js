/* Sfondo: rete di particelle che reagisce al mouse/touch. Si ferma con la scheda in background. */
(() => {
  const c = document.getElementById("bg");
  if (!c) return;
  const ctx = c.getContext("2d");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  const root = document.documentElement;
  let w = 0, h = 0, dpr = 1, pts = [], raf = 0, color = "200,245,66";
  const mouse = { x: -9999, y: -9999 };

  function readColor() {
    const v = getComputedStyle(root).getPropertyValue("--acc").trim();
    const m = /^#([0-9a-f]{6})$/i.exec(v);
    if (m) { const n = parseInt(m[1], 16); color = `${n >> 16},${(n >> 8) & 255},${n & 255}`; }
  }

  function resize() {
    dpr = Math.min(devicePixelRatio || 1, 2);
    w = innerWidth; h = innerHeight;
    c.width = w * dpr; c.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.min(90, Math.round((w * h) / 17000));
    pts = Array.from({ length: n }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35
    }));
    if (reduce.matches) draw(false);
  }

  function draw(move = true) {
    ctx.clearRect(0, 0, w, h);
    const link = 130;
    for (let i = 0; i < pts.length; i++) {
      const p = pts[i];
      if (move) {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
        const dx = p.x - mouse.x, dy = p.y - mouse.y, d = Math.hypot(dx, dy);
        if (d < 120 && d > 0) { p.x += (dx / d) * 1.2; p.y += (dy / d) * 1.2; }
      }
      ctx.fillStyle = `rgba(${color},.8)`;
      ctx.beginPath(); ctx.arc(p.x, p.y, 1.6, 0, 6.2832); ctx.fill();
      for (let j = i + 1; j < pts.length; j++) {
        const q = pts[j], d = Math.hypot(p.x - q.x, p.y - q.y);
        if (d < link) {
          ctx.strokeStyle = `rgba(${color},${(1 - d / link) * .35})`;
          ctx.lineWidth = 1;
          ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
        }
      }
      const md = Math.hypot(p.x - mouse.x, p.y - mouse.y);
      if (md < 170) {
        ctx.strokeStyle = `rgba(${color},${(1 - md / 170) * .6})`;
        ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke();
      }
    }
  }

  function loop() { draw(); raf = requestAnimationFrame(loop); }
  function start() { if (!raf && !reduce.matches) loop(); }
  function stop() { cancelAnimationFrame(raf); raf = 0; }

  addEventListener("resize", () => { resize(); });
  addEventListener("pointermove", (e) => { mouse.x = e.clientX; mouse.y = e.clientY; }, { passive: true });
  addEventListener("pointerleave", () => { mouse.x = mouse.y = -9999; });
  document.addEventListener("visibilitychange", () => (document.hidden ? stop() : start()));
  new MutationObserver(() => { readColor(); if (reduce.matches) draw(false); })
    .observe(root, { attributes: true, attributeFilter: ["data-theme"] });
  reduce.addEventListener?.("change", () => { stop(); start(); });

  readColor(); resize(); start();
})();
