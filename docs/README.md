---
tags: [mirage, index]
---

# Mirage Strafkatalog - Index

GTA5 RP Server Mirage (DE #1). Website: `index.html` (GitHub Pages). Einzige Datenquelle: `data.js`.

| Frage | Datei |
|-------|-------|
| Allgemeine Regeln (Account, Twink, Beleidigung, Hacks, Spielregeln §6) | [[regeln/allg]] |
| RP-Begriffe: MG, PG, DM, RK, CR, Baiting, Fail-RP, Combat Log | [[regeln/rp]] |
| Greenzone + Liste aller Greenzonen | [[regeln/greenzone]] |
| Ghetto / HQ | [[regeln/ghetto]] |
| Events (Überfälle, Militärbasis, Bank, Flugzeugträger) | [[regeln/event]] |
| Turf / Gebietseroberung | [[regeln/turf]] |
| Legale Organisationen + Regierung | [[regeln/legal]] |
| Leader | [[regeln/leader]] |
| Wahlen | [[regeln/wahl]] |
| Mods erlaubt/verboten | [[regeln/mods]] |
| Admin-Befehle Stufe 1 | [[befehle-stufe1]] |
| Änderungen | [[changelog]] |
| Offene Punkte | [[todo]] |

## Pflege

1. Regel in `data.js` ändern (Felder stehen oben in der Datei).
2. `node tools/build-docs.mjs` - erzeugt `docs/regeln/*.md` neu.
3. Zeile in [[changelog]], dann commit + push.

## Kopier-Format

`/jail ID 120 §1.7 Revenge Killing (RK) | <Forum-Link>`. Vorlagen + Wiederholungs-Faktor stehen oben im `<script>` von `index.html` (`TPL`, `REPEAT`).
