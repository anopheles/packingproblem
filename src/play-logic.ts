// Rules and geometry of the game: no DOM in here, so it can be checked on its own.
// Board coordinates: y points down, tiles are unit squares, the board is [0, size]².

import { corners, overlapDepth, type Square } from "./geometry.ts";
import type { Entry } from "./types.ts";

export const LEVELS = [2, 4, 5, 10, 11, 17] as const;

/** Tiles may touch; anything deeper than this counts as an overlap. */
const TOUCH = 1e-6;
const rad = (a: number) => (a * Math.PI) / 180;
const clone = (tiles: Square[]) => tiles.map((q) => ({ ...q }));
/** Half the width of a unit square turned by a degrees. */
const halfWidth = (a: number) => (Math.abs(Math.cos(rad(a))) + Math.abs(Math.sin(rad(a)))) / 2;

// ---------- box and score ----------

export interface Box { x: number; y: number; s: number }

/** The smallest upright square box around the tiles; centred on them, but kept on the board if its size is given. */
export function boxAround(tiles: Square[], size?: number): Box {
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  for (const q of tiles) {
    const h = halfWidth(q.a);
    x0 = Math.min(x0, q.x - h); x1 = Math.max(x1, q.x + h);
    y0 = Math.min(y0, q.y - h); y1 = Math.max(y1, q.y + h);
  }
  const s = Math.max(x1 - x0, y1 - y0);
  const place = (v: number) => (size === undefined ? v : Math.max(0, Math.min(size - s, v)));
  return { x: place((x0 + x1 - s) / 2), y: place((y0 + y1 - s) / 2), s };
}

export const gridSide = (n: number) => Math.ceil(Math.sqrt(n) - 1e-9);
export const boardSize = (n: number) => gridSide(n) + 1.5;

export function starsFor(level: Entry, s: number): number {
  const grid = gridSide(level.n);
  if (s > grid + 0.005) return 0;
  if (level.s > grid - 0.005) return 3; // the grid is already the best possible
  if (s <= level.s * 1.01) return 3;
  return s < grid - 0.005 ? 2 : 1;
}

/** Far enough below an unproven record that rounding can't explain it. */
export const beatsRecord = (level: Entry, tiles: Square[]) =>
  level.status !== "proven" && boxAround(tiles).s < level.s - 0.001 && isValid(tiles);

export function overlapping(tiles: Square[], tol = 1e-4): Set<number> {
  const bad = new Set<number>();
  for (let i = 0; i < tiles.length; i++)
    for (let j = i + 1; j < tiles.length; j++)
      if (near(tiles[i], tiles[j]) && overlapDepth(tiles[i], tiles[j]) > tol) bad.add(i).add(j);
  return bad;
}
export const isValid = (tiles: Square[]) => overlapping(tiles, 1e-5).size === 0;

const near = (p: Square, q: Square) => Math.hypot(p.x - q.x, p.y - q.y) < Math.SQRT2;

/** Loosely spread, slightly untidy rows. Always the same for a given n. */
export function startLayout(n: number): Square[] {
  const k = gridSide(n), step = boardSize(n) / k;
  return Array.from({ length: n }, (_, i) => ({
    x: ((i % k) + 0.5) * step + 0.1 * Math.sin(i * 7.3 + 1),
    y: (Math.floor(i / k) + 0.5) * step + 0.1 * Math.cos(i * 4.1),
    a: 0,
  }));
}

// ---------- dropping a tile ----------

type Pt = { x: number; y: number };
type Seg = { a: Pt; b: Pt };

const cross = (p: Pt, q: Pt) => p.x * q.y - p.y * q.x;
function crossing(p: Seg, q: Seg): Pt | null {
  const r = { x: p.b.x - p.a.x, y: p.b.y - p.a.y };
  const u = { x: q.b.x - q.a.x, y: q.b.y - q.a.y };
  const d = cross(r, u);
  if (Math.abs(d) < 1e-9) return null;
  const w = { x: q.a.x - p.a.x, y: q.a.y - p.a.y };
  const i = cross(w, u) / d, j = cross(w, r) / d;
  return i < -1e-9 || i > 1 + 1e-9 || j < -1e-9 || j > 1 + 1e-9 ? null : { x: p.a.x + i * r.x, y: p.a.y + i * r.y };
}
function closest(p: Pt, s: Seg): Pt {
  const dx = s.b.x - s.a.x, dy = s.b.y - s.a.y;
  const i = Math.max(0, Math.min(1, ((p.x - s.a.x) * dx + (p.y - s.a.y) * dy) / (dx * dx + dy * dy)));
  return { x: s.a.x + i * dx, y: s.a.y + i * dy };
}

