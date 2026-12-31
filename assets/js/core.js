/* Shared helpers: motion setting, menu, background mood, light on glass */
(() => {
  const root = document.documentElement;
  const read = () => { try { return localStorage.getItem("motion"); } catch { return null; } };
  const save = (v) => { try { localStorage.setItem("motion", v); } catch { /* private mode */ } };
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  root.dataset.motion = read() || (calm ? "off" : "on");

  const Site = (window.Site = {
    moving: () => root.dataset.motion === "on",
    onMotion: (fn) => addEventListener("site:motion", fn),
    /* Runs fn(dt) every frame, only while el is on screen and motion is on */
    loop(el, fn) {
      let id = 0, last = 0, seen = false;
      const tick = (t) => { const dt = Math.min((t - last) / 1000, 0.05); last = t; fn(dt, t / 1000); id = requestAnimationFrame(tick); };
      const sync = () => {
        const run = seen && Site.moving() && !document.hidden;
        if (run && !id) { last = performance.now(); id = requestAnimationFrame(tick); }
        if (!run && id) { cancelAnimationFrame(id); id = 0; }
      };
      new IntersectionObserver(([e]) => { seen = e.isIntersecting; sync(); }, { rootMargin: "80px" }).observe(el);
      document.addEventListener("visibilitychange", sync);
      Site.onMotion(sync);
    },
  });

  addEventListener("DOMContentLoaded", () => {
    /* Pause button */
    const button = document.getElementById("motion");
    const label = () => {
      button.setAttribute("aria-pressed", String(!Site.moving()));
      button.title = Site.moving() ? "Pause animations" : "Play animations";
    };
    label();
    button.addEventListener("click", () => {
      root.dataset.motion = Site.moving() ? "off" : "on";
      save(root.dataset.motion);
      label();
      dispatchEvent(new Event("site:motion"));
    });

    /* Background mood and the menu highlight follow the section in view */
    const links = [...document.querySelectorAll(".nav-links a")];
    const pill = document.querySelector(".nav-pill");
    let current = null;
    const mark = (link) => {
      pill.style.opacity = link ? 1 : 0;
      if (link) { pill.style.width = link.offsetWidth + "px"; pill.style.transform = `translateX(${link.offsetLeft}px)`; }
    };
    const sections = [...document.querySelectorAll("[data-mood]")];
    const spy = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        root.dataset.mood = e.target.dataset.mood;
        current = links.find((a) => a.hash === "#" + e.target.id) || null;
        links.forEach((a) => (a === current ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current")));
        mark(current);
      }
    }, { rootMargin: "-50% 0px -50% 0px" });
    sections.forEach((s) => spy.observe(s));
    links.forEach((a) => { a.addEventListener("pointerenter", () => mark(a)); a.addEventListener("pointerleave", () => mark(current)); });
    addEventListener("resize", () => mark(current));

    /* The rim of each glass panel catches the light nearest the pointer */
    const panels = [...document.querySelectorAll(".glass")];
    let px = 0, py = 0, queued = false;
    if (matchMedia("(hover: hover)").matches) addEventListener("pointermove", (e) => {
      px = e.clientX; py = e.clientY;
      if (queued) return;
      queued = true;
      requestAnimationFrame(() => {
        queued = false;
        const near = panels.map((p) => [p, p.getBoundingClientRect()]).filter(([, r]) => r.width && r.bottom > -100 && r.top < innerHeight + 100);
        for (const [p, r] of near) { p.style.setProperty("--mx", px - r.left + "px"); p.style.setProperty("--my", py - r.top + "px"); }
      });
    }, { passive: true });

    /* Tiles wake on hover and focus, anywhere on the page */
    document.querySelectorAll(".wall .tile, .card-in").forEach((el) => {
      const on = () => el.classList.add("live"), off = () => el.classList.remove("live");
      const area = el.closest(".wall li") || el; // stays put while the tile lifts, so hover never flickers
      area.addEventListener("pointerenter", on); area.addEventListener("pointerleave", off);
      el.addEventListener("focus", on); el.addEventListener("blur", off);
    });
  });
})();
