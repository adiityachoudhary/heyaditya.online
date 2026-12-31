/* The customer journey as a glass pipe with a leak you can seal */
(() => {
  const flow = document.querySelector(".flow"), canvas = flow.querySelector("canvas"), g = canvas.getContext("2d");
  const nodes = [...flow.querySelectorAll("li")], tabs = [...document.querySelectorAll(".say")], seal = document.getElementById("seal");
  const AT = nodes.map((n) => parseFloat(n.style.getPropertyValue("--at"))), PIPE = 88;
  let w = 0, h = 0, leak = +tabs[0].dataset.leak, sealed = false, drops = [], owed = 0;

  const size = () => {
    const r = Math.min(devicePixelRatio || 1, 2);
    w = flow.clientWidth; h = flow.clientHeight;
    canvas.width = w * r; canvas.height = h * r;
    g.setTransform(r, 0, 0, r, 0, 0);
    draw();
  };
  const step = (dt) => {
    owed += dt * (w < 500 ? 24 : 42);
    while (owed > 1) { owed--; drops.push({ x: -10, y: (Math.random() - 0.5) * 22, v: w * (0.15 + Math.random() * 0.07), r: 2.4 + Math.random() * 3, wet: Math.random(), vy: 0, fall: false, past: false, bounce: 0 }); }
    const hole = AT[leak] * w;
    for (const d of drops) {
      if (!d.fall) {
        d.x += d.v * dt;
        if (!d.past && d.x > hole) { d.past = true; if (d.wet < (sealed ? 0.12 : 0.84)) { d.fall = true; d.v = (Math.random() - 0.4) * 60; d.vy = 20; } }
      } else {
        d.vy += 420 * dt; d.y += d.vy * dt; d.x += d.v * dt;
        const floor = h - PIPE - 14 - d.r;
        if (d.y > floor) { d.y = floor; d.vy *= -0.38; d.v *= 0.7; d.bounce += dt + 0.12; }
      }
    }
    drops = drops.filter((d) => d.x < w + 12 && d.bounce < 1.3);
  };
  const draw = () => {
    g.clearRect(0, 0, w, h);
    const tube = (width, style) => { g.lineWidth = width; g.strokeStyle = style; g.lineCap = "round"; g.beginPath(); g.moveTo(-30, PIPE); g.lineTo(w + 30, PIPE); g.stroke(); };
    tube(38, "rgba(255,255,255,.17)"); tube(32, "rgba(50,4,28,.3)");
    for (const d of drops) {
      const y = PIPE + d.y;
      g.globalAlpha = Math.max(0, 1 - d.bounce / 1.3);
      g.fillStyle = d.fall ? "#ff9a80" : d.past ? "#a8f0cb" : "#fff4dc";
      g.beginPath(); g.arc(d.x, y, d.r, 0, 7); g.fill();
    }
    g.globalAlpha = 1;
    g.fillStyle = "rgba(255,255,255,.2)"; g.fillRect(0, PIPE - 13, w, 3);
  };
  const settle = () => { drops = []; for (let i = 0; i < 420; i++) step(1 / 60); draw(); };

  const show = () => {
    nodes.forEach((n, i) => { n.classList.toggle("leak", i === leak && !sealed); n.classList.toggle("sealed", i === leak && sealed); });
    seal.textContent = sealed ? seal.dataset.unfix : seal.dataset.fix;
    if (!Site.moving()) settle();
  };
  const pick = (tab, focus) => {
    tabs.forEach((t) => {
      const on = t === tab;
      t.setAttribute("aria-selected", String(on)); t.tabIndex = on ? 0 : -1;
      document.getElementById(t.getAttribute("aria-controls")).hidden = !on;
    });
    if (focus) tab.focus();
    const next = +tab.dataset.leak;
    drops.forEach((d) => { if (!d.fall) d.past = d.x > AT[next] * w; });
    leak = next; sealed = false; show();
    const panel = document.getElementById(tab.getAttribute("aria-controls"));
    if (Site.moving()) [...panel.children].forEach((c, i) => c.animate([{ transform: "translateY(18px)", opacity: 0.2 }, { transform: "none", opacity: 1 }], { duration: 420, delay: i * 70, easing: "cubic-bezier(.2,.9,.3,1)", fill: "backwards" }));
  };
  tabs.forEach((t, i) => {
    t.addEventListener("click", () => pick(t));
    t.addEventListener("keydown", (e) => {
      const to = { ArrowDown: i + 1, ArrowRight: i + 1, ArrowUp: i - 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
      if (to === undefined) return;
      e.preventDefault(); pick(tabs[(to + tabs.length) % tabs.length], true);
    });
  });
  seal.addEventListener("click", () => { sealed = !sealed; show(); });
  document.getElementById("sounds").addEventListener("click", () => {
    const more = document.getElementById("more"), tab = tabs.find((t) => t.getAttribute("aria-selected") === "true");
    more.value = `What we are seeing: ${tab.textContent.toLowerCase()}.`;
    more.dispatchEvent(new Event("input", { bubbles: true }));
  });

  new ResizeObserver(size).observe(flow);
  size(); settle(); show();
  Site.loop(flow, (dt) => { step(dt); draw(); });
})();
