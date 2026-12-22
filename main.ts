import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse: string =
  "I read your text, composed a perfect reply in my head, felt proud of how thoughtful it was, and then completely forgot the part where I actually send it.";

function pickOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.trim().length > 0) return fromEnv;
  try {
    mkdirSync("/output", { recursive: true });
    return "/output";
  } catch {
    return join(process.cwd(), "output");
  }
}

function checkLine(line: string): void {
  if (line.includes("\n")) throw new Error("excuse must stay on one line");
  if (line.length === 0) throw new Error("excuse is empty");
  if (line.length > 200) throw new Error(`excuse is ${line.length} chars, limit is 200`);
  if (line.trim() !== line) throw new Error("trim the excuse before sending it");
}

checkLine(excuse);
const outDir = pickOutputDir();
mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, excuse + "\n", "utf8");
console.log(`wrote ${target}`);
console.log(`chars: ${excuse.length}`);
console.log(excuse);
