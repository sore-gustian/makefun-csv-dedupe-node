import { mkdirSync, writeFileSync } from "node:fs";

const program = `// main.mjs — deduplicate CSV rows, keeping first occurrences.
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';

const inputName = readdirSync('/input')[0];
const lines = readFileSync('/input/' + inputName, 'utf8').split('\\n');
if (lines[lines.length - 1] === '') lines.pop(); // final newline
if (lines.length > 1 && lines[lines.length - 1] === '') lines.pop(); // trailing empty line

const seen = new Set();
const kept = lines.length ? [lines[0]] : []; // header, printed once unchanged
for (let i = 1; i < lines.length; i++) {
  const row = lines[i]; // rows compared as whole lines
  const before = seen.size;
  if (seen.add(row).size !== before) kept.push(row); // first occurrence only
}

mkdirSync('/output', { recursive: true });
writeFileSync(
  '/output/' + inputName.replace(/\\.in$/, '.out'),
  kept.length ? kept.join('\\n') + '\\n' : '',
);
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", program);
