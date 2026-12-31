/* Project rail, filters and project windows */
(() => {
  const rail = document.querySelector(".rail"), cards = [...rail.querySelectorAll(".card")];
  const bar = document.querySelector(".rail-bar"), steps = [...document.querySelectorAll("[data-rail]")];

  /* Cards turn slightly toward the middle, like a shelf you walk past */
  let queued = false;
  const pose = () => {
    queued = false;
    const mid = rail.scrollLeft + rail.clientWidth / 2;
    const max = rail.scrollWidth - rail.clientWidth;
    const turns = cards.map((c) => Math.max(-1, Math.min(1, (c.offsetLeft - rail.offsetLeft + c.offsetWidth / 2 - mid) / rail.clientWidth)) * -26);
    cards.forEach((c, i) => c.firstElementChild.style.setProperty("--turn", turns[i].toFixed(1) + "deg"));
    const seen = Math.min(1, rail.clientWidth / rail.scrollWidth);
    bar.style.setProperty("--p", max > 4 ? seen + (1 - seen) * (rail.scrollLeft / max) : 1);
    steps[0].disabled = rail.scrollLeft < 4; steps[1].disabled = rail.scrollLeft > max - 4;
    steps.forEach((b) => (b.style.opacity = b.disabled ? 0.4 : 1));
  };
  const ask = () => { if (!queued) { queued = true; requestAnimationFrame(pose); } };
  rail.addEventListener("scroll", ask, { passive: true });
  addEventListener("resize", ask);
  pose();

  const go = (dir) => rail.scrollBy({ left: dir * (cards[0].offsetWidth || 280) * 1.6, behavior: Site.moving() ? "smooth" : "auto" });
  steps.forEach((b) => b.addEventListener("click", () => go(+b.dataset.rail)));
  rail.addEventListener("keydown", (e) => {
    if (e.target !== rail || !/^Arrow(Left|Right)$/.test(e.key)) return;
    e.preventDefault(); go(e.key === "ArrowRight" ? 1 : -1);
  });

  /* The small bars on each tile show its place in the current list */
  const count = () => {
    const list = cards.filter((c) => !c.hidden);
    list.forEach((c, i) => c.querySelector(".ticks").replaceChildren(...list.map((_, n) => { const t = document.createElement("i"); if (n <= i) t.className = "on"; return t; })));
  };

  /* Filters: cards slide from their old place to the new one */
  const chips = [...document.querySelectorAll("[data-filter]")];
  const filter = (type) => {
    const before = new Map(cards.filter((c) => !c.hidden).map((c) => [c, c.getBoundingClientRect().left]));
    chips.forEach((c) => c.setAttribute("aria-pressed", String(c.dataset.filter === type)));
    cards.forEach((c) => (c.hidden = !!type && c.dataset.type !== type));
    count();
    rail.scrollLeft = 0;
    pose();
    if (Site.moving()) cards.filter((c) => !c.hidden).forEach((c, i) => {
      const from = before.has(c) ? `translateX(${before.get(c) - c.getBoundingClientRect().left}px)` : "translateY(60px) rotate(4deg)";
      c.animate([{ transform: from }, { transform: "none" }], { duration: 620, delay: i * 30, easing: "cubic-bezier(.2,1.1,.3,1)", fill: "backwards" });
    });
  };
  chips.forEach((c) => c.addEventListener("click", () => filter(c.dataset.filter)));

  /* A tile grows into its project window, and shrinks back on close */
  const morph = (win, tile, back) => {
    if (!tile || !Site.moving()) return null;
    const a = tile.getBoundingClientRect(), b = win.getBoundingClientRect();
    if (!a.width || a.bottom < 0 || a.top > innerHeight) return null;
    const small = { transform: `translate(${a.left + a.width / 2 - b.left - b.width / 2}px, ${a.top + a.height / 2 - b.top - b.height / 2}px) scale(${a.width / b.width}, ${a.height / b.height})`, opacity: 0.2 };
    const full = { transform: "none", opacity: 1 };
    return win.animate(back ? [full, small] : [small, full], { duration: back ? 280 : 520, easing: back ? "ease-in" : "cubic-bezier(.2,1.05,.3,1)" });
  };
  document.querySelectorAll("[data-project]").forEach((opener) => {
    opener.addEventListener("click", (e) => {
      e.preventDefault();
      const win = document.getElementById("project-" + opener.dataset.project);
      win.from = opener.querySelector(".tile") || opener;
      win.showModal();
      morph(win, win.from);
      win.querySelector(".tile").classList.add("live");
    });
  });
  document.querySelectorAll("dialog.project").forEach((win) => {
    const close = async () => {
      const move = morph(win, win.from, true);
      if (move) await move.finished.catch(() => {});
      win.close();
    };
    win.addEventListener("cancel", (e) => { e.preventDefault(); close(); });
    win.addEventListener("close", () => win.querySelector(".tile").classList.remove("live"));
    win.addEventListener("click", (e) => {
      const leave = e.target.closest("[data-close]");
      if (leave?.tagName === "A") return win.close();
      if (leave || e.target === win) close();
    });
  });
})();
