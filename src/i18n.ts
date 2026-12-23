// All interface text, in English and German. `Messages` is derived from the English
// dictionary, so a missing or misspelt German entry fails the type check.

export type Lang = "en" | "de";

const en = {
  locale: "en-GB",
  decimal: ".",
  title: "Squares in a square",
  description: "The best known ways to pack n unit squares into the smallest possible square.",
  switchTo: "Switch to German",

  navPlate: "Plate",
  navGallery: "All packings",
  navAbout: "What is this?",
  navPlay: "Play",
  switchTheme: "Switch colour theme",
  themes: { system: "Auto", light: "Light", dark: "Dark" },

  creditHtml: (url: string) =>
    `Every packing here comes from <a href="${url}" target="_blank" rel="noopener">David Ellsworth's <i>Squares in Squares</i> catalog</a>, which grew out of Erich Friedman's original compilation. Credit for each packing belongs to the people named on its page. This site redraws the catalog's diagrams; for the authoritative record, go there.`,
  fetched: (date: string) => `Data fetched ${date}.`,
  sourceCode: "Source code",

  status: {
    proven: "Proved optimal",
    open: "Best known; not proved optimal",
    trivial: "Grid packing; nothing better known",
  },

  stageLabel: "Packing diagram. Scroll to zoom, drag to pan, 0 to reset.",
  zoomIn: "Zoom in",
  zoomOut: "Zoom out",
  zoomReset: "Reset view",
  zoomFit: "Fit",
  stripLabel: (max: number) => `Every n from 1 to ${max}`,
  stripHelp: "How much each packing exceeds the area bound √n. Click or drag to move between n.",
  stripKey: { proven: "proved", open: "open", trivial: "grid" },
  legend: { tilted: "tilted", flat: "axis-aligned", spare: "unused slot" },

  count: "Number of squares",
  countHint: "Type a number and press Enter (/)",
  prev: "Previous n",
  prevHint: "Previous (←)",
  next: "Next n",
  nextHint: "Next (→)",
  rigid: "Rigid: no square can move, even slightly.",
  exactDegree: (d: number) => `Exact value: a root of a degree-${d} polynomial.`,
  showPoly: "Show the polynomial",
  shared: (ns: number[], empty: number) =>
    `The catalog shows one picture for n = ${ns.join(" and ")}${empty ? `; this n leaves ${empty === 1 ? "one slot" : `${empty} slots`} empty` : ""}.`,
  areaBound: "Area bound √n",
  gridSide: "Grid ⌈√n⌉",
  saved: "Saved vs grid",
  emptyArea: "Empty area",
  percent: (p: string) => `${p}%`,
  tiltedSquares: "Tilted squares",
  ofTotal: (a: number, b: number) => `${a} of ${b}`,
  issue: (detail: string) => detail,
  geometryWarning: (issues: string) => `This packing failed the geometry check: ${issues}. The data may be wrong.`,
  overlayGrid: (k: number) => `Overlay the ${k} × ${k} grid`,
  variants: "Equally good packings",
  pictured: "Pictured",
  alternative: "Alternative",
  copy: "Copy coordinates",
  download: "Download SVG",
  openCatalog: "Open in catalog",
  sourceNotes: "Source notes from the SVG",

  noPacking: (n: string, max: number) => `No packing for n = ${n}. Try 1–${max}, or a larger n from the gallery.`,
  copied: (n: number) => `Copied ${n} ${n === 1 ? "square" : "squares"} as JSON.`,
  clipboardBlocked: "Clipboard is blocked here; use Download SVG instead.",
  downloaded: "Downloaded.",

  square: (i: number) => `Square ${i}`,
  centre: (x: string, y: string) => `centre (${x}, ${y})`,
  notTilted: "not tilted",
  tiltedBy: (a: string) => `tilted ${a}°`,

  filters: { nontrivial: "Not a plain grid", open: "Open", proven: "Proved", all: "Every n" },
  filterLabel: "Show",
  shown: (n: number) => `${n} shown`,
  galleryTitle: (max: number) => `Best known packings, n = 1 to ${max}`,
  galleryIntro:
    "Each plate is the smallest square anyone has found that holds n unit squares. A tombstone ∎ marks a packing proved optimal; a hollow □ marks one that might still be beaten.",
  larger: "Larger cases",
  largerIntro: "A few much larger n the catalog records because they beat the grid in unusual ways.",

  intro: {
    title: "How small a box can you use?",
    question:
      "You have some square tiles, all the same size. What is the smallest square box they all fit in? You may turn the tiles, but they can't overlap.",
    unsolved:
      "It sounds easy, but for many numbers of tiles, nobody knows if the best box found so far is really the smallest. Not even for 17!",
    keyHtml:
      "<b>n</b> is the number of tiles: just count them! <b>s</b> is how wide the box is. One tile is 1 wide, so <b>s</b>&nbsp;=&nbsp;2 means two tiles fit side by side. Blue tiles are turned.",
    close: "Got it",
    four: "4 tiles fit perfectly. No space is wasted.",
    looseFive: "5 tiles need a bigger box. Now there are big gaps.",
    five: "Turn one tile, and a smaller box works!",
    tryIt: "Try it yourself",
  },

  play: {
    title: "Make the box small",
    how: "Drag the tiles closer together. Tap a tile and pull its round handle to turn it. The box always fits around all the tiles: how small can you make it?",
    levels: "Levels",
    tilesHtml: (n: number) => `${n} <span>tiles</span>`,
    board: (n: number) => `Board with ${n} tiles`,
    tile: (i: number, angle: string) => `Tile ${i}, ${angle === "0" ? "straight" : `turned ${angle}°`}`,
    stars: (k: number) => `${k} of 3 stars`,
    best: "Your best",
    grid: "Plain grid",
    record: "Record",
    squeeze: "Squeeze",
    squeezeHelp: "Squeeze pushes the tiles together, but only a little. Finding a good pattern is up to you.",
    keys: "Keyboard: Tab picks a tile, arrow keys move it, Q and E turn it. Hold Shift for bigger steps.",
    turnLeft: "Turn left by 1°",
    turnRight: "Turn right by 1°",
    restart: "Start over",
    showRecord: "Show the record",
    zero: (k: number) => `First goal: a box that is ${k} wide.`,
    one: (k: number) => `As good as the plain grid! Can you get below ${k}? Try turning a tile.`,
    two: "You beat the grid! Now get close to the record.",
    matched: "Amazing, you matched the record!",
    three: "Wow, you're within 1% of the record!",
    perfect: "Perfect! No smaller box is possible.",
    next: (n: number) => `Try ${n} tiles`,
    tight: "That's as tight as this pattern gets. Move or turn a tile, then squeeze again.",
    noRoom: "There's no room for the tile there, so it went back.",
    newRecord: "This could be a new record! Copy the coordinates and compare them with the catalog.",
    noClipboard: "Your browser didn't allow copying.",
  },
};

