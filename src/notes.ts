// Short hand-written notes for notable n. Kept to facts from the catalog and its sources.

import type { Lang } from "./i18n.ts";

const en = {
  5: "The first n where tilting a square helps: four squares in the corners and one at 45° in the middle beat the 3 × 3 grid.",
  10: "Found by Göbel in 1979, but proving nothing smaller works took until Stromquist in 2003.",
  11: "Trump's 1979 packing is still listed as best known, not proved. A computer-checked (Lean) proof of its optimality was announced in autumn 2026; the catalog doesn't mark it proved yet.",
  17: "Seventeen is the strangest of the small cases. Bidwell's 1998 arrangement tilts its squares at two unrelated angles (about 39.80° and 36.62°), and its side length is a root of a degree-18 polynomial. Nobody has beaten it in almost three decades, and nobody has proved it can't be beaten.",
  18: "Two different packings tie here. The side length has a tidy closed form, 7/2 + √7/2, and the pictured version keeps as few squares tilted as possible.",
  19: "Like 17 and 18, this one sits just below the 5 × 5 grid and is still open. Its side is 3 + 4√2/3.",
};

const de: Record<keyof typeof en, string> = {
  5: "Das erste n, bei dem es hilft, ein Quadrat zu drehen: Vier Quadrate in den Ecken und eines um 45° gedreht in der Mitte schlagen das 3 × 3-Gitter.",
  10: "1979 von Göbel gefunden; dass es nicht kleiner geht, bewies aber erst Stromquist im Jahr 2003.",
  11: "Trumps Packung von 1979 gilt weiterhin nur als beste bekannte, nicht als bewiesen optimal. Im Herbst 2026 wurde ein computergeprüfter Beweis (in Lean) ihrer Optimalität angekündigt; der Katalog führt sie noch nicht als bewiesen.",
  17: "Siebzehn ist der seltsamste unter den kleinen Fällen. Bidwells Anordnung von 1998 dreht ihre Quadrate um zwei voneinander unabhängige Winkel (etwa 39,80° und 36,62°), und ihre Seitenlänge ist eine Nullstelle eines Polynoms vom Grad 18. Seit fast drei Jahrzehnten hat sie niemand geschlagen, und niemand hat bewiesen, dass sie nicht zu schlagen ist.",
  18: "Hier liegen zwei verschiedene Packungen gleichauf. Die Seitenlänge hat eine schöne geschlossene Form, 7/2 + √7/2, und in der abgebildeten Version sind so wenige Quadrate wie möglich gedreht.",
  19: "Wie 17 und 18 liegt auch dieser Fall knapp unter dem 5 × 5-Gitter und ist noch offen. Die Seitenlänge ist 3 + 4√2/3.",
};

export const notes: Record<Lang, { [n: number]: string | undefined }> = { en, de };
