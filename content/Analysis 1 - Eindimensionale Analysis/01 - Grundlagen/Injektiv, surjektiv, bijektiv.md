---
fach: Analysis
semester: 1
kapitel: "01 - Grundlagen"
aliases: [injektive Funktion, surjektive Funktion, bijektive Funktion, injective surjective bijective]
tags: [analysis]
---
# Injektiv, surjektiv, bijektiv (injective, surjective, bijective)

Diese drei Eigenschaften beschreiben, wie eine Funktion ihre Eingaben auf die Zielmenge verteilt. Entscheidend sind immer **Definitionsmenge und Zielmenge**.

## Definition
Für $f:X\to Y$:

- **Injektiv:** Verschiedene Eingaben haben verschiedene Bilder: $f(x_1)=f(x_2)\Rightarrow x_1=x_2$.
- **Surjektiv:** Jedes $y\in Y$ wird getroffen: $\forall y\in Y\;\exists x\in X: f(x)=y$.
- **Bijektiv:** Injektiv und surjektiv zugleich.

## Erklärung
**Injektiv = kein Zusammenfalten.** Es gibt höchstens eine Lösung von $f(x)=y$.

**Surjektiv = Zielmenge wird ausgeschöpft.** Es gibt mindestens eine Lösung von $f(x)=y$ für jedes Ziel $y$.

**Bijektiv = genau eine Lösung.** Dann besitzt $f$ eine Umkehrfunktion $f^{-1}:Y\to X$.

## Beispiel
Die Funktion $f:\mathbb R\to\mathbb R$, $f(x)=x^3$, ist bijektiv: $x^3=y$ hat für jedes $y$ genau die Lösung $x=\sqrt[3]{y}$.

$g:\mathbb R\to\mathbb R$, $g(x)=x^2$, ist weder injektiv ($g(1)=g(-1)$) noch surjektiv (negative Zahlen werden nicht getroffen). Mit Zielmenge $[0,\infty)$ wird sie surjektiv, aber bleibt nicht injektiv.

Die Umkehrbarkeit einer linearen Abbildung hat ähnliche Eindeutigkeits- und Existenzteile; siehe [[Inverse Matrix]].
