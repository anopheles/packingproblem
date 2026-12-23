// The "Play" page: drag and turn tiles, and make the box around them as small as you can.

import { isTilted, overlapDepth, type Square } from "./geometry.ts";
import { fixed, t } from "./i18n.ts";
import { LEVELS, beatsRecord, boardSize, boxAround, drop, gridSide, isValid, makeRoom, overlapping, squeezer, starsFor, startLayout } from "./play-logic.ts";
import type { Entry } from "./types.ts";

interface Saved { best: number | null; stars: number; tiles: Square[] }

const KEY = "play";
let saves: Record<string, Saved> = {};
try { saves = JSON.parse(localStorage.getItem(KEY) ?? "{}") ?? {}; } catch {}
function store() {
  try { localStorage.setItem(KEY, JSON.stringify(saves)); } catch {}
}

/** Saved progress, or a fresh start if there is none or it doesn't make sense. */
function load(n: number): Saved {
  const s = saves[n];
  const ok =
    s && Array.isArray(s.tiles) && s.tiles.length === n &&
    s.tiles.every((q) => q && [q.x, q.y, q.a].every(Number.isFinite)) && isValid(s.tiles) && boxAround(s.tiles).s <= boardSize(n) + 1e-3;
  return {
    best: typeof s?.best === "number" ? s.best : null,
    stars: [1, 2, 3].includes(s?.stars) ? s.stars : 0,
    tiles: ok ? s.tiles.map((q) => ({ ...q })) : startLayout(n),
  };
}

export const isLevel = (n: number) => (LEVELS as readonly number[]).includes(n);
/** The first level that still has stars to win. */
export const nextLevel = () => LEVELS.find((n) => load(n).stars < 3) ?? LEVELS[LEVELS.length - 1];

let showRecord = false;

const NS = "http://www.w3.org/2000/svg";
const HANDLE = 1; // distance of the turning handle from the tile's centre
const f = (x: number) => x.toFixed(5);
/** Squares look the same every 90°, so angles are shown as 0 to 90. */
const shownAngle = (a: number) => { const r = Math.round((((a % 90) + 90) % 90) * 10) / 10; return r >= 90 ? 0 : r; };
const looksTurned = (a: number) => shownAngle(a) >= 0.5 && shownAngle(a) <= 89.5;
const starText = (k: number) => "★".repeat(k) + "☆".repeat(3 - k);

