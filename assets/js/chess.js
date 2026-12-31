/* Two-player chess. Pieces are letters: capitals are white, small letters are black. */
(() => {
  const START = "rnbqkbnrpppppppp" + ".".repeat(32) + "PPPPPPPPRNBQKBNR";
  const GLYPH = { k: "\u265A", q: "\u265B", r: "\u265C", b: "\u265D", n: "\u265E", p: "\u265F" };
  const NAME = { k: "king", q: "queen", r: "rook", b: "bishop", n: "knight", p: "pawn" };
  const LINES = { r: [[1, 0], [-1, 0], [0, 1], [0, -1]], b: [[1, 1], [1, -1], [-1, 1], [-1, -1]] };
  LINES.q = LINES.k = [...LINES.r, ...LINES.b];
  LINES.n = [[1, 2], [2, 1], [-1, 2], [-2, 1], [1, -2], [2, -1], [-1, -2], [-2, -1]];
  const board = document.getElementById("board"), status = document.getElementById("status");
  let cells, white, picked, last, history, options;

  const side = (p) => (p === "." ? null : p === p.toUpperCase());
  const reach = (b, i) => {
    const p = b[i], me = side(p), kind = p.toLowerCase(), x = i % 8, y = i >> 3, out = [];
    const at = (cx, cy) => (cx < 0 || cx > 7 || cy < 0 || cy > 7 ? null : b[cy * 8 + cx]);
    if (kind === "p") {
      const d = me ? -1 : 1;
      if (at(x, y + d) === ".") { out.push(i + d * 8); if (y === (me ? 6 : 1) && at(x, y + 2 * d) === ".") out.push(i + d * 16); }
      for (const s of [-1, 1]) { const t = at(x + s, y + d); if (t && t !== "." && side(t) !== me) out.push(i + d * 8 + s); }
      return out;
    }
    for (const [dx, dy] of LINES[kind]) {
      for (let n = 1; n < 8; n++) {
        const t = at(x + dx * n, y + dy * n);
        if (t === null || (t !== "." && side(t) === me)) break;
        out.push((y + dy * n) * 8 + x + dx * n);
        if (t !== "." || kind === "k" || kind === "n") break;
      }
    }
    return out;
  };
  const move = (b, a, z) => { const n = [...b]; n[z] = n[a]; n[a] = "."; if (n[z] === "P" && z < 8) n[z] = "Q"; if (n[z] === "p" && z > 55) n[z] = "q"; return n; };
  const inCheck = (b, me) => { const k = b.indexOf(me ? "K" : "k"); return b.some((p, i) => p !== "." && side(p) !== me && reach(b, i).includes(k)); };
  const legal = (b, i) => reach(b, i).filter((z) => !inCheck(move(b, i, z), side(b[i])));

  const draw = () => {
    const check = inCheck(cells, white), stuck = !cells.some((p, i) => p !== "." && side(p) === white && legal(cells, i).length);
    [...board.children].forEach((el, i) => {
      const p = cells[i], light = ((i % 8) + (i >> 3)) % 2 === 0;
      el.className = ["sq", light ? "" : "dark", p === "." ? "" : side(p) ? "w" : "b", i === picked ? "picked" : "", options.includes(i) ? "can" : "", last.includes(i) ? "last" : "", check && p === (white ? "K" : "k") ? "check" : ""].filter(Boolean).join(" ");
      el.textContent = p === "." ? "" : GLYPH[p.toLowerCase()] + "\uFE0E";
      el.setAttribute("aria-label", "abcdefgh"[i % 8] + (8 - (i >> 3)) + (p === "." ? "" : ` ${side(p) ? "white" : "black"} ${NAME[p.toLowerCase()]}`) + (options.includes(i) ? ", can move here" : ""));
    });
    const who = white ? "White" : "Black";
    status.textContent = stuck ? (check ? `Checkmate. ${white ? "Black" : "White"} wins` : "Stalemate") : check ? `${who} is in check` : `${who} to move`;
  };
  const reset = () => { cells = [...START]; white = true; picked = -1; last = []; history = []; options = []; draw(); };
  const tap = (i) => {
    if (options.includes(i)) {
      history.push([cells, last]); cells = move(cells, picked, i); last = [picked, i]; white = !white; picked = -1; options = [];
    } else if (cells[i] !== "." && side(cells[i]) === white && i !== picked) { picked = i; options = legal(cells, i); }
    else { picked = -1; options = []; }
    draw();
  };
  for (let i = 0; i < 64; i++) {
    const el = document.createElement("button");
    el.type = "button"; el.tabIndex = i === 52 ? 0 : -1;
    el.addEventListener("click", () => tap(i));
    board.append(el);
  }
  board.addEventListener("keydown", (e) => {
    const i = [...board.children].indexOf(document.activeElement), d = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -8, ArrowDown: 8 }[e.key];
    if (!d || i < 0) return;
    e.preventDefault();
    const n = i + d;
    if (n < 0 || n > 63 || (Math.abs(d) === 1 && n >> 3 !== i >> 3)) return;
    board.children[i].tabIndex = -1; board.children[n].tabIndex = 0; board.children[n].focus();
  });
  document.getElementById("reset").addEventListener("click", reset);
  document.getElementById("undo").addEventListener("click", () => { if (!history.length) return; [cells, last] = history.pop(); white = !white; picked = -1; options = []; draw(); });
  reset();
})();
