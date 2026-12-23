// German versions of the catalog's English credit lines.
//
// The catalog changes weekly, so translation is all or nothing per line: every word must be
// covered by a sentence or phrase below, otherwise the line stays in English.

/** The catalog breaks some sentences across lines; put them back together. */
export function joinBroken(lines: string[]): string[] {
  const out: string[] = [];
  for (const l of lines) {
    if (out.length && /(\b(by|and|the|also)|,)$/.test(out[out.length - 1])) out[out.length - 1] += " " + l;
    else out.push(l);
  }
  return out;
}

const M = String.raw`\$[^$]+\$`; // inline maths such as $s(37)$
const NAME = String.raw`(?:\p{Lu}[\p{L}.]*)(?: (?:de |von |van )?\p{Lu}[\p{L}.]*)+`;
const NAMES = `${NAME}(?:, ${NAME})*(?:,? and ${NAME})*`;

const MONTHS: Record<string, string> = {
  January: "Januar", February: "Februar", March: "März", April: "April", May: "Mai", June: "Juni", July: "Juli",
  August: "August", September: "September", October: "Oktober", November: "November", December: "Dezember",
};
const MONTH = Object.keys(MONTHS).join("|");
const DATE = `(?:(?:early|late) |(?:${MONTH})(?:[-/](?:${MONTH}))? )?\\d{4}(?:-\\d{4})?`;

const date = (d: string) =>
  d
    .replace("early", "Anfang")
    .replace("late", "Ende")
    .replace(/[A-Z][a-z]+/g, (m) => MONTHS[m] ?? m)
    .replace(/-/g, "/");
const inDate = (d: string) => (/^[A-Z]/.test(d) ? "im " : "") + date(d);
const names = (s: string) => s.replace(/,? and /g, " und ");

