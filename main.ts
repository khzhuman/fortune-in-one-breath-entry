import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const fortune =
  "The feed will wait forever; the warm cup in your hands will not.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
// No trailing newline: write the fortune exactly as-is.
writeFileSync(join(outDir, "entry.txt"), fortune.replace(/\n$/, ""), "utf8");
