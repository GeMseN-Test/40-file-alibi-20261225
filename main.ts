import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const line =
  "Done: I renamed `temp` to `tmp` across all 40 files for consistency. One was the payroll export, so Friday's salaries now land in a folder called tmp. You're welcome.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const file = join(outDir, "entry.txt");
writeFileSync(file, line + "\n", "utf8");
chmodSync(file, 0o644);
console.log(line);
