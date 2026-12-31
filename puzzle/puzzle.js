/* Sliding puzzle. To use your own picture, change PICTURE to its address, such as url("photo.jpg") */
(() => {
  const PICTURE = `url("picture.svg")`;
  const box = document.getElementById("fifteen"), moves = document.getElementById("moves"), time = document.getElementById("time"), say = document.getElementById("say");
  const HELP = say.textContent;
  let spots, count, began, won; // spots[place] = piece, 15 is the gap

  const pieces = Array.from({ length: 15 }, (_, i) => {
    const el = document.createElement("button");
    el.type = "button"; el.className = "piece"; el.setAttribute("aria-label", "Piece " + (i + 1));
    el.style.backgroundImage = PICTURE;
    el.style.backgroundPosition = `${((i % 4) / 3) * 100}% ${(Math.floor(i / 4) / 3) * 100}%`;
    const n = document.createElement("span"); n.textContent = i + 1; el.append(n);
    el.addEventListener("click", () => slide(spots.indexOf(i)));
    box.append(el);
    return el;
  });
  const beside = (a, b) => (Math.abs(a - b) === 4) || (Math.abs(a - b) === 1 && a >> 2 === b >> 2);
  const swap = (a) => { const g = spots.indexOf(15); spots[g] = spots[a]; spots[a] = 15; };
  const place = () => spots.forEach((p, at) => { if (p < 15) pieces[p].style.transform = `translate(${(at % 4) * 100}%, ${(at >> 2) * 100}%)`; });
  const clock = () => { const s = began ? Math.floor((Date.now() - began) / 1000) : 0; time.textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`; };

  function slide(at) {
    const gap = spots.indexOf(15);
    if (won || at < 0 || at > 15 || !beside(at, gap)) return;
    if (!began) began = Date.now();
    swap(at); place(); moves.textContent = ++count;
    if (spots.every((p, i) => p === i)) { won = true; clock(); box.classList.add("won"); say.textContent = `Solved in ${count} moves. Nicely done.`; }
  }
  const mix = () => {
    spots = Array.from({ length: 16 }, (_, i) => i);
    for (let n = 0, prev = -1; n < 220;) { const g = spots.indexOf(15), near = [g - 4, g + 4, g - 1, g + 1].filter((a) => a >= 0 && a < 16 && a !== prev && beside(a, g)); prev = g; swap(near[Math.floor(Math.random() * near.length)]); n++; }
    count = 0; began = 0; won = false; moves.textContent = 0; say.textContent = HELP; box.classList.remove("won"); clock(); place();
  };
  addEventListener("keydown", (e) => {
    const g = spots.indexOf(15), from = { ArrowLeft: g + 1, ArrowRight: g - 1, ArrowUp: g + 4, ArrowDown: g - 4 }[e.key];
    if (from === undefined) return;
    e.preventDefault(); slide(from);
  });
  setInterval(() => { if (began && !won) clock(); }, 500);
  document.getElementById("mix").addEventListener("click", mix);
  mix();
})();
