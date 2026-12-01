---
fach: Analysis
semester: 1
kapitel: "06 - Differenzierbarkeit"
aliases: [lokales Maximum, lokales Minimum, local extrema]
tags: [analysis]
---
# Lokale Extrema (local extrema)


> **Passende interaktive Visualisierung:** [Visualisierung öffnen ↗](https://lukasschreyoegg.github.io/analysis-visualizations/one-variable/derivative/)

Ein lokales Extremum ist ein Hoch- oder Tiefpunkt im Vergleich zu nahegelegenen Stellen. Ableitungen liefern Kandidaten, aber jeder Kandidat muss geprüft werden.

## Kandidaten finden
Liegt ein lokales Extremum im Inneren des Definitionsbereichs und ist $f$ dort differenzierbar, gilt nach dem Satz von Fermat

$$
f'(x_0)=0.
$$

Auch Stellen, an denen $f'$ nicht existiert, können Extremstellen sein: $|x|$ hat bei $0$ ein Minimum.

## Zweite-Ableitung-Test
Ist $f'(x_0)=0$:

- $f''(x_0)>0$: lokales Minimum.
- $f''(x_0)<0$: lokales Maximum.
- $f''(x_0)=0$: Test ohne Entscheidung.

Der Test folgt aus der lokalen Krümmung. Er setzt eine zweite Ableitung in der Umgebung voraus.

## Beispiel
Für $f(x)=x^2-4x+1$ gilt $f'(x)=2x-4$, also Kandidat $x=2$. Da $f''(x)=2>0$, liegt ein Minimum vor; $f(2)=-3$.

## Global oder lokal?
Ein lokales Minimum ist nur in seiner Nähe am kleinsten. Auf einem abgeschlossenen, beschränkten Intervall findet man globale Extrema, indem man innere Kandidaten und Randpunkte vergleicht: [[Satz vom Maximum]].

## Typische Fehler
- $f'(x_0)=0$ als hinreichenden Beweis für ein Extremum ansehen; bei $f(x)=x^3$ liegt dort keines.
- Randpunkte eines Intervalls bei der globalen Suche vergessen.
- Bei $f''(x_0)=0$ trotzdem eine Art Extremum behaupten.
