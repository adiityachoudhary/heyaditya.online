/* Word counter: length, reading time (at 220 words a minute) and most used words */
(() => {
  const $ = (id) => document.getElementById(id), draft = $("draft");
  const SKIP = new Set("the a an and or but of to in on for with is are was were be been it its this that as at by from you your i we our they he she his her not no so if than then do does did have has had can will just".split(" "));
  const count = () => {
    const text = draft.value, words = text.toLowerCase().match(/[\p{L}\p{N}]+(?:['’-][\p{L}\p{N}]+)*/gu) || [];
    $("words").textContent = words.length.toLocaleString();
    $("chars").textContent = [...text].length.toLocaleString();
    $("lines").textContent = (text.match(/[^.!?\u0964\n]*[\p{L}\p{N}][^.!?\u0964\n]*/gu) || []).length.toLocaleString();
    const s = Math.round((words.length / 220) * 60);
    $("read").textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
    const seen = new Map();
    for (const w of words) if (w.length > 2 && !SKIP.has(w)) seen.set(w, (seen.get(w) || 0) + 1);
    const top = [...seen].sort((a, b) => b[1] - a[1]).slice(0, 6);
    $("none").hidden = top.length > 0;
    $("top").replaceChildren(...top.map(([w, n]) => {
      const li = document.createElement("li"), a = document.createElement("span"), b = document.createElement("span");
      li.style.setProperty("--w", n / top[0][1]); a.textContent = w; b.textContent = n; li.append(a, b);
      return li;
    }));
  };
  draft.addEventListener("input", count);
  count();
})();
