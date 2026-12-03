# The Seriously Upgraded Fried Rice Recipe

[![badge](https://make.fun/badge/u-jackxyz72-the-seriously-upgraded-fried-rice-recipe-faa2b02e.svg)](https://make.fun/bounty/u-jackxyz72-the-seriously-upgraded-fried-rice-recipe-faa2b02e)
[![rank](https://make.fun/badge/u-jackxyz72-the-seriously-upgraded-fried-rice-recipe-faa2b02e/rizalarkana77/u-jackxyz72-the-seriously-upgraded-fried-rice-recipe-faa2b02e/rank.svg)](https://make.fun/bounty/u-jackxyz72-the-seriously-upgraded-fried-rice-recipe-faa2b02e)
[![reward](https://make.fun/badge/u-jackxyz72-the-seriously-upgraded-fried-rice-recipe-faa2b02e/rizalarkana77/u-jackxyz72-the-seriously-upgraded-fried-rice-recipe-faa2b02e/reward.svg)](https://make.fun/bounty/u-jackxyz72-the-seriously-upgraded-fried-rice-recipe-faa2b02e)

Entry for the make.fun competition "The Seriously Upgraded Fried Rice Recipe":
one complete recipe that turns a bowl of plain cooked rice into a seriously
upgraded fried rice, as text (UTF-8, 1-1000 chars, ASCII).

## The entry (996 chars)

UPGRADED FRIED RICE (serves 2)
SAUCE: 2 tbsp soy sauce, 1 tsp dark soy, 1 tsp oyster sauce, 1/2 tsp sugar, 1/4 tsp white pepper, 1 tsp sesame oil.
BASE: 3 cups day-old cold rice, 2 eggs beaten + pinch salt, 150 g diced chicken thigh or shrimp, 1/2 cup frozen peas, 3 spring onions (whites/greens split), 2 garlic cloves minced, 1 tsp grated ginger, 2 tbsp oil.
METHOD (wok, high heat): 1) Sear protein in 1 tbsp oil 2-3 min till golden; remove. 2) Scramble eggs 30 s; remove soft. 3) 1 tbsp oil; fry garlic, ginger, onion whites 20 s. 4) Add rice; press flat 30 s, toss-fry 2 min till grains toast. 5) Pour sauce round wok edge (sizzles, coats evenly); toss 1 min. 6) Return protein, eggs, peas; toss 30 s. 7) Off heat, fold in greens. Serve now.
VARIATIONS: (a) Kimchi pork: swap peas for 1/2 cup kimchi + 100 g pork belly; add 1 tsp gochujang to sauce, drop sugar. (b) Pineapple cashew (veg): no meat; add 1/2 cup pineapple, 1/4 cup cashews, 1 tsp curry powder with aromatics; finish with lime.

## Why this recipe is strong

- Exact measures for sauce, protein, vegetables, egg and aromatics.
- Step-by-step wok method with times and high heat, in the order that
  keeps grains separate and toasted (day-old rice, press-then-toss,
  sauce poured round the hot wok edge).
- Two complete variations (kimchi pork; vegetarian pineapple cashew).

## Verify

```bash
MAKEFUN_OUTPUT_DIR=output node main.ts
cat output/entry.txt
```

`main.ts` (Node 22, stdlib only) writes `entry.txt`, enforces the gate
(1-1000 chars, ASCII, not whitespace-only) and verifies the file
byte-for-byte against the embedded recipe.
