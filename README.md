# Feliratok.eu Refreshed

<a href="https://raw.githubusercontent.com/hajosattila/feliratok-eu-refreshed/main/images/fokep.png"><img src="images/fokep.png" alt="A Feliratok.eu Refreshed poszteres feliratlistája" width="840"></a>

A **Feliratok.eu Refreshed** egy userscript a Feliratok.eu találati listájához. Automatikusan megnyitja a találatok adatlapjait, az eredeti címet teszi felülre, és a borító mellé rendezi a felirat adatait.

[![Telepítés](https://img.shields.io/badge/Telep%C3%ADt%C3%A9s-userscript-34713c?style=for-the-badge)](https://raw.githubusercontent.com/hajosattila/feliratok-eu-refreshed/main/feliratok.user.js)

## Mi változik az oldalon?

- **Borítók a találati listában.** A látható és a közeli találatok adatlapjai görgetés közben automatikusan megnyílnak. Ha betölt a nagy borító, átveszi a kis kategóriakép helyét.
- **Eredeti cím felül.** A magyar cím alatta, visszafogottabb színnel jelenik meg. A sorozatok epizódjai `S01E01`, a tartományok `S01E01-07`, az évadcsomagok `Cím - (Season 1)` formátumban jelennek meg.
- **Tömörebb fájladatok.** A fájlnév alatt egy sorban látszik a dátum, az FPS és a méret. Az IMDb és a többi adatbázis gombja a borító alsó éléhez igazodik.
- **Release-ek külön sorban.** A listából annyi sor látszik, amennyi a gombok fölött elfér. Ha hosszabb, a teljes lista egérrel fölé mutatva olvasható.

## Telepítés

1. Telepíts egy userscript-kezelőt a böngésződbe. [Violentmonkey](https://violentmonkey.github.io/get-it/) · [Tampermonkey](https://www.tampermonkey.net/)
2. Kattints a **Telepítés** gombra, vagy nyisd meg a [nyers szkriptfájlt](https://raw.githubusercontent.com/hajosattila/feliratok-eu-refreshed/main/feliratok.user.js). Erősítsd meg a telepítést a bővítmény ablakában.
3. Nyisd meg vagy frissítsd a [Feliratok.eu](https://feliratok.eu/) oldalát.

Kézi telepítéshez másold be a teljes [`feliratok.user.js`](feliratok.user.js) fájlt a bővítmény szerkesztőjébe. Ha már van egy korábban kézzel telepített példányod, cseréld le annak tartalmát, vagy kapcsold ki az új példány telepítése előtt. A GitHubról telepített verzió frissítéseit a bővítmény kezelheti, ha az automatikus frissítés be van kapcsolva.

Független felhasználói szkript. [MIT licenc](LICENSE)
