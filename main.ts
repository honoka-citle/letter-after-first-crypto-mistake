// Entry for the make.fun bounty "Write the Letter a Friend Needs After
// Their First Crypto Mistake". Writes the letter text, plus one trailing
// newline, to entry.txt in MAKEFUN_OUTPUT_DIR (default /output).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LETTER =
  "Hey. First: you are not an idiot, and this does not make you 'bad with money'. You did what almost everyone does the first time - you bought the story at its loudest moment. The tuition is paid; the lesson is yours to keep. So keep it small and boring from here: an amount you could set on fire without changing your week, bought on a schedule, checked rarely. If checking the price changes your mood, the position is too big, whatever the number says. And when someone at a party explains the next sure thing, you get to smile like a veteran instead of a recruit. I'm proud you told me. Dinner's on me - the cheap place, we're both investors now.";

function main(): void {
  // Honour MAKEFUN_OUTPUT_DIR when set (and non-empty); otherwise /output.
  const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), LETTER + "\n", "utf8");
}

main();
