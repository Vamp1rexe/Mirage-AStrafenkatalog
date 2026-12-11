// Erzeugt docs/regeln/*.md und docs/befehle-stufe1.md aus data.js. Aufruf: node tools/build-docs.mjs
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import vm from "node:vm";

const ctx = { window: {} };
vm.runInNewContext(readFileSync("data.js", "utf8"), ctx);
const { threads, commands } = ctx.window.MIRAGE;
const cell = s => (s || "-").replace(/\|/g, "\\|");

mkdirSync("docs/regeln", { recursive: true });
for (const th of threads) {
  const rows = th.rules.map(r => `| §${r.n} | ${cell(r.t)} | ${cell(r.d)} | ${cell(r.p)} |`).join("\n");
  writeFileSync(`docs/regeln/${th.key}.md`, `---
tags: [mirage, regeln]
up: "[[README]]"
quelle: ${th.url}
---

# ${th.name}

Generiert aus \`data.js\` - dort ändern, dann \`node tools/build-docs.mjs\`.
Quelle: ${th.url}

| § | Kurzname | Regel | Strafe |
|---|----------|-------|--------|
${rows}
`);
}
writeFileSync("docs/befehle-stufe1.md", `---
tags: [mirage, befehle]
up: "[[README]]"
---

# Befehle Stufe 1

Generiert aus \`data.js\`.

| Befehl | Funktion |
|--------|----------|
${commands.map(c => `| \`${c.c}\` | ${cell(c.d)} |`).join("\n")}
`);
console.log(`${threads.length} Regel-Dateien, ${threads.reduce((s, t) => s + t.rules.length, 0)} Regeln, ${commands.length} Befehle`);
