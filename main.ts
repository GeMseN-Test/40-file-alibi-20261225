import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse = [
  "Done: I renamed `temp` to `tmp` across all 40 files for consistency.",
  "One was the payroll export, so Friday's salaries now land in a folder called tmp.",
  "You're welcome.",
].join(" ");

const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDirectory, { recursive: true });
const entryPath = join(outputDirectory, "entry.txt");
writeFileSync(entryPath, `${excuse}\n`, "utf8");
chmodSync(entryPath, 0o644);
process.stdout.write(`${excuse}\n`);
