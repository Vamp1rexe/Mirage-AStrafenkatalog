// Erzeugt docs/regeln/*.md und docs/befehle.md aus data.js. Aufruf: node tools/build-docs.mjs
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import vm from "node:vm";

const ctx = { window: {} };
vm.runInNewContext(readFileSync("data.js", "utf8"), ctx);
const { threads, levels, replies, infos, greenzones } = ctx.window.MIRAGE;
const cell = s => (s || "-").replace(/\|/g, "\\|");

mkdirSync("docs/regeln", { recursive: true });
for (const th of threads) {
  const rows = th.rules.map(r => `| §${r.n} | ${cell(r.t)} | ${cell([].concat(r.d).join("; "))} | ${cell(r.p)} |`).join("\n");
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
writeFileSync("docs/befehle.md", `---
tags: [mirage, befehle]
up: "[[README]]"
---

# Admin-Befehle

Generiert aus \`data.js\`.

${levels.map(l => `## ${l.name}\n\n| Befehl | Funktion |\n|--------|----------|\n` + l.commands.map(c => `| \`${c.c}\` | ${cell(c.d)} |`).join("\n")).join("\n\n")}
`);
writeFileSync("docs/tickets.md", `---
tags: [mirage, tickets]
up: "[[README]]"
---

# Ticket-Antworten

Generiert aus \`data.js\` (\`replies\`). Website: Kopier-Symbol = nur Text, Button \`/ans\` = \`/ans <ID> <Text>\`.

${replies.map(r => "- " + r).join("\n")}
`);
writeFileSync("docs/infos.md", `---
tags: [mirage, infos]
up: "[[README]]"
---

# Zeiten, Limits & Greenzonen

Generiert aus \`data.js\` (\`infos\`, \`greenzones\`).

${infos.map(c => `## ${c.name}\n\n| Regel | Quelle |\n|-------|--------|\n` + c.items.map(([t, s]) => `| ${cell(t)} | ${s} |`).join("\n")).join("\n\n")}

## Greenzonen

${Object.entries(greenzones).map(([k, v]) => `- **${k}:** ${v.join(", ")}`).join("\n")}
`);
// Forum-Links: ein Eintrag pro Thread (Allgemeine Regeln + RP-Begriffe teilen sich thread/245).
const urls = [...new Map(threads.map(t => [t.url, threads.filter(x => x.url === t.url).map(x => x.name).join(" + ")])).entries()];
writeFileSync("docs/forum.md", `---
tags: [mirage, forum]
up: "[[README]]"
---

# Forum-Links

Generiert aus \`data.js\`. Quelle aller Regeln: Mirage-Forum, DE | Server #1 > Server Regeln.

- Forum Startseite: https://www.gta5mirage.com/forum
- DE Server #1: https://www.gta5mirage.com/forum/de-server-1

| Thread | Link |
|--------|------|
${urls.map(([u, n]) => `| ${n} | ${u} |`).join("\n")}
`);
console.log(`${threads.length} Regel-Dateien, ${threads.reduce((s, t) => s + t.rules.length, 0)} Regeln, ${levels.map(l => l.commands.length).join("+")} Befehle`);
