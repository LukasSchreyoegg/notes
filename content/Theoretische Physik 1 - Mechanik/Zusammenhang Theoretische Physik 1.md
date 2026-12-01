---
fach: Theoretische Physik
semester: 2
kapitel: "Zusammenhänge"
aliases: [Zusammenhang Theo 1, roter Faden Theoretische Mechanik]
tags: [theoretische-physik, mechanik, zusammenhang]
---
# Wie hängen die Themen der Theoretischen Physik 1 zusammen?

Die theoretische Mechanik startet mit Newtons Bewegungsgesetzen, formuliert dieselbe Dynamik über Wirkung und Symmetrien und führt sie im Hamilton-Formalismus als Bewegung im Phasenraum weiter. Diese Werkzeuge vereinfachen Anwendungen von Zentralbewegung bis zu Wellen und Relativität.

## Der rote Faden

```mermaid
flowchart LR
  C["Koordinaten und Geometrie"] --> N["Newtonsche Bewegung"]
  N --> L["Lagrange und stationäre Wirkung"]
  L --> S["Symmetrien und Erhaltungsgrößen"]
  L --> H["Hamilton-Formalismus"]
  N --> Z["Zweikörperproblem"]
  L --> R["Starrer Körper und Schwingungen"]
  H --> P["Phasenraum und kanonische Transformationen"]
  R --> W["Kontinuum und Wellen"]
  H --> SR["Vierervektoren und Relativität"]
```

## 01 · Grundbegriffe: Wie passen Koordinaten zur Bewegung?

[[Krummlinige Koordinaten]] beschreiben Geometrien wie Kreise und Zentralbewegungen direkt. Die Koordinatenwahl legt die verallgemeinerten Freiheitsgrade fest, die später im [[Lagrange-Formalismus]] verwendet werden.

## 02 · Newtonsche Dynamik: Welche Bewegung folgt aus Kräften?

[[Inertialsysteme]] legen fest, wo Newtons Gesetze ohne Scheinkräfte gelten. [[Beschleunigte Bezugssysteme]] ergänzen die dafür nötigen Scheinkräfte.

[[Systeme von Massenpunkten]] trennen Schwerpunkt- und innere Bewegung. Eine [[Zentralkraft und Drehimpulserhaltung|Zentralkraft]] erhält den Drehimpuls und reduziert die Bewegung auf eine Ebene. [[Eindimensionale Bewegung im Potential]] liest erlaubte Bereiche, Umkehrpunkte und Stabilität aus der Energie ab. Der [[Virialsatz]] ergänzt Energieerhaltung durch eine Beziehung zwischen zeitlich gemittelter kinetischer und potentieller Energie.

## 03 · Lagrange-Mechanik: Wie führt eine Wirkung zu Bewegungsgleichungen?

Das [[Prinzip der stationären Wirkung]] liefert durch Variation die Euler-Lagrange-Gleichungen. Der [[Lagrange-Formalismus]] setzt die kinetische und potentielle Energie in einer passenden Koordinatenwahl zusammen.

[[Zwangsbedingungen und Lagrange-Multiplikatoren]] behandeln Einschränkungen, ohne alle Zwangskräfte vorher explizit auszurechnen. Bei [[Zyklische Koordinaten|zyklischen Koordinaten]] bleibt der zugehörige Impuls erhalten. Das [[Noether-Theorem]] erklärt solche Erhaltungsgrößen als Folge kontinuierlicher Symmetrien.

## 04 · Zweikörperproblem: Wie wird eine Wechselwirkung zu einer Bahnaufgabe?

Die [[Reduktion des Zweikörperproblems]] trennt die Schwerpunktbewegung von einer relativen Bewegung mit reduzierter Masse. Der Drehimpuls steckt im [[Effektives Potential|effektiven Potential]] als Zentrifugalbarriere; dadurch wird die radiale Bewegung eindimensional.

