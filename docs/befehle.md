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

## Stufe 4 · Server Admin 2/2

| Befehl | Funktion |
|--------|----------|
| `/announce` | Administrative Ankündigung im Chat an alle Spieler: /announce <Nachricht> |
| `/ban` | Account bannen und nach Screen kicken |
| `/car` | Fahrzeug spawnen: /car <model> \| Letztes eigenes löschen: /car delete |
| `/delcar` | Fahrzeug entfernen: /delcar [carid] |
| `/delgun` | Temporäre Waffe eines Spielers entfernen: /delgun <account-id> |
| `/delmyveh` | Alle eigenen gespawnten Fahrzeuge löschen |
| `/fixcar` | Fahrzeug-Zustand reparieren: /fixcar [carid] |
| `/genchange` | Geschlecht wechseln: /genchange <Account-ID> |
| `/gun` | Temporäre Waffe an einen Spieler geben: /gun <account-id> <waffentyp> <munition>; 0 = unendlich |
| `/namechange` | Namen ändern: /namechange <Account-ID> <Vorname> <Nachname> |
| `/rdelgun` | Temporäre Waffen im Umkreis entfernen: /rdelgun <umkreis in m>; Radius 0 = nur du selbst |
| `/rgun` | Temporäre Waffe im Umkreis geben: /rgun <umkreis in m> <waffentyp> <munition>; Radius 0 = nur du selbst; 0 Munition = unendlich |
| `/rkill` | Spieler im Radius töten: /rkill <Radius> (0 = nur du selbst) |
| `/rsethp` | HP im Umkreis setzen (1-100): /rsethp <umkreis in m> <1-100>; Radius 0 = nur du selbst |
| `/sban` | Account silent bannen |
| `/setengine` | Motorzustand setzen: /setengine [carid] [0-100] |
| `/setfamchat` | Familien-Chat unsichtbar mitlesen: /setfamchat <familienname> (ohne Name: beenden) |
| `/setfuel` | Fahrzeug-Tank setzen: /setfuel [carid] [0-100] |
| `/skick` | Spieler silent kicken |
| `/smute` | Spieler silent muten |
| `/swarn` | Spieler silent verwarnen |
| `/unban` | Account mit Grund entbannen |
