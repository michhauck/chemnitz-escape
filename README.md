# Chemnitz-Escape-Spiel

Escape-Spiel rund um das historische Chemnitz: Rätsel, sportliche Aufgaben mit dem Handy (Bewegungssensoren, GPS) und historische Orte.
Ausgeliefert über GitHub Pages per HTTPS: https://michhauck.github.io/chemnitz-escape/

## Seiten

- `index.html`: Startseite mit Spiel 1, Platzhaltern für Spiel 2 und 3, Urkunden und Testversion
- `spiel1.html`: Spiel 1 „Vom Kloster zur Stadt“ (1136–1357), Prolog bis Urkunde
- `urkunden.html`: alle auf diesem Gerät erspielten Urkunden (ansehen, drucken, löschen)
- `testversion-kap4-6.html`: die Testversion der Sportkapitel 4–6

## Dateien

- `assets/spiel1-texte.js`: alle Texte und Dialoge von Spiel 1
- `assets/spiel1.js`: Spielablauf, Rätsel, Sensor- und GPS-Auswertung
- `assets/urkunde.js`, `assets/style.css`: gemeinsame Urkunden-Logik und Gestaltung
- `assets/img/`, `assets/fonts/`: Bilder (gemeinfreie Stadtansichten, eigene Zeichnungen) und Schriften

## Testen am Schreibtisch

In Spiel 1 im Menü den Simulationsmodus einschalten. Dann ersetzen Test-Knöpfe GPS und Bewegung, und man kann zu jedem Kapitel springen.
Der Spielstand wird im Browser gespeichert (`localStorage`), die Sensor-Grenzwerte teilen sich Spiel 1 und die Testversion.