export function renderPlay(main: HTMLElement, level: Entry) {
  const n = level.n, size = boardSize(n), grid = gridSide(n), record = level.s;
  const save = load(n);
  let tiles = save.tiles;
  let selected = -1;
  let busy = false;
  const num = (x: number) => (Math.abs(x - Math.round(x)) < 5e-4 ? String(Math.round(x)) : fixed(x, 3));

  const ghost = level.variants[0].squares
    .map((q) => {
      const o = (size - record) / 2;
      return `<rect x="-.5" y="-.5" width="1" height="1" class="${isTilted(q) ? "tilt" : ""}" transform="translate(${f(o + q.x)} ${f(o + record - q.y)}) rotate(${f(-q.a)})"/>`;
    })
    .join("");

  main.innerHTML = `
<section class="play">
  <div class="play-head">
    <h1>${t.play.title}</h1>
    <p>${t.play.how}</p>
  </div>
  <nav class="levels" aria-label="${t.play.levels}">${LEVELS.map(
    (m) => `<a href="#play/${m}" data-level="${m}" ${m === n ? 'aria-current="page"' : ""}><span class="level-name">${t.play.tilesHtml(m)}</span><span class="level-stars" role="img"></span></a>`,
  ).join("")}</nav>
  <div class="play-main">
    <svg class="board" viewBox="-0.35 -0.35 ${size + 0.7} ${size + 1.05}" role="group" aria-label="${t.play.board(n)}">
      <rect class="floor" width="${size}" height="${size}"/>
      <rect class="fit"/>
      <g class="ghost" ${showRecord ? "" : "hidden"}><rect class="ghost-box" x="${(size - record) / 2}" y="${(size - record) / 2}" width="${record}" height="${record}"/>${ghost}</g>
      <path class="measure"/><text class="measure-text"></text>
      <g class="tiles">${tiles.map((_, i) => `<g class="tile" tabindex="0" role="button" data-i="${i}"><rect x="-.5" y="-.5" width="1" height="1"/></g>`).join("")}</g>
      <g class="turner" hidden><line x1="0" y1="-.5" x2="0" y2="${-HANDLE + 0.17}"/><circle class="knob" cy="${-HANDLE}" r=".17"/><circle class="grab" cy="${-HANDLE}" r=".36"/></g>
    </svg>
    <aside class="play-side">
      <p class="now"><i>s</i> = <span class="now-s"></span></p>
      <p class="stars" role="img"></p>
      <dl class="stats">
        <div><dt>${t.play.best}</dt><dd class="best"></dd></div>
        <div><dt>${t.play.grid}</dt><dd>${grid}</dd></div>
        <div><dt>${t.play.record}</dt><dd>${num(record)}</dd></div>
      </dl>
      <p class="say" role="status" aria-live="polite"></p>
      <div class="play-actions">
        <button type="button" class="primary" data-do="squeeze">${t.play.squeeze}</button>
        <button type="button" data-do="left" aria-label="${t.play.turnLeft}" title="${t.play.turnLeft} (Q)">↺ 1°</button>
        <button type="button" data-do="right" aria-label="${t.play.turnRight}" title="${t.play.turnRight} (E)">↻ 1°</button>
        <button type="button" data-do="restart">${t.play.restart}</button>
      </div>
      <label class="check"><input type="checkbox" data-do="record" ${showRecord ? "checked" : ""}/> ${t.play.showRecord}</label>
      <div class="found" hidden><p>${t.play.newRecord}</p><button type="button" data-do="copy">${t.copy}</button> <a href="${level.source}" target="_blank" rel="noopener">${t.openCatalog}</a></div>
      <p class="keys">${t.play.squeezeHelp}<br>${t.play.keys}</p>
    </aside>
  </div>
</section>`;

  const $ = <T extends Element = HTMLElement>(sel: string) => main.querySelector(sel) as T;
  const svg = $<SVGSVGElement>(".board"), fit = $(".fit"), turner = $(".turner");
  const tileEls = [...main.querySelectorAll<SVGGElement>(".tile")];
  const buttons = (name: string) => $<HTMLButtonElement>(`[data-do="${name}"]`);

  // ---------- drawing ----------

  function draw() {
    const bad = overlapping(tiles);
    tiles.forEach((q, i) => {
      const el = tileEls[i];
      el.setAttribute("transform", `translate(${f(q.x)} ${f(q.y)}) rotate(${f(q.a)})`);
      el.classList.toggle("tilt", looksTurned(q.a));
      el.classList.toggle("bad", bad.has(i));
      el.classList.toggle("selected", i === selected);
      el.setAttribute("aria-pressed", String(i === selected));
      el.setAttribute("aria-label", t.play.tile(i + 1, String(shownAngle(q.a)).replace(".", t.decimal)));
    });
    const b = boxAround(tiles, size);
    for (const [k, v] of [["x", b.x], ["y", b.y], ["width", b.s], ["height", b.s]] as const) fit.setAttribute(k, f(v));
    const y = b.y + b.s + 0.2;
    $(".measure").setAttribute("d", `M${f(b.x)} ${f(y - 0.08)}v.16M${f(b.x)} ${f(y)}h${f(b.s)}m0 -.08v.16`);
    const label = $(".measure-text");
    label.setAttribute("x", f(b.x + b.s / 2));
    label.setAttribute("y", f(y + 0.36));
    label.textContent = `s = ${num(b.s)}`;
    $(".now-s").textContent = num(b.s);
    $(".now").classList.toggle("bad", bad.size > 0);
    const q = tiles[selected];
    turner.toggleAttribute("hidden", !q || busy);
    if (q) turner.setAttribute("transform", `translate(${f(q.x)} ${f(q.y)}) rotate(${f(q.a)})`);
    buttons("left").disabled = buttons("right").disabled = !q || busy;
    buttons("squeeze").disabled = buttons("restart").disabled = busy;
  }

  function drawScore() {
    const stars = $(".stars");
    stars.innerHTML = [1, 2, 3].map((k) => `<span class="${k <= save.stars ? "on" : ""}">★</span>`).join("");
    stars.setAttribute("aria-label", t.play.stars(save.stars));
    $(".best").textContent = save.best === null ? "–" : num(save.best);
    main.querySelectorAll<HTMLElement>("[data-level]").forEach((a) => {
      const m = Number(a.dataset.level), k = m === n ? save.stars : load(m).stars;
      const el = a.querySelector(".level-stars")!;
      el.textContent = starText(k);
      el.setAttribute("aria-label", t.play.stars(k));
    });
  }

  const say = (html: string) => { $(".say").innerHTML = html; };

  function hint(stars: number): string {
    if (stars === 3) {
      const next = LEVELS[LEVELS.indexOf(n as (typeof LEVELS)[number]) + 1];
      const praise = record > grid - 0.005 ? t.play.perfect : boxAround(tiles).s < record + 0.002 ? t.play.matched : t.play.three;
      return next ? `${praise} <a href="#play/${next}">${t.play.next(next)}</a>` : praise;
    }
    return stars === 2 ? t.play.two : stars === 1 ? t.play.one(grid) : t.play.zero(grid);
  }

  /** The tiles are at rest and don't overlap: keep the score. */
  function settle() {
    const s = boxAround(tiles).s, stars = starsFor(level, s), before = save.stars;
    if (save.best === null || s < save.best - 1e-6) save.best = s;
    save.stars = Math.max(before, stars);
    save.tiles = tiles;
    saves[n] = save;
    store();
    draw();
    drawScore();
    say(hint(stars));
    $(".found").hidden = !beatsRecord(level, tiles);
    if (save.stars > before)
      main.querySelectorAll(".stars span").forEach((el, i) => {
        if (i >= before && i < save.stars) {
          el.classList.add("won");
          (el as HTMLElement).style.animationDelay = `${(i - before) * 0.15}s`;
        }
      });
  }

  // ---------- moving and turning ----------

  function select(i: number) {
    if (i === selected) return;
    selected = i;
    draw();
  }

  /** Lets go of tile i; if it can't stay anywhere near, everything goes back to `before`. */
  function letGo(i: number, before: Square[], magnet?: number) {
    const spot = drop(tiles, i, size, magnet);
    tiles = spot ? tiles.map((q, j) => (j === i ? spot : q)) : before;
    settle();
    if (!spot) say(t.play.noRoom);
  }

  function endTurn(before: Square[]) {
    const room = makeRoom(tiles, size);
    tiles = room ?? before;
    settle();
    if (!room) say(t.play.noRoom);
  }

  function turnBy(i: number, deg: number) {
    const before = tiles;
    tiles = tiles.map((q, j) => (j === i ? { ...q, a: q.a + deg } : q));
    endTurn(before);
  }

  const at = (ev: PointerEvent) => {
    const p = new DOMPoint(ev.clientX, ev.clientY).matrixTransform(svg.getScreenCTM()!.inverse());
    return { x: p.x, y: p.y };
  };
  let drag: { id: number; i: number; turn: boolean; dx: number; dy: number; before: Square[]; moved: boolean } | null = null;

  svg.addEventListener("pointerdown", (ev) => {
    if (busy || drag || ev.button !== 0) return;
    const target = ev.target as Element;
    const p = at(ev);
    const turn = !!target.closest(".turner");
    const tile = target.closest<SVGGElement>(".tile");
    if (!turn && !tile) return select(-1);
    const i = turn ? selected : Number(tile!.dataset.i);
    ev.preventDefault();
    if (!turn) tileEls[i].parentNode!.appendChild(tileEls[i]); // on top of the others
    tileEls[i].focus({ preventScroll: true });
    select(i);
    drag = { id: ev.pointerId, i, turn, dx: tiles[i].x - p.x, dy: tiles[i].y - p.y, before: tiles, moved: false };
    svg.setPointerCapture(ev.pointerId);
    svg.classList.add("dragging");
  });
  svg.addEventListener("pointermove", (ev) => {
    if (!drag || ev.pointerId !== drag.id) return;
    const { i, turn, dx, dy, before } = drag;
    const p = at(ev), q = before[i];
    let now: Square;
    if (turn) {
      let a = (Math.atan2(p.y - q.y, p.x - q.x) * 180) / Math.PI + 90;
      const click = Math.round(a / 45) * 45;
      if (Math.abs(a - click) < 3) a = click;
      now = { ...q, a };
    } else {
      const inside = (v: number) => Math.max(0.5, Math.min(size - 0.5, v));
      now = { ...q, x: inside(p.x + dx), y: inside(p.y + dy) };
      if (!drag.moved && Math.hypot(now.x - q.x, now.y - q.y) < 0.04) return; // a tap, not a drag
    }
    drag.moved = true;
    tiles = before.map((o, j) => (j === i ? now : o));
    draw();
  });
  const end = (ev: PointerEvent) => {
    if (!drag || ev.pointerId !== drag.id) return;
    const { i, turn, before, moved } = drag;
    drag = null;
    svg.classList.remove("dragging");
    if (!moved) return;
    if (ev.type === "pointercancel") {
      tiles = before;
      draw();
    } else if (turn) endTurn(before);
    else letGo(i, before);
  };
  svg.addEventListener("pointerup", end);
  svg.addEventListener("pointercancel", end);

  svg.addEventListener("focusin", (ev) => {
    const tile = (ev.target as Element).closest<SVGGElement>(".tile");
    if (tile && !drag && !busy) select(Number(tile.dataset.i));
  });
  svg.addEventListener("keydown", (ev) => {
    if (ev.metaKey || ev.ctrlKey || ev.altKey || busy || drag) return;
    const tile = (ev.target as Element).closest<SVGGElement>(".tile");
    if (!tile) return;
    const i = Number(tile.dataset.i), key = ev.key.toLowerCase();
    const move = { arrowleft: [-1, 0], arrowright: [1, 0], arrowup: [0, -1], arrowdown: [0, 1] }[key];
    if (move) {
      const step = ev.shiftKey ? 0.5 : 0.05, before = tiles;
      tiles = tiles.map((q, j) => (j === i ? { ...q, x: q.x + move[0] * step, y: q.y + move[1] * step } : q));
      letGo(i, before, 0);
    } else if (key === "q" || key === "e") turnBy(i, (key === "q" ? -1 : 1) * (ev.shiftKey ? 15 : 1));
    else if (key === "escape") { tile.blur(); select(-1); }
    else if (key === "enter" || key === " ") select(i);
    else return;
    ev.preventDefault();
    ev.stopPropagation();
  });

  // ---------- buttons ----------

  buttons("left").addEventListener("click", () => selected >= 0 && turnBy(selected, -1));
  buttons("right").addEventListener("click", () => selected >= 0 && turnBy(selected, 1));
  buttons("squeeze").addEventListener("click", () => {
    if (drag) return;
    const work = squeezer(tiles, size), from = boxAround(tiles).s;
    busy = true;
    const frame = () => {
      if (!svg.isConnected) return; // left the page
      const until = performance.now() + 10;
      let r;
      do r = work.step(); while (!r.done && performance.now() < until);
      tiles = r.tiles;
      if (!r.done) {
        draw();
        requestAnimationFrame(frame);
        return;
      }
      busy = false;
      settle();
      if (from - boxAround(tiles).s < 5e-4 && starsFor(level, from) < 3) say(t.play.tight);
      buttons("squeeze").focus({ preventScroll: true });
    };
    frame();
  });
  buttons("restart").addEventListener("click", () => {
    if (drag) return;
    tiles = startLayout(n);
    selected = -1;
    settle();
  });
  $('[data-do="record"]').addEventListener("change", (ev) => {
    showRecord = (ev.target as HTMLInputElement).checked;
    $(".ghost").toggleAttribute("hidden", !showRecord);
  });
  buttons("copy").addEventListener("click", async () => {
    const b = boxAround(tiles);
    // Same convention as the packing pages: origin bottom left, y up, angles counter-clockwise.
    const squares = tiles.map((q) => ({ x: q.x - b.x, y: b.y + b.s - q.y, a: -q.a }));
    const overlap = Math.max(0, ...squares.flatMap((p, i) => squares.slice(i + 1).map((q) => overlapDepth(p, q))));
    try {
      await navigator.clipboard.writeText(JSON.stringify({ n, s: b.s, overlap, convention: "unit squares; centre (x, y) from the bottom-left corner; angle in degrees", squares }, null, 1));
      say(t.copied(n));
    } catch {
      say(t.play.noClipboard);
    }
  });

  draw();
  drawScore();
  say(hint(starsFor(level, boxAround(tiles).s)));
  $(".found").hidden = !beatsRecord(level, tiles);
  document.title = `${t.play.title} · ${t.title}`;
}
