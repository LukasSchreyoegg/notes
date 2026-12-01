---
fach: Experimentalphysik
semester: 2
kapitel: "06 - Wechselstrom"
aliases: [elektrischer Generator, Transformator, generator and transformer]
tags: [experimentalphysik, elektrodynamik, wechselstrom]
---
# Generator und Transformator (generator and transformer)


> **Passende interaktive Visualisierung:** [Visualisierung öffnen ↗](https://lukasschreyoegg.github.io/electromagnetism-visualizations/induction/generator/)

Ein Generator wandelt mechanische Arbeit in elektrische Energie um, indem sich der magnetische Fluss durch eine Spule ändert. Ein Transformator überträgt Wechselspannung zwischen Spulen über ein veränderliches Magnetfeld.

## Generator
Für eine Spule mit $N$ Windungen, Fläche $A$ und gleichförmiger Drehung mit Winkelgeschwindigkeit $\omega$ im Feld $B$:

$$
\Phi_m(t)=BA\cos(\omega t),\qquad
U_{\mathrm{ind}}=-N\frac{d\Phi_m}{dt}=NBA\omega\sin(\omega t).
$$

Die Spannung wechselt periodisch ihr Vorzeichen. Das ist Faraday-Induktion: [[Faradaysches Induktionsgesetz]].

## Idealer Transformator
Für Primär- und Sekundärspule mit Windungszahlen $N_1,N_2$:

$$
\frac{U_2}{U_1}=\frac{N_2}{N_1},\qquad
\frac{I_2}{I_1}=\frac{N_1}{N_2}.
$$

Beim idealen Transformator bleibt die Leistung näherungsweise erhalten: $U_1I_1=U_2I_2$. Höhere Spannung bedeutet entsprechend kleineren Strom.

## Beispiel
Ein Transformator mit $N_1=500$ und $N_2=100$ liegt an $U_1=230\,\mathrm V$:

$$
U_2=230\cdot\frac{100}{500}=46\,\mathrm V.
$$

Er ist ein Abwärtstransformator; ideal wäre der Sekundärstrom fünfmal so groß wie der Primärstrom.

## Voraussetzungen
Ein Transformator braucht veränderlichen Fluss, also Wechselstrom. Verluste durch Erwärmung, Streufluss und Wirbelströme sind im idealen Modell vernachlässigt.

## Typische Fehler
- Bei einem Transformator mit Gleichstrom eine dauerhafte Sekundärspannung erwarten.
- Spannungs- und Stromverhältnis gleich herum schreiben.
