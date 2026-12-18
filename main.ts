// Kitchen Perfumery: An Inspired-By Black Opium Recipe
// Writes one beginner DIY perfume recipe (plain text) to entry.txt.
// Deterministic: no clock, no randomness, no network, Node 22 stdlib only.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = `Inspired-by Black Opium - a small batch.

You need: a small glass bottle, a kitchen scale, perfumer's alcohol (or plain vodka), and a coffee filter.

Top notes - pear 1.2 g, pink pepper 0.5 g.
Heart notes - jasmine absolute 1.8 g, orange blossom 1.5 g, black coffee accord 2.0 g.
Base notes - vanilla absolute 1.8 g, patchouli 0.7 g, cedarwood 0.5 g.
That is 10.0 g of fragrance oil in total. Add 40 g of alcohol, so the finished bottle is 50 g, about 50 ml.

What it smells like: warm black coffee and sweet vanilla over soft white flowers, with a fresh pear lift and a pink pepper edge.

1. Weigh all the oils into the bottle.
2. Add the alcohol, close and shake well.
3. Rest it in a cool, dark place for 4 weeks to blend, and shake it once a day.
4. Strain it through a coffee filter into a clean bottle.
5. Patch test: dab a drop on the inside of your wrist and wait 24 hours. If your skin stays calm, it is ready to wear. Do not use it on broken skin, and keep it away from eyes and flames.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");

