---
tags: [mirage, befehle]
up: "[[README]]"
---

# Admin-Befehle

Generiert aus `data.js`.

## Stufe 1 · Assistant Admin

| Befehl | Funktion |
|--------|----------|
| `/ahome` | Zum Admin Home teleportieren |
| `/alogin` | Admin Login/Logout |
| `/ans` | Spieler antworten (Nachricht oben links im Chat): /ans <Account-ID> <Nachricht> |
| `/apanel` | Admin Panel öffnen |
| `/route` | Markiert einen Spieler auf der Map und setzt eine GPS-Route |
| `/runmute` | Ticket-System-Mute aufheben: /runmute <account-id> <Grund> |
| `/tickets` | Player Support im Admin Panel öffnen |
| `/unrmute` | Ticket-System-Mute aufheben: /unrmute <account-id> <Grund> |

## Stufe 2 · Junior Admin

| Befehl | Funktion |
|--------|----------|
| `/admin` | Admin-Modus an/aus: transparent und Godmode |
| `/ahud` | Admin HUD an/aus schalten |
| `/allplayers` | Alle Spieler live als Blips auf der Karte anzeigen |
| `/dim` | Aktuelle Dimension anzeigen |
| `/freeze` | Spieler einfrieren |
| `/gethere` | Spieler zu dir teleportieren |
| `/goto` | Zu einem Spieler teleportieren |
| `/gotowaypoint` | Teleportiert dich zu deinem gesetzten Wegpunkt |
| `/heal` | Spieler heilen/wiederbeleben: /heal <Account-ID> |
| `/jail` | Spieler jailen und Jail-Screen anzeigen |
| `/kick` | Kick-Screen anzeigen und Spieler kicken |
| `/kill` | Spieler töten: /kill <Account-ID> |
| `/mute` | Spieler muten und Mute-Screen anzeigen |
| `/noclip` | NoClip an/aus: unsichtbar und frei bewegen |
| `/pos` | Eigene Koordinaten + Heading automatisch in die Zwischenablage kopieren |
| `/re` | Spieler beobachten (Spectate): /re <account-id> |
| `/rmute` | Spieler vom Ticket-System muten |
| `/setarmor` | Weste setzen: /setarmor <Account-ID> <0-100> |
| `/setdim` | Eigene Dimension setzen: /setdim <dimensionszahl> |
| `/sethp` | HP eines Spielers setzen (1-100) |
| `/slap` | Spieler slappen (im Auto: rauswerfen, zu Fuß: leicht hochfliegen): /slap <account-id> |
| `/tp` | Zu Koordinaten teleportieren: /tp x y z [heading] |
| `/tpgarage` | In ein Garagen-Interior teleportieren: /tpgarage <garage> |
| `/unfreeze` | Spieler aus dem Freeze entlassen |
| `/unjail` | Spieler aus dem Knast entlassen (Admin-Jail + Warn-Jail): /unjail <account-id> <Grund> |
| `/unmute` | Spieler mit Grund entmuten |
| `/unre` | Beobachten beenden |

## Stufe 3 · Server Admin 1/2

| Befehl | Funktion |
|--------|----------|
| `/clearwanted` | Wanted-Sterne löschen: /clearwanted <Account-ID\|0> |
| `/dl` | Car-ID Anzeige für Fahrzeuge ein-/ausschalten |
| `/getcarhere` | Fahrzeug zu dir teleportieren: /getcarhere [carid] |
| `/getcarinv` | Fahrzeug-Inventar öffnen: /getcarinv [carid] |
| `/gotocar` | Zum Fahrzeug teleportieren: /gotocar [carid] |
| `/idchange` | Temporäre Spieler-ID: /idchange <Account-ID> <ID\|reset> |
| `/mgverify` | Miragram: blauer Haken an/aus: /mgverify <Miragram-Name> |
| `/pczone` | PC Check Zone umschalten: /pczone <ID> |
| `/setorg` | Dauerhafte Orga-Zuweisung: /setorg <Account-ID> <Org-ID> |
| `/setwanted` | Wanted-Sterne setzen: /setwanted <Account-ID\|0> <0-5> |
| `/templeader` | Dich selbst temporär als Leader einer Orga setzen: /templeader [Orga] \| /templeader 0 = zurück |
| `/unwarn` | Letzte aktive Verwarnung mit Grund entfernen |
| `/warn` | Spieler verwarnen und in Warn-Jail setzen |
