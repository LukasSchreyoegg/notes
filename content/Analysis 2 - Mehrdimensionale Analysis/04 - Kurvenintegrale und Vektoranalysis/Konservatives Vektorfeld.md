---
fach: Analysis
semester: 2
kapitel: "04 - Kurvenintegrale und Vektoranalysis"
aliases: [konservatives Feld, Potentialfeld, conservative vector field]
tags: [analysis]
---
# Konservatives Vektorfeld (conservative vector field)

Ein konservatives Vektorfeld ist der Gradient eines Potentials. Seine Arbeit zwischen zwei Punkten hängt nur von Anfang und Ende ab, nicht vom gewählten Weg.

## Definition
Ein Feld $F:U\to\mathbb R^n$ heißt konservativ, wenn es ein Potential $\phi:U\to\mathbb R$ gibt mit

$$
F=\nabla\phi.
$$

## Folgen
Für jeden stückweise glatten Weg $\gamma$ von $A$ nach $B$ gilt

$$
\int_\gamma F\cdot dr=\phi(B)-\phi(A).
$$

Also haben alle Wege zwischen denselben Endpunkten denselben Wert; jedes geschlossene Kurvenintegral ist null.

## Beispiel
Für $F(x,y)=(2x,2y)$ ist $\phi(x,y)=x^2+y^2$, denn $\nabla\phi=F$. Von $A$ nach $B$ ist die Arbeit $|B|^2-|A|^2$, unabhängig vom Weg.

## Wie erkennt man das?
Notwendig ist $\operatorname{rot}F=0$. Auf einem einfach zusammenhängenden Gebiet ist ein stetig differenzierbares rotationsfreies Feld auch konservativ. Ohne passende Gebietstopologie reicht Rotation null nicht: [[Poincaré-Lemma]].

In der Physik sind konservative Kräfte besonders wichtig, weil ihre Arbeit über ein Potential beschrieben wird.

## Typische Fehler
- Aus Rotation null ohne Prüfung des Gebiets auf ein globales Potential schließen.
- Bei der Potentialsuche nur eine Komponente integrieren und die übrigen Ableitungen nicht abgleichen.