/** Where the centre of a tile turned by `a` can be so that it just touches q: an octagon (a square if parallel). */
function touchLines(a: number, q: Square): Seg[] {
  const delta = (((q.a - a) % 90) + 90) % 90;
  const parallel = delta < 1e-7 || delta > 90 - 1e-7;
  const reach = 0.5 + halfWidth(delta);
  const dirs = [0, 1, 2, 3].flatMap((i) => (parallel ? [q.a + 90 * i] : [q.a + 90 * i, q.a + 90 * i - delta]));
  dirs.sort((p, r) => p - r);
  const pts = dirs.map((d, i) => {
    const next = i + 1 < dirs.length ? dirs[i + 1] : dirs[0] + 360;
    const mid = rad((d + next) / 2), r = reach / Math.cos(rad((next - d) / 2));
    return { x: q.x + r * Math.cos(mid), y: q.y + r * Math.sin(mid) };
  });
  return pts.map((p, i) => ({ a: p, b: pts[(i + 1) % pts.length] }));
}

/**
 * Puts tile i down: the nearest free spot, lightly attracted to corners and to lining up with
 * parallel neighbours (`magnet` = how far). Null if there's no free spot within one tile.
 */
export function drop(tiles: Square[], i: number, size: number, magnet = 0.1): Square | null {
  const me = tiles[i], h = halfWidth(me.a);
  const clamp = (v: number) => Math.min(size - h, Math.max(h, v));
  const want = { x: clamp(me.x), y: clamp(me.y) };
  const others = tiles.filter((q, j) => j !== i && Math.hypot(q.x - want.x, q.y - want.y) < 4);
  const free = (p: Pt) =>
    p.x > h - TOUCH && p.y > h - TOUCH && p.x < size - h + TOUCH && p.y < size - h + TOUCH &&
    others.every((q) => !near(q, { ...p, a: 0 }) || overlapDepth({ ...p, a: me.a }, q) <= TOUCH);
  const firstFree = (pts: Pt[], within: number) =>
    pts
      .map((p) => ({ p, d: Math.hypot(p.x - want.x, p.y - want.y) }))
      .filter((c) => c.d <= within)
      .sort((a, b) => a.d - b.d)
      .find((c) => free(c.p))?.p;

  const lo = h, hi = size - h;
  const walls: Seg[] = [
    { a: { x: lo, y: lo }, b: { x: hi, y: lo } }, { a: { x: hi, y: lo }, b: { x: hi, y: hi } },
    { a: { x: hi, y: hi }, b: { x: lo, y: hi } }, { a: { x: lo, y: hi }, b: { x: lo, y: lo } },
  ];
  const touching = others.flatMap((q) => touchLines(me.a, q));
  const edges = [...touching, ...walls];
  const corners = (lines: Seg[]) => {
    const out: Pt[] = [];
    for (let a = 0; a < lines.length; a++)
      for (let b = a + 1; b < lines.length; b++) {
        const p = crossing(lines[a], lines[b]);
        if (p) out.push(p);
      }
    return out;
  };

  if (magnet > 0) {
    const aligned = others
      .filter((q) => Math.abs((((q.a - me.a) % 90) + 135) % 90 - 45) < 1e-6)
      .flatMap((q) => [0, 90].map((turn) => {
        const c = 3 * Math.cos(rad(q.a + turn)), s = 3 * Math.sin(rad(q.a + turn));
        return { a: { x: q.x - c, y: q.y - s }, b: { x: q.x + c, y: q.y + s } };
      }));
    const close = [...touching, ...aligned].filter((l) => {
      const c = closest(want, l);
      return Math.hypot(c.x - want.x, c.y - want.y) <= magnet;
    });
    const p = firstFree(corners(close), magnet) ?? firstFree(close.map((l) => closest(want, l)), magnet * 0.6);
    if (p) return { ...p, a: me.a };
  }
  if (free(want)) return { ...want, a: me.a };
  const p = firstFree([...edges.map((l) => closest(want, l)), ...corners(edges)], 1);
  return p ? { ...p, a: me.a } : null;
}

// ---------- pushing tiles apart ----------

interface Walls { x0: number; y0: number; x1: number; y1: number }

/** Moves two tiles (or one tile and a wall) apart along the normal (nx, ny) at contact point c. */
function push(p: Square | null, q: Square, cx: number, cy: number, nx: number, ny: number, depth: number, turn: boolean) {
  const lever = (t: Square) => (cx - t.x) * ny - (cy - t.y) * nx;
  const lp = p && turn ? lever(p) : 0, lq = turn ? lever(q) : 0;
  const k = depth / ((p ? 1 + 6 * lp * lp : 0) + 1 + 6 * lq * lq); // 6 = 1 / moment of inertia of a unit square
  const deg = (6 * k * 180) / Math.PI;
  if (p) { p.x -= nx * k; p.y -= ny * k; p.a -= deg * lp; }
  q.x += nx * k; q.y += ny * k; q.a += deg * lq;
}

