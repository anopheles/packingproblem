// The "what is this?" introduction shown above every packing page until it is closed.

import type { Square } from "./geometry.ts";
import { plateMarkup } from "./plate.ts";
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

/** All three pictures share one scale, so a smaller box looks smaller. */
function picture(s: number, squares: Square[]): string {
  return `<span class="intro-pic" aria-hidden="true"><span style="width:${((s / LOOSE_BOX) * 100).toFixed(2)}%">${plateMarkup({ s, squares, thumb: true })}</span></span>`;
}

export function introMarkup(four: Entry, five: Entry): string {
  return `
<section class="intro" aria-labelledby="intro-title">
  <div class="intro-text">
    <h2 id="intro-title" tabindex="-1">How small a box can you use?</h2>
    <p>You have some square tiles, all the same size. What is the smallest square box they all fit in? You may turn the tiles, but they can't overlap.</p>
    <p>It sounds easy, but for many numbers of tiles, nobody knows if the best box found so far is really the smallest. Not even for 17!</p>
    <p class="intro-key">On this page, <b>n</b> is the number of tiles, <b>s</b> is how wide the box is (one tile is 1 wide), and blue tiles are turned.</p>
    <button type="button" data-act="close-intro">Got it</button>
  </div>
  <ol class="intro-steps">
    <li><a href="#4">${picture(four.s, four.variants[0].squares)}<span>4 tiles fit perfectly. No space is wasted.</span></a></li>
    <li>${picture(LOOSE_BOX, looseFive)}<span>5 tiles need a bigger box. Now there are big gaps.</span></li>
    <li><a href="#5">${picture(five.s, five.variants[0].squares)}<span>Turn one tile, and a smaller box works!</span></a></li>
  </ol>
</section>`;
}
