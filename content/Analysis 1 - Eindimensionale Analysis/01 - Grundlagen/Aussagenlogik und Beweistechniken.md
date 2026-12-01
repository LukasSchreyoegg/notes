---
fach: Analysis
semester: 1
kapitel: "01 - Grundlagen"
aliases: [Logik, mathematische Beweise, proof techniques]
tags: [analysis]
---
# Aussagenlogik und Beweistechniken (logic and proof techniques)

Ein Beweis übersetzt die Voraussetzungen Schritt für Schritt in genau die Aussage, die gezeigt werden soll. Logik hilft dabei, keine Richtung oder Voraussetzung zu verlieren.

## Aussage und Implikation
Eine **Aussage** ist entweder wahr oder falsch. Aus $P$ folgt $Q$ schreibt man $P \Rightarrow Q$.

- **Hinrichtung:** $P \Rightarrow Q$ beweisen.
- **Umkehrung:** $Q \Rightarrow P$ ist eine eigene Aussage und folgt nicht automatisch.
- **Äquivalenz:** $P \Leftrightarrow Q$ bedeutet beide Richtungen.
- **Kontraposition:** $P \Rightarrow Q$ ist gleichwertig zu $\neg Q \Rightarrow \neg P$.

## Beweismethoden
**Direkter Beweis.** Voraussetzungen einsetzen und mit erlaubten Rechenschritten zum Ziel gelangen.

**Kontraposition.** Statt $P \Rightarrow Q$ zeigt man: Wenn $Q$ falsch ist, muss auch $P$ falsch sein.

**Widerspruch.** Man nimmt zusätzlich das Gegenteil der Behauptung an und leitet einen unmöglichen Schluss her.

**Fallunterscheidung.** Die Fälle müssen alle Möglichkeiten abdecken. Zum Beispiel zerlegt $n$ gerade/ungerade alle ganzen Zahlen.

**Gegenbeispiel.** Eine einzige zulässige Situation, in der die Behauptung scheitert, widerlegt eine Allaussage.

## Quantoren umdrehen
Beim Verneinen wechseln die Quantoren:

$$
\neg(\forall x\; P(x)) \iff \exists x\; \neg P(x), \qquad
\neg(\exists x\; P(x)) \iff \forall x\; \neg P(x).
$$

„Für alle $x$ gilt $P$“ scheitert also schon an einem Gegenbeispiel. Siehe [[Mengen und Quantoren]].

## Typischer Fehler
Aus $P \Rightarrow Q$ auf $Q \Rightarrow P$ schließen. Beispiel: „$n$ ist durch $4$ teilbar“ impliziert „$n$ ist gerade“, aber nicht umgekehrt.
