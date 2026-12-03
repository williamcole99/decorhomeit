// Lists every [placeholder] that still needs your real information.
// Usage: npm run check:placeholders
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const targets = ["src/config/site.ts", "src/app/about/page.tsx"];
const imageDirs = ["src/data"];

let count = 0;
for (const file of targets) {
  const lines = readFileSync(join(root, file), "utf8").split("\n");
  lines.forEach((line, i) => {
    const matches = line.match(/"\[[^\]]+\]"|\[[A-Z][a-z][^\]]{3,}(\]|$)/g);
    if (matches) {
      for (const m of matches) {
        count++;
        console.log(`${file}:${i + 1}  ${m}`);
      }
    }
  });
}

let missingImages = 0;
for (const dir of imageDirs) {
  for (const name of readdirSync(join(root, dir))) {
    const path = join(root, dir, name);
    if (!statSync(path).isFile()) continue;
    const text = readFileSync(path, "utf8");
    missingImages += (text.match(/\{ alt: "[^"]+", format: "[a-z]+" \}/g) ?? []).length;
  }
}

console.log(`\n${count} text placeholder(s) left to fill in.`);
console.log(`${missingImages} image slot(s) in ${imageDirs.join(", ")} still use placeholders (no "src" set).`);
if (count === 0 && missingImages === 0) console.log("All set!");
