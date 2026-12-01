---
fach: Analysis
semester: 1
kapitel: "02 - Folgen"
aliases: [Häufungspunkt einer Folge, Satz von Bolzano-Weierstraß, subsequence convergence]
tags: [analysis]
---
# Häufungspunkt und Bolzano-Weierstraß (cluster point and Bolzano–Weierstrass)

Ein Häufungspunkt ist ein Wert, dem unendlich viele Folgenglieder beliebig nahe kommen. Der Satz von Bolzano-Weierstraß garantiert solche Werte für jede beschränkte reelle Folge.

## Definition
$a\in\mathbb R$ ist Häufungspunkt von $(a_n)$, wenn es eine Teilfolge $(a_{n_k})$ gibt mit $a_{n_k}\to a$.

Das bedeutet: Man darf Glieder weglassen, aber ihre Reihenfolge nicht ändern.

## Satz von Bolzano-Weierstraß
**Aussage.** Jede beschränkte Folge in $\mathbb R^d$ besitzt eine konvergente Teilfolge.

**Die Idee in drei Schritten:**
1. Eine beschränkte Folge liegt in einem abgeschlossenen, beschränkten Kasten.
2. Teile den Kasten wiederholt in kleinere Kästen und wähle jeweils einen, der unendlich viele Glieder enthält.
3. Die Kästen schrumpfen auf einen Punkt; durch Auswahl steigender Indizes entsteht eine Teilfolge, die dorthin konvergiert.

## Beispiel
Die Folge $a_n=(-1)^n$ ist beschränkt und selbst nicht konvergent. Die geraden Indizes liefern die Teilfolge $1,1,1,\ldots$, die ungeraden $-1,-1,-1,\ldots$. Ihre Häufungspunkte sind $1$ und $-1$.

## Zusammenhang
Eine beschränkte Folge muss nicht konvergieren. Zusammen mit Monotonie reicht Beschränktheit aber: [[Monotone Folge]]. Für die Definition des Grenzwerts einer Teilfolge gilt dieselbe $\varepsilon$-Logik wie bei [[Konvergenz einer Folge]].

## Typische Fehler
- Ein Häufungspunkt muss nicht Grenzwert der ganzen Folge sein.
- Beschränktheit allein garantiert eine konvergente Teilfolge, nicht die Konvergenz der ursprünglichen Folge.
