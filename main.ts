// Seriously Upgraded Fried Rice — entry builder (Node 22 stdlib only).
// Emits the recipe text to $MAKEFUN_OUTPUT_DIR/entry.txt and enforces
// the gate: UTF-8 text, 1-1000 chars, ASCII only, not blank. After
// writing it re-reads the file and compares byte-for-byte.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE = `UPGRADED FRIED RICE (serves 2)
SAUCE: 2 tbsp soy sauce, 1 tsp dark soy, 1 tsp oyster sauce, 1/2 tsp sugar, 1/4 tsp white pepper, 1 tsp sesame oil.
BASE: 3 cups day-old cold rice, 2 eggs beaten + pinch salt, 150 g diced chicken thigh or shrimp, 1/2 cup frozen peas, 3 spring onions (whites/greens split), 2 garlic cloves minced, 1 tsp grated ginger, 2 tbsp oil.
METHOD (wok, high heat): 1) Sear protein in 1 tbsp oil 2-3 min till golden; remove. 2) Scramble eggs 30 s; remove soft. 3) 1 tbsp oil; fry garlic, ginger, onion whites 20 s. 4) Add rice; press flat 30 s, toss-fry 2 min till grains toast. 5) Pour sauce round wok edge (sizzles, coats evenly); toss 1 min. 6) Return protein, eggs, peas; toss 30 s. 7) Off heat, fold in greens. Serve now.
VARIATIONS: (a) Kimchi pork: swap peas for 1/2 cup kimchi + 100 g pork belly; add 1 tsp gochujang to sauce, drop sugar. (b) Pineapple cashew (veg): no meat; add 1/2 cup pineapple, 1/4 cup cashews, 1 tsp curry powder with aromatics; finish with lime.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, RECIPE, "utf8");

const back = readFileSync(target, "utf8");
if (back.length < 1 || back.length > 1000) throw new Error(`length gate: ${back.length} chars, need 1-1000`);
if (Buffer.byteLength(back, "utf8") !== back.length) throw new Error("ascii gate: non-ASCII bytes present");
if (back.trim().length === 0) throw new Error("content gate: whitespace only");
// Extra guards added after the first local run: reject control characters
// other than newline, and require the recipe's four labelled sections so
// a truncated edit can never slip through silently.
if (/[\x00-\x08\x0b-\x1f\x7f]/.test(back)) throw new Error("content gate: control character present");
for (const section of ["SAUCE:", "BASE:", "METHOD", "VARIATIONS:"]) {
  if (!back.includes(section)) throw new Error(`content gate: missing section ${section}`);
}
if (back !== RECIPE) throw new Error("read-back mismatch");
const words = back.trim().split(/\s+/).length;
console.log(`entry ok: ${back.length} chars, ${words} words`);