Für das $1/r$-Potential entsteht das [[Kepler-Problem]] mit Kegelschnittbahnen. Bei ungebundenen Bahnen beschreibt [[Streuung und Wirkungsquerschnitt]], wie die Bahngeometrie auf messbare Streuwinkel abgebildet wird.

## 05 · Starrer Körper: Wie hängt Rotation von der Massenverteilung ab?

Der [[Trägheitstensor]] verbindet Winkelgeschwindigkeit und Drehimpuls. In körperfesten Hauptachsen werden daraus die [[Euler-Gleichungen]]. Beim [[Symmetrischer Kreisel und Euler-Winkel|symmetrischen Kreisel]] vereinfachen Symmetrie und Euler-Winkel die Bewegung und machen Präzession sowie Nutation sichtbar.

## 06 · Kleine Schwingungen: Wie zerlegt man gekoppelte Bewegung?

Nahe einem stabilen Gleichgewicht wird das Potential quadratisch angenähert: [[Kleine Schwingungen]]. Das resultierende verallgemeinerte Eigenwertproblem liefert [[Normalmoden]], also unabhängige kollektive Schwingungsformen.

## 07 · Hamilton-Mechanik: Wie wird Dynamik zu einer Bahn im Phasenraum?

Der [[Hamilton-Formalismus]] verwendet Koordinaten und kanonische Impulse. Der [[Phasenraum]] enthält alle möglichen Zustände; die [[Poisson-Klammer]] beschreibt Zeitänderung und Erhaltungsgrößen.

Eine [[Kanonische Transformation]] ändert die Phasenraumvariablen, ohne die Hamilton-Struktur zu verlieren. Der [[Satz von Liouville]] zeigt, dass Hamilton-Flüsse Phasenraumvolumen erhalten. Die [[Hamilton-Jacobi-Gleichung]] fasst eine vollständige Integration der Dynamik in einer partiellen Differentialgleichung zusammen.

## 08 · Mechanik der Kontinua: Was wird aus vielen gekoppelten Teilchen?

Für eine [[Schwingende Saite]] wird aus diskreten Freiheitsgraden ein kontinuierliches Feld. Kleine Auslenkungen erfüllen eine Wellengleichung; Randbedingungen wählen erlaubte Schwingungsmoden aus.

## 09 · Spezielle Relativitätstheorie: Welche Raumzeitgrößen sind invariant?

Der [[Minkowski-Raum und Vierervektoren|Minkowski-Raum]] verbindet Raum und Zeit zu einer Lorentz-invarianten Geometrie. Der [[Viererimpuls]] vereinigt Energie und Impuls zu einem Vierervektor und macht ihre gemeinsame Erhaltung sichtbar.

## Die Verbindungen, die den Kurs zusammenhalten

- **Newton, Lagrange und Hamilton beschreiben dieselbe Dynamik:** [[Zusammenhang Newton, Lagrange, Hamilton]] vergleicht die drei Formulierungen an einem Oszillator.
- **Symmetrie führt zu Erhaltung:** [[Zusammenhang Symmetrien und Erhaltungsgrößen]] verbindet Zeit-, Raum- und Drehinvarianz mit Energie, Impuls und Drehimpuls.
- **Drehimpuls reduziert Bewegung:** Zentralkraft, effektives Potential und Keplerbahn beruhen auf derselben Rotationssymmetrie.
- **Eigenwerte vereinfachen gekoppelte Systeme:** Kleine Schwingungen, Normalmoden und Rotation starrer Körper werden in geeigneten Hauptachsen entkoppelt.
- **Kontinuum als Grenzfall vieler Freiheitsgrade:** Die Modenidee aus diskreten Systemen bleibt bei der Saite erhalten, wird aber zu einer Wellengleichung.
- **Relativität erweitert die Transformationen:** Die Galilei-Geometrie der klassischen Mechanik wird durch Minkowski-Geometrie und Vierervektoren ersetzt.

## Fachüberblick

[[Theoretische Physik 1 - Überblick]] enthält Kapitelstruktur und Leitfragen.

