// The "what is this?" introduction shown above every packing page until it is closed.

import { isTilted, type Square } from "./geometry.ts";
import { plateMarkup } from "./plate.ts";
import { t } from "./i18n.ts";
import type { Entry } from "./types.ts";

let open = true;
try { open = localStorage.getItem("intro") !== "closed"; } catch {}

export const introOpen = () => open;
export function setIntroOpen(value: boolean) {
  open = value;
  try {
    if (open) localStorage.removeItem("intro");
    else localStorage.setItem("intro", "closed");
  } catch {}
}

// Same layout as the n = 5 packing, but with the middle tile straight: turning it is what lets the box shrink.
const LOOSE_BOX = 3;
const looseFive: Square[] = [[0.5, 0.5], [2.5, 0.5], [1.5, 1.5], [0.5, 2.5], [2.5, 2.5]].map(([x, y]) => ({ x, y, a: 0 }));

/** Numbers on the tiles in reading order, so counting them gives n. */
function tileNumbers(s: number, squares: Square[]): string {
  return [...squares]
    .sort((p, q) => q.y - p.y || p.x - q.x)
    .map((q, i) => `<text class="tile-no${isTilted(q) ? " tilt" : ""}" x="${q.x}" y="${s - q.y}" dy=".35em">${i + 1}</text>`)
    .join("");
}

/** A packing labelled with its n and s. All pictures share one scale, so a smaller box looks smaller. */
function picture(s: number, squares: Square[]): string {
  const svg = plateMarkup({ s, squares, thumb: true }).replace("</svg>", `${tileNumbers(s, squares)}</svg>`);
  const width = Number.isInteger(s) ? `= ${s}` : `≈ ${s.toFixed(2).replace(".", t.decimal)}`;
  return `<span class="intro-pic"><span class="intro-box" style="width:${((s / LOOSE_BOX) * 100).toFixed(2)}%">
    <span class="intro-n"><i>n</i> = ${squares.length}</span>
    <span aria-hidden="true">${svg}</span>
    <span class="intro-ruler" aria-hidden="true"></span>
    <span class="intro-s"><i>s</i> ${width}</span>
  </span></span>`;
}

export function introMarkup(four: Entry, five: Entry): string {
  return `
<section class="intro" aria-labelledby="intro-title">
  <div class="intro-text">
    <h2 id="intro-title" tabindex="-1">${t.intro.title}</h2>
    <p>${t.intro.question}</p>
    <p>${t.intro.unsolved}</p>
    <p class="intro-key">${t.intro.keyHtml}</p>
    <button type="button" data-act="close-intro">${t.intro.close}</button>
    <a class="try" href="#play/5">${t.intro.tryIt}</a>
  </div>
  <ol class="intro-steps">
    <li><a href="#4">${picture(four.s, four.variants[0].squares)}<span>${t.intro.four}</span></a></li>
    <li>${picture(LOOSE_BOX, looseFive)}<span>${t.intro.looseFive}</span></li>
    <li><a href="#5">${picture(five.s, five.variants[0].squares)}<span>${t.intro.five}</span></a></li>
  </ol>
</section>`;
}