/** Sentences too irregular for the phrase rules. */
const sentences: Record<string, string> = {
  "Trivial.": "Trivial.",
  "Rigid.": "Starr.",
  "Explore group": "Gruppe erkunden",
  "Trivial — a perfect square.": "Trivial: eine Quadratzahl.",
  "Trivial grid packing; nothing better is known.": "Triviale Gitterpackung; nichts Besseres ist bekannt.",
  "Not yet analytically optimized.": "Noch nicht analytisch optimiert.",
  "Further improvement pending.": "Weitere Verbesserung steht aus.",
  "It's the first to have both of these properties.": "Sie ist die erste mit diesen beiden Eigenschaften.",
  "This is likely an irreducible primitive packing.": "Dies ist wahrscheinlich eine irreduzible primitive Packung.",
  "This is the first $s(n^2+2)$ that has the same side length as the best known $s(n^2+1)$, and is likely an irreducible primitive packing.":
    "Dies ist die erste Packung $s(n^2+2)$ mit derselben Seitenlänge wie die beste bekannte $s(n^2+1)$ und wahrscheinlich eine irreduzible primitive Packung.",
  "It's the second record-setting packing found that is doubly semi-primitive, i.e. has only non-rotated squares on its leftmost and rightmost sides, but has rotated square(s) poking into its top and bottom sides.":
    "Sie ist die zweite gefundene Rekordpackung, die doppelt semiprimitiv ist, d. h. ganz links und ganz rechts nur ungedrehte Quadrate hat, während oben und unten gedrehte Quadrate an den Rand stoßen.",
  "It is the first record-setting packing to use the same Pythagorean triple as the $s(104)$ found by David Ellsworth in December 2024 (the first competitively-intended packing found with a rational side length, though not record-setting).":
    "Sie ist die erste Rekordpackung mit demselben pythagoreischen Tripel wie $s(104)$ von David Ellsworth (Dezember 2024), der ersten ernsthaft auf einen Rekord zielenden Packung mit rationaler Seitenlänge, die allerdings kein Rekord war.",
  "It was foreshadowed just 3 days earlier by David Ellsworth finding an $s(104)$ with rational side length.":
    "Nur 3 Tage zuvor hatte sie sich angekündigt, als David Ellsworth eine Packung $s(104)$ mit rationaler Seitenlänge fand.",
  "Uses a rotational symmetry technique found by David W. Cantrell in January 2025, and the technique from the $s(293)$ improved by David W. Cantrell in January 2025.":
    "Nutzt eine Technik mit Rotationssymmetrie von David W. Cantrell (Januar 2025) und die Technik aus $s(293)$, verbessert von David W. Cantrell im Januar 2025.",
  "Adds an \"L\" to the $s(230)$ found and improved by David Ellsworth in January 2025, which uses a rotational symmetry technique found by David W. Cantrell in January 2025, and the technique from the $s(293)$ improved by David W. Cantrell in January 2025.":
    "Fügt ein „L“ zu $s(230)$ hinzu, gefunden und verbessert von David Ellsworth im Januar 2025; diese nutzt eine Technik mit Rotationssymmetrie von David W. Cantrell (Januar 2025) und die Technik aus $s(293)$, verbessert von David W. Cantrell im Januar 2025.",
  "Found by David W. Cantrell in January 2025 by switching to the rotationally symmetric form of adding an \"L\" to the $s(123)$ found and improved by David Ellsworth in December 2024 and improved by David W. Cantrell in January 2025 with a technique independently found by both David W. Cantrell and David Ellsworth.":
    "Gefunden von David W. Cantrell im Januar 2025 durch Wechsel zur rotationssymmetrischen Form der Ergänzung eines „L“ zu $s(123)$, gefunden und verbessert von David Ellsworth im Dezember 2024 und verbessert von David W. Cantrell im Januar 2025 mit einer Technik, die David W. Cantrell und David Ellsworth unabhängig voneinander fanden.",
  "Extends the $s(85)$ found by Erich Friedman in 1997 how the $s(66)$ found by Evert Stenlund in early 1980 extends $s(26)$.":
    "Erweitert $s(85)$ von Erich Friedman (1997) so, wie $s(66)$ von Evert Stenlund (Anfang 1980) $s(26)$ erweitert.",
  "Extends the alternative packing of the $s(18)$ found by Pertti Hämäläinen in 1980 found by Mats Gustafsson in 1981.":
    "Erweitert die Alternative von Mats Gustafsson (1981) zu $s(18)$ von Pertti Hämäläinen (1980).",
  "Originally found by David Ellsworth in December 2024, by combining two slightly modified copies of the $s(41)$ found by Joe DeVincentis in April 2014.":
    "Ursprünglich gefunden von David Ellsworth im Dezember 2024, durch Kombination zweier leicht veränderter Kopien von $s(41)$ von Joe DeVincentis (April 2014).",
  "Improved by Grigoriy Dyachkov in September 2026, working with Claude Opus 5 and Claude Fable 5, applying a similar improvement as that done to $s(69)$ in July 2026.":
    "Verbessert von Grigoriy Dyachkov im September 2026, in Zusammenarbeit mit Claude Opus 5 und Claude Fable 5, durch eine ähnliche Verbesserung wie die von $s(69)$ im Juli 2026.",
  "Found by Thomas Schadt in January 2026, using a simulated annealing program he wrote, starting from a cherry-picked state found by his earlier program (started from randomness) which reimplements the Gensane & Ryckelynck algorithm.":
    "Gefunden von Thomas Schadt im Januar 2026, mit einem selbst geschriebenen Simulated-Annealing-Programm, ausgehend von einem gezielt ausgewählten Zustand, den ein früheres eigenes Programm (mit zufälligem Startzustand) fand, das den Algorithmus von Gensane und Ryckelynck nachbildet.",
  "Found by David Ellsworth in December 2024 (including re-adapting the techniques from the $s(130)$ and $s(129)$/$s(206)$ he improved), by extending the $s(88)$ found by Erich Friedman in 1997, and adapting and extending the $s(37)$ improvement found by David W. Cantrell in September 2002.":
    "Gefunden von David Ellsworth im Dezember 2024 (unter anderem durch erneute Anpassung der Techniken aus den selbst verbesserten $s(130)$ und $s(129)$/$s(206)$), durch Erweiterung von $s(88)$ von Erich Friedman (1997) und durch Anpassung und Erweiterung der Verbesserung von $s(37)$ durch David W. Cantrell (September 2002).",
};