/** Resolves one overlapping pair; returns how deep it was. */
function separate(p: Square, q: Square, turn: boolean): number {
  let best = Infinity, ref = p, inc = q, nx = 0, ny = 0;
  for (const [r, o] of [[p, q], [q, p]] as const) {
    const c = Math.cos(rad(r.a)), s = Math.sin(rad(r.a));
    const reach = 0.5 + halfWidth(o.a - r.a);
    const dx = o.x - r.x, dy = o.y - r.y;
    for (const [ax, ay] of [[c, s], [-s, c]]) {
      const along = dx * ax + dy * ay;
      const d = reach - Math.abs(along);
      if (d <= 0) return 0;
      if (d < best - 1e-9) { best = d; ref = r; inc = o; nx = along < 0 ? -ax : ax; ny = along < 0 ? -ay : ay; }
    }
  }
  // Clip the incoming side to the face it hits; weight both ends by depth to get one contact point.
  const pts = corners(inc).map(([x, y]) => {
    const rx = x - ref.x, ry = y - ref.y;
    return { depth: 0.5 - (rx * nx + ry * ny), along: -rx * ny + ry * nx };
  }).sort((a, b) => b.depth - a.depth);
  const [a, b] = pts;
  const clip = (e: typeof a, f: typeof a) => {
    const lim = Math.max(-0.5, Math.min(0.5, e.along));
    const i = Math.abs(f.along - e.along) < 1e-12 ? 0 : (lim - e.along) / (f.along - e.along);
    return { along: lim, depth: Math.max(0, e.depth + i * (f.depth - e.depth)) };
  };
  const ca = clip(a, b), cb = clip(b, a);
  const sum = ca.depth + cb.depth || 1;
  const along = sum === 1 && ca.depth + cb.depth === 0 ? a.along : (ca.along * ca.depth + cb.along * cb.depth) / sum;
  push(ref, inc, ref.x + nx * 0.5 - ny * along, ref.y + ny * 0.5 + nx * along, nx, ny, best, turn);
  return best;
}

function intoWalls(q: Square, w: Walls, turn: boolean): number {
  let worst = 0;
  for (const [nx, ny, off] of [[1, 0, w.x0], [-1, 0, -w.x1], [0, 1, w.y0], [0, -1, -w.y1]]) {
    let sum = 0, cx = 0, cy = 0, depth = 0;
    for (const [x, y] of corners(q)) {
      const d = off - (x * nx + y * ny);
      if (d > 0) { sum += d; cx += x * d; cy += y * d; depth = Math.max(depth, d); }
    }
    if (depth > 0) push(null, q, cx / sum, cy / sum, nx, ny, depth, turn);
    worst = Math.max(worst, depth);
  }
  return worst;
}

/** Pushes tiles apart, in place, until nothing overlaps by more than tol. */
function relax(tiles: Square[], w: Walls, turn: boolean, rounds: number, tol: number): boolean {
  for (let r = 0; r < rounds; r++) {
    let worst = 0;
    for (let i = 0; i < tiles.length; i++)
      for (let j = i + 1; j < tiles.length; j++)
        if (near(tiles[i], tiles[j])) worst = Math.max(worst, separate(tiles[i], tiles[j], turn));
    for (const q of tiles) worst = Math.max(worst, intoWalls(q, w, turn));
    if (worst < tol) return true;
  }
  return false;
}

/** Spreads the centres just enough to turn leftover overlaps (≤ tol) into real gaps. */
function spread(tiles: Square[], tol: number): void {
  const b = boxAround(tiles), cx = b.x + b.s / 2, cy = b.y + b.s / 2, k = 1 + 2 * tol;
  for (const q of tiles) { q.x = cx + (q.x - cx) * k; q.y = cy + (q.y - cy) * k; }
}

/** Makes room after a tile was turned: neighbours slide away but keep their angles. Null if there's no room. */
export function makeRoom(tiles: Square[], size: number): Square[] | null {
  if (isValid(tiles) && tiles.every((q) => { const h = halfWidth(q.a); return q.x >= h && q.y >= h && q.x <= size - h && q.y <= size - h; })) return tiles;
  const out = clone(tiles), tol = 1e-6;
  if (!relax(out, { x0: 0, y0: 0, x1: size, y1: size }, false, 3000, tol)) return null;
  spread(out, tol);
  return isValid(out) ? out : null;
}

/**
 * "Squeeze": shrinks the box in ever smaller steps, letting tiles slide and turn a little.
 * One press moves a tile at most `reach`, so it tidies a layout but never finds a new one.
 * Call step() repeatedly; it returns the tiles so far and whether it's finished.
 */
export function squeezer(start: Square[], size: number, reach = 0.3) {
  const tol = 2e-6;
  let best = clone(start), side = boxAround(best).s, delta = 0.03;
  return {
    step(): { tiles: Square[]; done: boolean } {
      const b = boxAround(best, size), t = b.s - delta, x0 = b.x + delta / 2, y0 = b.y + delta / 2;
      const next = clone(best);
      let ok = relax(next, { x0, y0, x1: x0 + t, y1: y0 + t }, true, 400, tol);
      if (ok) {
        spread(next, tol);
        const s = boxAround(next).s;
        ok = s < side - delta / 4 && isValid(next) &&
          next.every((q, i) => Math.hypot(q.x - start[i].x, q.y - start[i].y) <= reach && Math.abs(q.a - start[i].a) <= 12);
        if (ok) { best = next; side = s; }
      }
      if (!ok) delta /= 2;
      return { tiles: best, done: delta < 5e-5 };
    },
  };
}
