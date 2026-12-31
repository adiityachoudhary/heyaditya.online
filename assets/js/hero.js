/* First screen: stretchy name and the tilting 3D wall */
(() => {
  const stage = document.querySelector(".stage"), wall = document.querySelector(".wall");
  const hero = document.querySelector(".hero"), tiles = [...wall.querySelectorAll(".tile")];
  const letters = [...document.querySelectorAll(".name b")];
  const REST = { x: 6, y: -17 };
  let aim = { ...REST }, now = { ...REST }, pointer = null, idle = 0, box = null;

  /* Tiles fly in and lock together */
  if (Site.moving()) wall.querySelectorAll("li").forEach((li, i) => {
    const c = (i % 4) - 1.5, r = Math.floor(i / 4) - 1;
    li.animate(
      [{ transform: `translate3d(${c * 90}%, ${r * 90 - 40}%, ${240 + (i % 5) * 60}px) rotate(${c * 14}deg)`, opacity: 0 }, { opacity: 1, offset: 0.35 }, { transform: "none", opacity: 1 }],
      { duration: 1100, delay: 60 + i * 45, easing: "cubic-bezier(.2,1.15,.35,1)", fill: "backwards" });
  });

  hero.addEventListener("pointermove", (e) => {
    if (e.pointerType === "touch") return;
    pointer = { x: e.clientX, y: e.clientY };
    const r = hero.getBoundingClientRect();
    aim = { x: 6 - ((e.clientY - r.top) / r.height - 0.5) * 22, y: -17 + ((e.clientX - r.left) / r.width - 0.5) * 30 };
    idle = 0;
  }, { passive: true });
  hero.addEventListener("pointerleave", () => { pointer = null; });

  /* Letter positions are measured once, so stretching never causes a jumpy loop */
  const measure = () => { box = letters.map((l) => { const r = l.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + scrollY + r.height / 2 }; }); };
  document.fonts.ready.then(measure);
  addEventListener("resize", measure);
  const stretch = letters.map(() => 0);

  Site.loop(hero, (dt, t) => {
    idle += dt;
    if (!pointer || idle > 5) aim = { x: 6 + Math.sin(t * 0.7) * 5, y: -17 + Math.sin(t * 0.45) * 9 };
    const k = 1 - Math.exp(-dt * 6);
    now.x += (aim.x - now.x) * k; now.y += (aim.y - now.y) * k;
    wall.style.setProperty("--rx", now.x.toFixed(2) + "deg");
    wall.style.setProperty("--ry", now.y.toFixed(2) + "deg");
    if (!box) return;
    letters.forEach((l, i) => {
      const near = pointer && idle < 5
        ? Math.max(0, 1 - Math.hypot(pointer.x - box[i].x, (pointer.y + scrollY - box[i].y) * 1.3) / 190)
        : Math.max(0, Math.sin(t * 1.5 - i * 0.5)) ** 6 * 0.7;
      stretch[i] += (near - stretch[i]) * k;
      l.style.fontVariationSettings = `"wdth" ${(92 + stretch[i] * 33).toFixed(1)}, "wght" ${(760 + stretch[i] * 140).toFixed(0)}`;
    });
  });

  /* When nobody is touching the wall, tiles take turns waking up */
  let auto = null, last = -1;
  setInterval(() => {
    auto?.classList.remove("live"); auto = null;
    const r = stage.getBoundingClientRect();
    if (!Site.moving() || document.hidden || r.bottom < 80 || r.top > innerHeight || wall.querySelector(".live")) return;
    let i; do i = Math.floor(Math.random() * tiles.length); while (i === last);
    last = i; auto = tiles[i]; auto.classList.add("live");
  }, 1900);
})();