const PARTICIPLES: Record<string, string> = {
  found: "gefunden", proved: "bewiesen", improved: "verbessert", optimized: "optimiert", refined: "verfeinert",
  refound: "erneut gefunden", fixed: "korrigiert", drafted: "entworfen",
};
const P = `(${Object.keys(PARTICIPLES).join("|")})`;
const AUTHORS = `(${NAMES}|hmbelvedere)`;
const IMPROVEMENT = `(${M}) improvement found by (${NAMES}) in (${DATE})`;
const improvement = (m: string, who: string, d: string) => `der Verbesserung von ${m} durch ${names(who)} (${date(d)})`;
const PROGRAM = "Simulated-Annealing-Programm";
const count = (n: string) => `${n} ${n === "1" ? "Quadrat" : "Quadrate"}`;
const NUMBERS: Record<string, string> = {
  two: "zwei", three: "drei", four: "vier", five: "fünf", six: "sechs", seven: "sieben", eight: "acht",
};
const NUMBER = `(${Object.keys(NUMBERS).join("|")})`;

type Rule = [pattern: string, german: string | ((...groups: string[]) => string)];

/** Tried in order at each position; the first match wins. German word order follows the English. */
const phrases: Rule[] = [
  // who and when
  [`${P}, ${P}, and ${P} by (${NAMES})`, (a, b, c, who) => `${PARTICIPLES[a]}, ${PARTICIPLES[b]} und ${PARTICIPLES[c]} von ${names(who)}`],
  [`${P}(?: and |/)${P} by ${AUTHORS}`, (a, b, who) => `${PARTICIPLES[a]} und ${PARTICIPLES[b]} von ${names(who)}`],
  [`independently found by both (${NAMES})`, (who) => `unabhängig voneinander gefunden von ${names(who)}`],
  [`${P} independently by both (${NAMES})`, (p, who) => `unabhängig voneinander ${PARTICIPLES[p]} von ${names(who)}`],
  [`${P} independently by (${NAMES})`, (p, who) => `unabhängig ${PARTICIPLES[p]} von ${names(who)}`],
  [`${P} again by (${NAMES})`, (p, who) => `erneut ${PARTICIPLES[p]} von ${names(who)}`],
  [`found first by (${NAMES})`, (who) => `zuerst gefunden von ${names(who)}`],
  [`originally found by (${NAMES})`, (who) => `ursprünglich gefunden von ${names(who)}`],
  [`(${M})(?: packing)? found by (${NAMES}) in (${DATE})`, (m, who, d) => `${m} von ${names(who)} (${date(d)})`],
  [`(${M}) found by (${NAMES})`, (m, who) => `${m} von ${names(who)}`],
  [`(${M}) he found/improved in (${DATE})`, (m, d) => `${m} (selbst gefunden bzw. verbessert, ${date(d)})`],
  [`(${M}) he found in (${DATE})`, (m, d) => `${m} (selbst gefunden, ${date(d)})`],
  [`(${M}) he found`, (m) => `${m} (selbst gefunden)`],
  [`(${M}) ${P} by (${NAMES})`, (m, p, who) => `${m}, ${PARTICIPLES[p]} von ${names(who)}`],
  [`(${M}) ${P}(?: and |/)${P} by (${NAMES})`, (m, a, b, who) => `${m}, ${PARTICIPLES[a]} und ${PARTICIPLES[b]} von ${names(who)}`],
  [`${P} by ${AUTHORS}`, (p, who) => `${PARTICIPLES[p]} von ${names(who)}`],
  [`and (${NAMES}) in (${DATE})`, (who, d) => `und von ${names(who)} ${inDate(d)}`],
  [`in (${DATE})(?:,| and)(?: in)? (${DATE}),? and (?:in )?(${DATE})`, (a, b, c) => `${inDate(a)}, ${inDate(b)} und ${inDate(c)}`],
  [`in (${DATE}) and (?:in )?(${DATE})`, (a, b) => `${inDate(a)} und ${inDate(b)}`],
  [`in (${DATE})`, inDate],
  ["between (\\d{4}) and (\\d{4})", (a, b) => `zwischen ${a} und ${b}`],
  ["respectively", "in dieser Reihenfolge"],

  // with what
  [`using his modified version (?:(#\\d) )?of Thomas Schadt's simulated annealing program`, (v) =>
    `mit einer eigenen modifizierten Version${v ? ` ${v}` : ""} von Thomas Schadts ${PROGRAM}`],
  ["using a simulated annealing program he wrote", `mit einem selbst geschriebenen ${PROGRAM}`],
  ["using a computer program (?:he|they) wrote followed by manual optimization", "mit einem selbst geschriebenen Computerprogramm und anschließender Optimierung von Hand"],
  ["using a computer program (?:he|they) wrote", "mit einem selbst geschriebenen Computerprogramm"],
  ["using a L-BFGS program he wrote", "mit einem selbst geschriebenen L-BFGS-Programm"],
  ["using an undisclosed iterative method \\(probably with AI\\)", "mit einer nicht offengelegten iterativen Methode (vermutlich mit KI)"],
  ["using an evolutionary beam search with simulated annealing", "mit einer evolutionären Beam-Suche mit Simulated Annealing"],
  ["using unspecified method", "mit einer nicht genannten Methode"],
  ["(?:using|with) ((?:ChatGPT|GPT)-[\\d.]+(?: Sol| Astra)?)", (m) => `mit ${m}`],
  ["and ((?:ChatGPT|GPT)-[\\d.]+(?: Sol| Astra)?)", (m) => `und ${m}`],
  ["and (Claude (?:Opus|Fable|Sonnet) [\\d.]+)", (m) => `und ${m}`],
  ["working with unspecified AI", "in Zusammenarbeit mit einer nicht genannten KI"],
  ["working with ((?:Claude (?:Opus|Fable|Sonnet) [\\d.]+)|(?:GPT-[\\d.]+(?: Sol| Astra)?))", (m) => `in Zusammenarbeit mit ${m}`],
  ['with help from "TheMagicAnimals"', "mit Hilfe von „TheMagicAnimals“"],
  ["\\(statistics gathered\\)", "(mit erhobener Statistik)"],
  ["\\(see SVG source\\)", "(siehe SVG-Quelltext)"],

  // starting from what
  ["starting from randomness", "ausgehend von einem Zufallszustand"],
  [`starting from the latest (${M}) as of (${DATE})`, (m, d) => `ausgehend von der neuesten Packung ${m} (Stand ${date(d)})`],
  ["starting from(?: the)?", "ausgehend von"],
  ["with (\\d+) squares? removed and (\\d+) straightened", (a, b) => `wobei ${count(a)} entfernt und ${b} gerade ausgerichtet wurden`],
  ["with (\\d+) squares? removed", (a) => `wobei ${count(a)} entfernt ${a === "1" ? "wurde" : "wurden"}`],
  [`(${M}) converted in (${DATE}) from the`, (m, d) => `${m}, umgewandelt ${inDate(d)} aus`],
  [`converted in (${DATE}) from the`, (d) => `umgewandelt ${inDate(d)} aus`],

  // built on what
  [`(?:by )?adapting(?: and |/)extending the ${IMPROVEMENT}`, (m, w, d) => `durch Anpassung und Erweiterung ${improvement(m, w, d)}`],
  [`(?:by )?adapting the ${IMPROVEMENT}`, (m, w, d) => `durch Anpassung ${improvement(m, w, d)}`],
  [`by adapting and extending the ${IMPROVEMENT}`, (m, w, d) => `durch Anpassung und Erweiterung ${improvement(m, w, d)}`],
  [`and the ${IMPROVEMENT}`, (m, w, d) => `und ${improvement(m, w, d)}`],
  [`adapts and extends the (${M}) improvement found by (${NAMES}) in (${DATE})`, (m, w, d) =>
    `passt die Verbesserung von ${m} durch ${names(w)} (${date(d)}) an und erweitert sie`],
  ["(?:by )?adapting a technique from the", "durch Anpassung einer Technik aus"],
  ["(?:by )?adapting the technique from the", "durch Anpassung der Technik aus"],
  ["(?:and )?using the technique from the", "mit der Technik aus"],
  ["(?:by )?extending the", "durch Erweiterung von"],
  ["improving upon the", "als Verbesserung von"],
  ["(?:by )?combining two copies of the", "durch Kombination zweier Kopien von"],
  ["combines two copies of the", "kombiniert zwei Kopien von"],
  [`(?:by )?continuing a pattern found by (${NAMES}) in (${DATE})`, (w, d) => `durch Fortsetzung eines Musters von ${names(w)} (${date(d)})`],
  [`that continues a pattern found by (${NAMES}) in (${DATE})`, (w, d) => `, das ein Muster von ${names(w)} (${date(d)}) fortsetzt`],
  [`continues a pattern found by (${NAMES}) in (${DATE})`, (w, d) => `setzt ein Muster von ${names(w)} (${date(d)}) fort`],
  [`which continues the (${M}), (${M}) series found by (${NAMES}) in (${DATE})`, (a, b, w, d) =>
    `, das die Reihe ${a}, ${b} von ${names(w)} (${date(d)}) fortsetzt`],
  [`continues the (${M}), (${M}) series found by (${NAMES}) in (${DATE})`, (a, b, w, d) => `setzt die Reihe ${a}, ${b} von ${names(w)} (${date(d)}) fort`],
  [`which extended the`, ", das eine Erweiterung war von"],
  [`based on packing found by (${NAMES}) in (${DATE})`, (w, d) => `basiert auf einer Packung von ${names(w)} (${date(d)})`],
  ["based on the", "basierend auf"],
  [`similar to the packing found by (${NAMES}) in (${DATE})`, (w, d) => `ähnlich der Packung von ${names(w)} (${date(d)})`],
  ["unimproved form similar to the", "nicht verbesserte Form, ähnlich zu"],
  ["similar to the", "ähnlich zu"],
  ["resembles the", "ähnelt"],
  ["is an alternative packing for an extension of the", "ist eine alternative Packung zu einer Erweiterung von"],
  ["improve[sd] upon the", "verbessert"],
  ["unextends the", "macht die Erweiterung rückgängig bei"],
  ["extend(?:s|ed) the", "erweitert"],
  ["beats the (\\$[^$]+\\$) Göbel (square|strip)", (m, k) => `schlägt ${k === "square" ? "das Göbel-Quadrat" : "den Göbel-Streifen"} ${m}`],
  [`now adds an "L" to(?: the)? (${M}) found by (${NAMES}) and improved by (${NAMES})`, (m, a, b) =>
    `fügt nun ein „L“ zu ${m} hinzu, gefunden von ${names(a)} und verbessert von ${names(b)}`],
  [`adds an "L" to(?: the)?`, "entsteht durch ein zusätzliches „L“ aus"],
  [`adds ${NUMBER} "L"s to(?: the)?`, (n) => `entsteht durch ${NUMBERS[n]} zusätzliche „L“ aus`],
  [`this alternative, converting the (${M}) augmented by ${NUMBER} "L"s into a primitive packing, found by (${NAMES})`, (m, n, w) =>
    `diese Alternative, die ${m} mit ${NUMBERS[n]} ergänzten „L“ in eine primitive Packung umwandelt, gefunden von ${names(w)}`],
  [`pictured alternative with minimal rotated squares found by (${NAMES})`, (w) => `abgebildete Alternative mit möglichst wenigen gedrehten Quadraten, gefunden von ${names(w)}`],
  [`polynomial root solution found by (${NAMES})`, (w) => `Lösung als Polynomnullstelle, gefunden von ${names(w)}`],
  [`improvement by (${NAMES}) pending`, (w) => `Verbesserung durch ${names(w)} steht aus`],
  ["this new technique, which will need to be applied to about (\\d+) additional packings previously thought to be finished,", (n) =>
    `diese neue Technik, die noch auf etwa ${n} weitere, bisher als abgeschlossen geltende Packungen anzuwenden ist, wurde`],

  // records and conjectures
  [`this is the (first|second|third) record-setting packing found with a rational side length, thanks to the Pythagorean triple (${M}) determining its tilt angle`, (k, m) =>
    `dies ist die ${({ first: "erste", second: "zweite", third: "dritte" } as Record<string, string>)[k]} gefundene Rekordpackung mit rationaler Seitenlänge, dank des pythagoreischen Tripels ${m}, das ihren Drehwinkel bestimmt`],
  ["(?:this is )?the (first|second|third|fourth|fifth) record-setting packing found that is doubly semi-primitive", (k) =>
    `die ${({ first: "erste", second: "zweite", third: "dritte", fourth: "vierte", fifth: "fünfte" } as Record<string, string>)[k]} gefundene Rekordpackung, die doppelt semiprimitiv ist`],
  [`(bounds|bounded) the (${M}) conjecture to (${M})`, (v, a, b) => `${v === "bounds" ? "beschränkt" : "beschränkte"} die Vermutung ${a} auf ${b}`],
  [`(bounds|bounded) (${M}) to (${M})`, (v, a, b) => `${v === "bounds" ? "beschränkt" : "beschränkte"} ${a} auf ${b}`],
  [`shows (${M}) for (${M})`, (a, b) => `zeigt ${a} für ${b}`],
  ["see also", "siehe auch"],
  ["none of which are optimal", "von denen keine optimal ist"],

  // glue
  ["including", "unter anderem"],
  [`and the (?=${M})`, "und "],
  ["and(?= )", "und"],
  [M, (m) => m],
  ["[,;.:() ]", (c) => c],
];

