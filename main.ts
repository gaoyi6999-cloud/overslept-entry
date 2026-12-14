import { mkdirSync, writeFileSync } from "node:fs";
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
const line = "My dream had a meeting that ran long, and I couldn't leave before the minutes were approved. Sorry.";
writeFileSync(`${out}/entry.txt`, line + "\n", "utf8");
console.log(line);
console.log("Dream minutes approved.");
