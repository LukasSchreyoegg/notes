---
fach: Experimentalphysik
semester: 2
kapitel: "06 - Wechselstrom"
aliases: [Wirkleistung, Blindleistung, active and reactive power]
tags: [experimentalphysik, elektrodynamik, wechselstrom]
---
# Wirk- und Blindleistung (active and reactive power)

Bei Wechselstrom können Spannung und Strom phasenverschoben sein. Dann ist nicht die gesamte hin- und herfließende Leistung dauerhaft nutzbar.

## Leistung bei sinusförmigen Größen
Für Effektivwerte $U,I$ und Phasenverschiebung $\varphi$:

$$
S=UI,\qquad P=UI\cos\varphi,\qquad Q=UI\sin\varphi.
$$

- $P$: Wirkleistung in Watt, mittlere tatsächlich umgesetzte Leistung.
- $Q$: Blindleistung in var, pendelt zwischen Quelle und Feldspeicher.
- $S$: Scheinleistung in VA, Produkt der Effektivwerte.

Für sinusförmige Größen gilt $S^2=P^2+Q^2$.

## Bedeutung der Phase
- Reiner Widerstand: $\varphi=0$, gesamte Leistung ist Wirkleistung.
- Ideale Spule oder idealer Kondensator: $|\varphi|=90^\circ$, mittlere Wirkleistung ist null.

## Beispiel
Bei $U=230\,\mathrm V$, $I=10\,\mathrm A$, $\varphi=60^\circ$:

$$
S=2{,}30\,\mathrm{kVA},\qquad P=1{,}15\,\mathrm{kW},\qquad Q=1{,}99\,\mathrm{kvar}.
$$

## Verbindung
Die Phasenlage kommt aus der Impedanz: [[Komplexe Wechselstromrechnung]]. Kondensatoren und Spulen speichern und geben Feldenergie periodisch zurück: [[LRC-Schwingkreis]].

## Typische Fehler
- Wirkleistung mit $UI$ gleichsetzen, obwohl $\varphi\ne0$.
- Effektivwerte durch Scheitelwerte ersetzen, ohne den Faktor $1/\sqrt2$ zu berücksichtigen.