const rules = phrases.map(([src, german]) => ({ re: new RegExp(src + "(?![\\p{L}\\d])", "uy"), german }));
// Punctuation may be followed directly by a word, so it skips the word-boundary check above.
rules[rules.length - 1].re = new RegExp(phrases[phrases.length - 1][0], "uy");

function translateSentence(s: string): string | null {
  if (sentences[s]) return sentences[s];
  // Rules are written in lower case; only the first letter of a sentence differs.
  const src = s[0].toLowerCase() + s.slice(1);
  let out = "";
  let at = 0;
  next: while (at < src.length) {
    for (const { re, german } of rules) {
      re.lastIndex = at;
      const m = re.exec(src);
      if (!m) continue;
      out += typeof german === "string" ? german : german(...(m.length > 1 ? m.slice(1) : [m[0]]));
      at = re.lastIndex;
      continue next;
    }
    return null;
  }
  out = out.replace(/ ,/g, ",").replace(/,{2,}/g, ",").replace(/, und /g, " und ").replace(/\) \(/g, "; ");
  return out[0].toUpperCase() + out.slice(1);
}

/** German version of a catalog credit, or null if any part of it isn't covered. */
export function creditInGerman(line: string): string | null {
  // Split after a full stop, but not after an initial such as "W." or "M.Z.".
  const parts = line.trim().replace(/\s+/g, " ").split(/(?<=[^\p{Lu}]\.)\s+(?=\p{Lu})/u).map(translateSentence);
  return parts.includes(null) ? null : parts.join(" ");
}
