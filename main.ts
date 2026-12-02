// Golden Salted-Egg Fried Rice — make.fun entry.
// Writes the final recipe text to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Deterministic, no network, no input: the same bytes on every run.
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const RECIPE = `GOLDEN SALTED-EGG FRIED RICE

3 cups day-old rice, cold. Serves 2. Sauce: 2 mashed salted egg yolks, 1 tbsp butter, 1 tsp soy, 1 tsp sugar, 1 tsp Shaoxing wine. Protein: 150g prawns. Veg: 1/2 cup peas, 1/2 cup diced carrot. Aromatics: 3 garlic cloves, 2 spring onions, 6 curry leaves, 1 red chilli.

Melt butter over medium-high heat, fry curry leaves and chilli 20 sec till fragrant. Add prawns, sear 1 min each side, remove. Fry garlic 30 sec, add rice, press flat, sear 2 min till edges catch. Stir in yolk sauce, toss till every grain turns sandy gold, 2 min. Return prawns, add peas and carrot, toss 1 min. Top with spring onions and serve at once, while the edges are still crisp.

VARIATIONS: (1) Swap prawns for crispy chicken skin. (2) Add diced salted egg white for an extra salty pop.

TIPS: (1) Separate: cold rice, grains loosened by hand first. (2) Smoky: wok smoking hot before the oil. (3) Never soggy: yolk sauce coats dry grains; no extra liquid.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
// Gate: the entry must be 1-1000 characters of non-whitespace text.
if (RECIPE.length < 1 || RECIPE.length > 1000 || RECIPE.trim().length === 0) {
  throw new Error(`recipe is ${RECIPE.length} characters, outside the 1-1000 gate`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), RECIPE, "utf8");
console.log(`wrote ${RECIPE.length} characters to ${join(outDir, "entry.txt")}`);
