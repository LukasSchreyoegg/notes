---
fach: Analysis
semester: 1
kapitel: "01 - Grundlagen"
aliases: [Mengenlehre, Quantorenschreibweise, sets and quantifiers]
tags: [analysis]
---
# Mengen und Quantoren (sets and quantifiers)

Mengen sammeln Objekte; Quantoren sagen, ob eine Aussage für **alle** oder **mindestens ein** Objekt gilt. Zusammen bilden sie die Sprache, in der Analysis-Definitionen präzise werden.

## Mengen
Für Mengen $A,B$ bedeuten

| Schreibweise | Bedeutung |
|---|---|
| $x\in A$ | $x$ ist Element von $A$ |
| $A\subseteq B$ | Jedes Element von $A$ liegt in $B$ |
| $A\cap B$ | Elemente, die in beiden Mengen liegen |
| $A\cup B$ | Elemente, die in mindestens einer liegen |
| $A\setminus B$ | Elemente aus $A$, die nicht in $B$ liegen |

Eine Menge kann durch Auflisten oder durch eine Eigenschaft beschrieben werden, etwa $\{x\in\mathbb R\mid x^2<1\}=(-1,1)$.

## Quantoren lesen
- $\forall x\in A: P(x)$: Für jedes Element von $A$ gilt $P$.
- $\exists x\in A: P(x)$: Mindestens ein Element von $A$ erfüllt $P$.
- $\exists!x\in A: P(x)$: Genau ein Element erfüllt $P$.

Die Reihenfolge zählt: $\forall x\,\exists y: y>x$ ist wahr in $\mathbb R$; $\exists y\,\forall x: y>x$ ist falsch.

## Negation
Beim Verneinen wird aus „für alle“ ein „es gibt“ und umgekehrt:

$$
\neg(\forall x\in A: P(x)) \iff \exists x\in A: \neg P(x).
$$

So wird die Definition einer [[Konvergenz einer Folge|konvergenten Folge]] widerlegt: Man findet eine Toleranz $\varepsilon$, für die beliebig spät noch ein Glied außerhalb des Schlauchs liegt.

## Typische Fehler
- $\exists$ heißt „mindestens eins“, nicht „genau eins“.
- Bei verschachtelten Quantoren darf man die Reihenfolge nicht vertauschen.
- Für eine Allaussage reicht kein einzelnes Beispiel; für ihre Widerlegung reicht ein Gegenbeispiel. Siehe [[Aussagenlogik und Beweistechniken]].
