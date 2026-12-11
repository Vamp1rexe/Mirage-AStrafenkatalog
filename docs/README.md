---
tags: [mirage, index]
---

# Mirage Admin Strafkatalog - Index

GTA5 RP Server Mirage (DE #1). Website: **https://vamp1rexe.github.io/Mirage-AStrafenkatalog/**
Repo: github.com/Vamp1rexe/Mirage-AStrafenkatalog (public, GitHub Pages). Einzige Datenquelle: `data.js`.

| Frage | Datei |
|-------|-------|
| Wie funktioniert die Website, wo ändere ich was? | [[website]] |
| Allgemeine Regeln (Account, Twink, Beleidigung, Hacks, Spielregeln §6) | [[regeln/allg]] |
| RP-Begriffe: MG, PG, DM, RK, CR, Baiting, Fail-RP, Combat Log | [[regeln/rp]] |
| Greenzone-Regeln | [[regeln/greenzone]] |
| Ghetto / HQ | [[regeln/ghetto]] |
| Events (Überfälle, Militärbasis, Bank, Flugzeugträger) | [[regeln/event]] |
| Turf / Gebietseroberung | [[regeln/turf]] |
| Legale Organisationen + Regierung | [[regeln/legal]] |
| Leader | [[regeln/leader]] |
| Wahlen | [[regeln/wahl]] |
| Mods erlaubt/verboten | [[regeln/mods]] |
| Zeiten, Limits, Liste aller Greenzonen | [[infos]] |
| Ticket-Antworten (`/ans`) | [[tickets]] |
| Admin-Befehle Stufe 1 + 2 | [[befehle]] |
| Alle Forum-Links (Regel-Threads) | [[forum]] |
| Änderungen | [[changelog]] |
| Offene Punkte | [[todo]] |

`regeln/*`, `infos`, `tickets`, `befehle`, `forum` sind generiert - nicht von Hand ändern.

## Pflege

1. `data.js` ändern (Felder stehen oben in der Datei). Mehrere Accounts: Hauptaccount immer zuerst.
2. `node tools/build-docs.mjs` - erzeugt die Doku neu.
3. In `index.html`: `data.js?v=` hochzählen, bei neuem Forum-Stand Datum im `<footer>`.
4. Zeile in [[changelog]], dann commit + push. Pages ist nach ca. 1 Min live, Nutzer brauchen evtl. Strg+F5.