export type Messages = typeof en;

const de: Messages = {
  locale: "de-DE",
  decimal: ",",
  title: "Quadrate im Quadrat",
  description: "Die besten bekannten Packungen von n Einheitsquadraten in ein möglichst kleines Quadrat.",
  switchTo: "Zu Englisch wechseln",

  navPlate: "Einzelansicht",
  navGallery: "Alle Packungen",
  navAbout: "Was ist das?",
  navPlay: "Spielen",
  switchTheme: "Farbschema wechseln",
  themes: { system: "Auto", light: "Hell", dark: "Dunkel" },

  creditHtml: (url) =>
    `Alle Packungen stammen aus <a href="${url}" target="_blank" rel="noopener">David Ellsworths Katalog <i lang="en">Squares in Squares</i></a>, der aus Erich Friedmans ursprünglicher Sammlung hervorgegangen ist. Die Anerkennung für jede Packung gebührt den Personen, die auf ihrer Seite genannt sind. Diese Website zeichnet die Diagramme des Katalogs neu; maßgeblich ist der Katalog selbst.`,
  fetched: (date) => `Datenstand: ${date}.`,
  sourceCode: "Quellcode",

  status: {
    proven: "Optimalität bewiesen",
    open: "Beste bekannte; Optimalität nicht bewiesen",
    trivial: "Gitterpackung; nichts Besseres bekannt",
  },

  stageLabel: "Diagramm der Packung. Scrollen zum Zoomen, Ziehen zum Verschieben, 0 zum Zurücksetzen.",
  zoomIn: "Vergrößern",
  zoomOut: "Verkleinern",
  zoomReset: "Ansicht zurücksetzen",
  zoomFit: "Einpassen",
  stripLabel: (max) => `Alle n von 1 bis ${max}`,
  stripHelp: "Wie weit jede Packung über der Flächenschranke √n liegt. Klicke oder ziehe, um n zu wechseln.",
  stripKey: { proven: "bewiesen", open: "offen", trivial: "Gitter" },
  legend: { tilted: "gedreht", flat: "achsenparallel", spare: "freier Platz" },

  count: "Anzahl der Quadrate",
  countHint: "Zahl eingeben und Enter drücken (/)",
  prev: "Vorheriges n",
  prevHint: "Zurück (←)",
  next: "Nächstes n",
  nextHint: "Weiter (→)",
  rigid: "Starr: Kein Quadrat lässt sich auch nur minimal bewegen.",
  exactDegree: (d) => `Exakter Wert: eine Nullstelle eines Polynoms vom Grad ${d}.`,
  showPoly: "Polynom anzeigen",
  shared: (ns, empty) =>
    `Der Katalog zeigt ein gemeinsames Bild für n = ${ns.join(" und ")}${empty ? `; bei diesem n ${empty === 1 ? "bleibt ein Platz" : `bleiben ${empty} Plätze`} frei` : ""}.`,
  areaBound: "Flächenschranke √n",
  gridSide: "Gitter ⌈√n⌉",
  saved: "Ersparnis zum Gitter",
  emptyArea: "Leere Fläche",
  percent: (p) => `${p} %`,
  tiltedSquares: "Gedrehte Quadrate",
  ofTotal: (a, b) => `${a} von ${b}`,
  issue: (detail) =>
    detail
      .replace(/^expected (\d+) squares, got (\d+)$/, "$1 Quadrate erwartet, $2 gefunden")
      .replace(/^square (\d+) sticks out by (.+)$/, "Quadrat $1 ragt um $2 hinaus")
      .replace(/^squares (\d+) & (\d+) overlap by (.+)$/, "Quadrate $1 und $2 überlappen um $3")
      .replace(/(\d)\.(\d)/g, "$1,$2"),
  geometryWarning: (issues) => `Diese Packung hat die Geometrieprüfung nicht bestanden: ${issues}. Die Daten könnten falsch sein.`,
  overlayGrid: (k) => `${k} × ${k}-Gitter einblenden`,
  variants: "Gleich gute Packungen",
  pictured: "Abgebildet",
  alternative: "Alternative",
  copy: "Koordinaten kopieren",
  download: "SVG herunterladen",
  openCatalog: "Im Katalog öffnen",
  sourceNotes: "Quellenangaben aus der SVG-Datei (englisch)",

  noPacking: (n, max) => `Keine Packung für n = ${n}. Versuche 1–${max} oder ein größeres n aus der Übersicht.`,
  copied: (n) => `${n} ${n === 1 ? "Quadrat" : "Quadrate"} als JSON kopiert.`,
  clipboardBlocked: "Die Zwischenablage ist hier gesperrt; nutze stattdessen „SVG herunterladen“.",
  downloaded: "Heruntergeladen.",

  square: (i) => `Quadrat ${i}`,
  centre: (x, y) => `Mittelpunkt (${x}; ${y})`,
  notTilted: "nicht gedreht",
  tiltedBy: (a) => `um ${a}° gedreht`,

  filters: { nontrivial: "Kein einfaches Gitter", open: "Offen", proven: "Bewiesen", all: "Alle n" },
  filterLabel: "Anzeigen",
  shown: (n) => `${n} angezeigt`,
  galleryTitle: (max) => `Beste bekannte Packungen, n = 1 bis ${max}`,
  galleryIntro:
    "Jedes Bild zeigt das kleinste bisher gefundene Quadrat, in das n Einheitsquadrate passen. Ein ausgefülltes ∎ markiert eine Packung, deren Optimalität bewiesen ist; ein leeres □ eine, die vielleicht noch zu schlagen ist.",
  larger: "Größere Fälle",
  largerIntro: "Einige viel größere n, die der Katalog aufführt, weil sie das Gitter auf ungewöhnliche Weise schlagen.",

  intro: {
    title: "Wie klein kann die Kiste sein?",
    question:
      "Du hast quadratische Plättchen, alle gleich groß. Was ist die kleinste quadratische Kiste, in die sie alle passen? Du darfst die Plättchen drehen, aber sie dürfen sich nicht überlappen.",
    unsolved:
      "Das klingt einfach, aber für viele Anzahlen von Plättchen weiß niemand, ob die beste bisher gefundene Kiste wirklich die kleinste ist. Nicht einmal für 17!",
    keyHtml:
      "<b>n</b> ist die Anzahl der Plättchen: einfach zählen! <b>s</b> ist die Breite der Kiste. Ein Plättchen ist 1 breit, also passen bei <b>s</b>&nbsp;=&nbsp;2 zwei Plättchen nebeneinander. Blaue Plättchen sind gedreht.",
    close: "Alles klar",
    four: "4 Plättchen passen genau. Kein Platz wird verschwendet.",
    looseFive: "5 Plättchen brauchen eine größere Kiste. Jetzt gibt es große Lücken.",
    five: "Dreh ein Plättchen, und eine kleinere Kiste reicht!",
    tryIt: "Probier es selbst",
  },

  play: {
    title: "Mach die Kiste klein",
    how: "Schieb die Plättchen näher zusammen. Tipp ein Plättchen an und zieh am runden Griff, um es zu drehen. Die Kiste passt sich immer allen Plättchen an: Wie klein bekommst du sie?",
    levels: "Level",
    tilesHtml: (n) => `${n} <span>Plättchen</span>`,
    board: (n) => `Spielfeld mit ${n} Plättchen`,
    tile: (i, angle) => `Plättchen ${i}, ${angle === "0" ? "gerade" : `um ${angle}° gedreht`}`,
    stars: (k) => `${k} von 3 Sternen`,
    best: "Dein Bestwert",
    grid: "Einfaches Gitter",
    record: "Rekord",
    squeeze: "Zusammendrücken",
    squeezeHelp: "Zusammendrücken schiebt die Plättchen nur ein kleines Stück. Ein gutes Muster musst du selbst finden.",
    keys: "Tastatur: Tab wählt ein Plättchen, die Pfeiltasten schieben es, Q und E drehen es. Mit Umschalt geht es in größeren Schritten.",
    turnLeft: "Um 1° nach links drehen",
    turnRight: "Um 1° nach rechts drehen",
    restart: "Neu anfangen",
    showRecord: "Rekord anzeigen",
    zero: (k) => `Erstes Ziel: eine Kiste, die ${k} breit ist.`,
    one: (k) => `So gut wie das einfache Gitter! Schaffst du weniger als ${k}? Dreh mal ein Plättchen.`,
    two: "Du hast das Gitter geschlagen! Jetzt ran an den Rekord.",
    matched: "Fantastisch, du hast den Rekord erreicht!",
    three: "Wow, du bist höchstens 1 % vom Rekord entfernt!",
    perfect: "Perfekt! Kleiner geht die Kiste nicht.",
    next: (n) => `Probier ${n} Plättchen`,
    tight: "Enger geht es mit diesem Muster nicht. Verschieb oder dreh ein Plättchen und drück dann noch einmal zusammen.",
    noRoom: "Dort ist kein Platz für das Plättchen, darum ist es wieder zurück.",
    newRecord: "Das könnte ein neuer Rekord sein! Kopiere die Koordinaten und vergleiche sie mit dem Katalog.",
    noClipboard: "Dein Browser hat das Kopieren nicht erlaubt.",
  },
};

const messages: Record<Lang, Messages> = { en, de };

function initialLang(): Lang {
  try {
    const saved = localStorage.getItem("lang");
    if (saved === "en" || saved === "de") return saved;
  } catch {}
  for (const l of navigator.languages ?? [navigator.language]) {
    const base = l.toLowerCase().split("-")[0];
    if (base === "en" || base === "de") return base;
  }
  return "en";
}

export let lang: Lang = initialLang();
/** Text in the current language. */
export let t: Messages = messages[lang];

function applyToDocument() {
  document.documentElement.lang = lang;
  document.querySelector('meta[name="description"]')?.setAttribute("content", t.description);
}
applyToDocument();

export function setLang(next: Lang) {
  lang = next;
  t = messages[next];
  try { localStorage.setItem("lang", next); } catch {}
  applyToDocument();
}

/** Fixed-point number with the current language's decimal separator. */
export const fixed = (x: number, digits: number) => x.toFixed(digits).replace(".", t.decimal);
