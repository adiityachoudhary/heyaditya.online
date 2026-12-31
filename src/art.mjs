/* ------------------------------------------------------------------
   ILLUSTRATIONS for tiles and project cards.
   Each is a 200 x 200 SVG drawn with the tile's own colours:
     var(--ink) main   var(--a) second   var(--b) highlight
   Classes that start with "k-" move when a tile wakes up
   (see "Illustration motion" in assets/css/tiles.css).
   To add one: add a line here, then use its name in the content files.
   ------------------------------------------------------------------ */
const svg = (body) => `<svg class="art" viewBox="0 0 200 200" aria-hidden="true" focusable="false">${body}</svg>`;

export const art = {
  photo: `<img class="art art-photo" src="assets/img/aditya-small.webp" width="370" height="450" alt="">`,

  browser: svg(`
    <g class="k-rise"><rect x="24" y="52" width="164" height="124" rx="14" fill="var(--a)"/>
    <path d="M24 66a14 14 0 0 1 14-14h136a14 14 0 0 1 14 14v14H24z" fill="var(--ink2)"/>
    <circle cx="40" cy="66" r="4.5" fill="var(--b)"/><circle cx="54" cy="66" r="4.5" fill="var(--c)"/>
    <rect class="k-grow" x="40" y="94" width="66" height="12" rx="6" fill="var(--ink2)"/>
    <rect x="40" y="114" width="46" height="8" rx="4" fill="var(--ink2)" opacity=".45"/>
    <rect x="40" y="136" width="40" height="22" rx="11" fill="var(--c)"/>
    <rect x="118" y="94" width="54" height="64" rx="10" fill="var(--b)"/></g>
    <path class="k-poke" d="M92 146l40 16-17 7-7 17z" fill="var(--ink2)" stroke="var(--a)" stroke-width="5" stroke-linejoin="round"/>`),

  search: svg(`
    <g fill="var(--a)"><rect class="k-bar" x="30" y="126" width="26" height="74" rx="6"/><rect class="k-bar d1" x="64" y="98" width="26" height="102" rx="6"/><rect class="k-bar d2" x="98" y="66" width="26" height="134" rx="6"/></g>
    <g class="k-scan"><path d="M150 138l30 32" stroke="var(--ink)" stroke-width="18" stroke-linecap="round"/><circle cx="122" cy="106" r="42" fill="var(--b)" stroke="var(--ink)" stroke-width="13"/><path d="M98 100a26 26 0 0 1 20-18" fill="none" stroke="var(--a)" stroke-width="7" stroke-linecap="round"/></g>`),

  bottle: svg(`
    <ellipse cx="112" cy="192" rx="62" ry="10" fill="var(--ink)" opacity=".18"/>
    <g class="k-wag"><rect x="92" y="28" width="40" height="22" rx="6" fill="var(--ink)"/><path d="M96 50h32v12c0 10 24 16 24 40v76a14 14 0 0 1-14 14H86a14 14 0 0 1-14-14v-76c0-24 24-30 24-40z" fill="var(--b)"/>
    <path class="k-slosh" d="M72 118c14-10 26 8 40 0s26-8 40 0v60a14 14 0 0 1-14 14H86a14 14 0 0 1-14-14z" fill="var(--a)"/><circle class="k-bubble" cx="98" cy="164" r="6" fill="var(--b)"/><circle class="k-bubble d1" cx="124" cy="150" r="4.5" fill="var(--b)"/></g>`),

  chart: svg(`
    <g fill="var(--a)"><rect class="k-bar" x="26" y="134" width="30" height="66" rx="6"/><rect class="k-bar d1" x="66" y="104" width="30" height="96" rx="6"/><rect class="k-bar d2" x="106" y="122" width="30" height="78" rx="6"/><rect class="k-bar d3" x="146" y="76" width="30" height="124" rx="6"/></g>
    <path class="k-draw" pathLength="1" d="M20 112l42-32 42 20 66-62" fill="none" stroke="var(--b)" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/><circle class="k-pop" cx="170" cy="38" r="13" fill="var(--c)"/>`),

  farm: svg(`
    <circle class="k-rise" cx="138" cy="84" r="32" fill="var(--c)"/>
    <path d="M0 138c50-26 120-24 200 6v56H0z" fill="var(--a)"/><g stroke="var(--b)" stroke-width="5" opacity=".55" fill="none"><path d="M24 200c10-26 30-44 60-56M84 200c2-26 10-42 22-56M146 200c-6-24-12-38-20-54"/></g>
    <g class="k-sway"><path d="M66 158V96" stroke="var(--ink)" stroke-width="8" stroke-linecap="round"/><path d="M66 112C40 112 30 94 30 76c24 0 36 14 36 36zM66 128c26 0 38-16 38-36-24 0-38 14-38 36z" fill="var(--ink)"/></g>`),

  chess: svg(`
    <g fill="var(--a)" opacity=".3"><path d="M0 160h40v40H0zM80 160h40v40H80zM160 160h40v40h-40zM40 120h40v40H40zM120 120h40v40h-40z"/></g>
    <g class="k-hop"><path d="M66 178h84v-12c0-8-10-12-12-18-4-14 16-30 14-60-2-30-26-46-52-48l-4-14-14 18c-16 10-24 26-30 42l-12 22c-4 8 4 20 14 18l24-8c-2 16-16 26-16 44-4 4-8 8-8 14z" fill="var(--a)"/><circle cx="92" cy="74" r="6" fill="var(--bg)"/><path d="M126 58c12 12 14 30 6 48" fill="none" stroke="var(--bg)" stroke-width="6" stroke-linecap="round"/><rect x="56" y="174" width="104" height="18" rx="7" fill="var(--b)"/></g>`),

  flight: svg(`
    <path class="k-draw" pathLength="1" d="M10 186c40-6 66-22 88-52" fill="none" stroke="var(--c)" stroke-width="6" stroke-linecap="round"/>
    <g class="k-fly"><path d="M172 38c-10-8-24-2-34 8l-22 22-62-14-14 14 50 26-22 24-22-2-10 10 28 14 14 28 10-10-2-22 24-22 26 50 14-14-14-62 22-22c10-10 24-20 14-28z" fill="var(--a)"/><path d="M160 52l-16 16" stroke="var(--b)" stroke-width="7" stroke-linecap="round"/></g>`),

  puzzle: svg(`
    <path d="M28 98h44c-10-20 4-32 16-32s26 12 16 32h44v44c20-10 34 4 34 16s-14 26-34 16v42H28z" fill="var(--a)"/>
    <g class="k-snap"><path d="M104 28h72v72h-24c8 18-4 28-14 28s-22-10-14-28h-20V78c-18 8-28-4-28-14s10-22 28-14z" fill="var(--b)" transform="translate(4 -8)"/></g>`),

  words: svg(`
    <text x="24" y="164" font-size="106" font-weight="800" fill="var(--a)" class="k-type">Aa</text>
    <rect class="k-blink" x="174" y="74" width="9" height="98" rx="4.5" fill="var(--c)"/><path class="k-draw" pathLength="1" d="M28 186h112" stroke="var(--b)" stroke-width="9" stroke-linecap="round"/>`),

  todo: svg(`
    <g class="k-rise"><rect x="38" y="54" width="140" height="160" rx="18" fill="var(--b)"/><g fill="var(--a)"><rect x="96" y="86" width="64" height="11" rx="5.5"/><rect x="96" y="130" width="48" height="11" rx="5.5"/><rect x="96" y="174" width="58" height="11" rx="5.5"/></g>
    <g fill="none" stroke="var(--ink)" stroke-width="7"><rect x="58" y="78" width="26" height="26" rx="8"/><rect x="58" y="122" width="26" height="26" rx="8"/><rect x="58" y="166" width="26" height="26" rx="8"/></g></g>
    <g fill="none" stroke="var(--c)" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"><path class="k-draw" pathLength="1" d="M60 88l12 12 24-30"/><path class="k-draw d2" pathLength="1" d="M60 132l12 12 24-30"/></g>`),

  letter: svg(`
    <g class="k-open"><path d="M36 92l72-54 72 54v94H36z" fill="var(--a)"/><rect class="k-note" x="54" y="66" width="108" height="100" rx="8" fill="var(--b)"/><path d="M36 92l72 52 72-52v82a14 14 0 0 1-14 14H50a14 14 0 0 1-14-14z" fill="var(--ink)"/><path d="M40 184l52-46M176 184l-52-46" stroke="var(--a)" stroke-width="5" stroke-linecap="round"/></g>`),
};
