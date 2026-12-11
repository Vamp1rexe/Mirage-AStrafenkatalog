---
tags: [mirage, website]
up: "[[README]]"
---

# Website

Eine Datei `index.html` (HTML + CSS + JS inline) + `data.js`. Kein Build. Nur für PC: unter 900 px Breite zeigt ein blaues Deckblatt "Nur am PC".

## Seiten (Menü oben rechts)

| Seite | Inhalt |
|-------|--------|
| Strafen (`#`) | Suche + Filter-Chips pro Bereich. Treffer: Regeltext, Suchwort gelb markiert, pro Strafe eine Zeile mit fertigem Befehl + Kopier-Symbol. Dauer-Strafen: Zeilen für 1./2./3. Mal. Mehrere Strafarten/Accounts: Zwischenüberschriften (Hauptaccount zuerst). |
| Tickets (`#tickets`) | Antwort-Bausteine. Kopier-Symbol = nur Text, `/ans` = `/ans <ID> <Text>`. |
| Infos (`#infos`) | Greenzone-Check (Ort eingeben -> ja/nein) + Karten mit Zeiten & Limits. |
| Befehle (`#befehle`) | Admin-Befehle Stufe 1 (Assistant Admin), Stufe 2 (Junior Admin), Stufe 3 (Server Admin 1/2), Stufe 4 (Server Admin 2/2). |

Rechts: **Zuletzt kopiert** - letzte 10 kopierte Strafen mit Uhrzeit und `[undo]` (kopiert den Rückgängig-Befehl).

## Einstellungen im Script (`index.html`)

| Name | Was |
|------|-----|
| `TPL` | Befehls-Vorlagen pro Strafart (`{id}`, `{n}`, `{g}`). |
| `UNDO` | Rückgängig-Befehle für `[undo]`. Kick hat keins. |
| `REPEAT` | Faktor pro Wiederholung: 1. Mal ×1, 2. ×2,5, 3. ×5. |

Kopier-Format: `/jail <ID> 120 §1.7 Revenge Killing (RK) #1`, Nummer `#1`, `#2`, `#3` bei Strafen mit Dauer. Kein Forum-Link im Befehl.

## Gespeichert im Browser (localStorage, nur lokal)

| Key | Was |
|-----|-----|
| `mirage-hist` | Verlauf "Zuletzt kopiert" |
| `mirage-pidkeep` / `mirage-pid` | Häkchen "merken" + gemerkte Spieler-ID |

## Design

Farben wie das Mirage-Forum: fast schwarz, Akzent `#46b1ff`. Logo wird von `gta5mirage.com/MirageRP-Logo.png` geladen (Tab-Icon + Header + Deckblatt).

## Verworfen

- Mehrfach-Rechner (mehrere Verstöße summieren): entfernt, weil bei Mirage nicht summiert wird, sondern die höchste Strafe zählt.
