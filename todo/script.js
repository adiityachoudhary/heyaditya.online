/* To-do list. Uses the same saved data as the earlier version, so old lists still load. */
(() => {
  const form = document.getElementById("form"), input = document.getElementById("input"), list = document.getElementById("todos");
  const empty = document.getElementById("empty"), live = document.getElementById("live"), show = [...document.querySelectorAll("[data-show]")];
  let view = "all", tasks = [];
  try { const saved = JSON.parse(localStorage.getItem("todos")); if (Array.isArray(saved)) tasks = saved; } catch { /* start fresh */ }
  const save = () => { try { localStorage.setItem("todos", JSON.stringify(tasks)); } catch { /* private mode */ } };

  const draw = () => {
    const visible = tasks.filter((t) => view === "all" || (view === "done") === !!t.completed);
    list.replaceChildren(...visible.map((t) => {
      const li = document.createElement("li"), label = document.createElement("label"), box = document.createElement("input"), text = document.createElement("span"), x = document.createElement("button");
      box.type = "checkbox"; box.checked = !!t.completed; text.textContent = t.text;
      box.addEventListener("change", () => { t.completed = box.checked; save(); if (view !== "all") draw(); });
      x.type = "button"; x.className = "icon-btn"; x.textContent = "\u00D7"; x.style.fontSize = "24px"; x.setAttribute("aria-label", "Delete " + t.text);
      x.addEventListener("click", () => { tasks = tasks.filter((o) => o !== t); save(); draw(); live.textContent = "Deleted"; input.focus(); });
      label.append(box, text); li.append(label, x);
      return li;
    }));
    empty.hidden = visible.length > 0;
    empty.textContent = tasks.length ? "Nothing to show in this view." : "Nothing here yet. Add your first task above.";
  };
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const text = input.value.trim();
    if (!text) return;
    tasks.push({ text, completed: false }); input.value = ""; view = view === "done" ? "all" : view;
    show.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.show === view)));
    save(); draw(); live.textContent = "Added " + text;
  });
  show.forEach((b) => b.addEventListener("click", () => { view = b.dataset.show; show.forEach((o) => o.setAttribute("aria-pressed", String(o === b))); draw(); }));
  document.getElementById("clear").addEventListener("click", () => { tasks = tasks.filter((t) => !t.completed); save(); draw(); });
  draw();
})();
