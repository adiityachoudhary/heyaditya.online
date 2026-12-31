/* Timeline that fills as you scroll, and the toolkit you can throw */
(() => {
  const trail = document.querySelector(".trail");
  let queued = false;
  const fill = () => {
    queued = false;
    const r = trail.getBoundingClientRect();
    trail.style.setProperty("--grow", Site.moving() ? Math.max(0, Math.min(1, (innerHeight * 0.72 - r.top) / r.height)).toFixed(3) : 1);
  };
  addEventListener("scroll", () => { if (!queued) { queued = true; requestAnimationFrame(fill); } }, { passive: true });
  Site.onMotion(fill); fill();

  const jar = document.querySelector(".jar"), shake = document.getElementById("shake"), items = [...jar.querySelectorAll("li")];
  let engine = null, bodies = [], walls = [];

  const build = () => {
    const { Engine, Bodies, Composite, Constraint, Body } = Matter;
    const sizes = items.map((el) => [el.offsetWidth, el.offsetHeight]);
    jar.classList.add("on");
    engine = Engine.create({ gravity: { y: 1.1 } });
    const fence = () => {
      Composite.remove(engine.world, walls);
      const w = jar.clientWidth, h = jar.clientHeight, o = { isStatic: true, friction: 0.4 };
      walls = [Bodies.rectangle(w / 2, h + 50, w + 400, 100, o), Bodies.rectangle(-50, h / 2 - 1000, 100, h + 2400, o), Bodies.rectangle(w + 50, h / 2 - 1000, 100, h + 2400, o)];
      Composite.add(engine.world, walls);
      bodies.forEach((b) => { if (b.position.x > w - 30) Body.setPosition(b, { x: w - 90, y: b.position.y }); });
    };
    bodies = items.map((el, i) => {
      const [w, h] = sizes[i];
      return Bodies.rectangle(80 + ((i * 197) % Math.max(60, jar.clientWidth - 160)), -60 - i * 62, w, h, { chamfer: { radius: h / 2 - 1 }, restitution: 0.42, friction: 0.25, frictionAir: 0.012, angle: ((i % 5) - 2) * 0.16 });
    });
    Composite.add(engine.world, bodies);
    fence();
    new ResizeObserver(fence).observe(jar);

    items.forEach((el, i) => {
      el.addEventListener("pointerdown", (e) => {
        if (!Site.moving()) return;
        const r = jar.getBoundingClientRect(), at = { x: e.clientX - r.left, y: e.clientY - r.top }, b = bodies[i];
        const c = Math.cos(-b.angle), s = Math.sin(-b.angle), dx = at.x - b.position.x, dy = at.y - b.position.y;
        const hold = Constraint.create({ pointA: at, bodyB: b, pointB: Matter.Vector.rotate({ x: dx * c - dy * s, y: dx * s + dy * c }, b.angle), stiffness: 0.12, damping: 0.1, length: 0 });
        Composite.add(engine.world, hold);
        el.setPointerCapture(e.pointerId);
        const move = (m) => { const q = jar.getBoundingClientRect(); hold.pointA = { x: m.clientX - q.left, y: m.clientY - q.top }; };
        const drop = () => { Composite.remove(engine.world, hold); el.removeEventListener("pointermove", move); };
        el.addEventListener("pointermove", move);
        el.addEventListener("pointerup", drop, { once: true }); el.addEventListener("pointercancel", drop, { once: true });
      });
    });
    shake.hidden = false;
    shake.addEventListener("click", () => bodies.forEach((b) => { Body.setVelocity(b, { x: (Math.random() - 0.5) * 26, y: -9 - Math.random() * 13 }); Body.setAngularVelocity(b, (Math.random() - 0.5) * 0.3); }));

    let spare = 0;
    Site.loop(jar, (dt) => {
      spare += dt * 1000;
      while (spare > 16) { Engine.update(engine, 16.6); spare -= 16.6; }
      bodies.forEach((b, i) => { items[i].style.transform = `translate(${(b.position.x - sizes[i][0] / 2).toFixed(1)}px, ${(b.position.y - sizes[i][1] / 2).toFixed(1)}px) rotate(${b.angle.toFixed(3)}rad)`; });
    });
  };

  /* The physics library loads only when the jar is reached. Without it, the list simply stays a list. */
  const wait = new IntersectionObserver(([e]) => {
    if (!e.isIntersecting || !Site.moving()) return;
    wait.disconnect();
    const s = document.createElement("script");
    s.src = "assets/vendor/matter.min.js";
    s.onload = () => document.fonts.ready.then(build);
    document.head.append(s);
  }, { rootMargin: "-80px" });
  wait.observe(jar);
  Site.onMotion(() => { if (!engine) { wait.disconnect(); wait.observe(jar); } });
})();
