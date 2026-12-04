import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-Pan Green Egg & Yogurt Toast — a 10-minute, high-protein student
// breakfast from a basic fridge: eggs, bread, Greek yogurt, frozen spinach.
// One pan, one hob, no fancy equipment.
const RECIPE = `One-Pan Green Egg & Yogurt Toast

Ingredients (1 serving):
- 2 large eggs
- 2 slices bread
- 100 g Greek yogurt
- 60 g frozen spinach
- 1 small garlic clove, chopped
- 10 g butter
- Chilli flakes, salt & black pepper

Steps:
1. Melt the butter in a pan over medium heat until it foams. Toast the bread 1 minute a side until golden, then set aside.
2. Same pan: cook the spinach and garlic for 1 minute until wilted. Season with salt and pepper.
3. Beat the eggs with a pinch of salt. Pour into the pan and stir gently, scraping the bottom, for 2 minutes. Take it off the heat while it still looks slightly wet — it firms up on the plate.
4. Pile the eggs onto the toast, spoon the yogurt over, and finish with chilli flakes and black pepper.

~29 g protein · 10 minutes · about $1.60 · one pan. Crispy toast, creamy eggs, cool yogurt, a little heat.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), RECIPE, "utf8");
console.log(`wrote entry.txt (${RECIPE.length} chars)`);
