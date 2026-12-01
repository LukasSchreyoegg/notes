---
fach: Analysis
semester: 1
kapitel: "01 - Grundlagen"
aliases: [kleinste obere Schranke, größte untere Schranke, supremum and infimum]
tags: [analysis]
---
# Supremum und Infimum (supremum and infimum)

Das Supremum ist die schärfste obere Schranke einer Menge; das Infimum die schärfste untere. Anders als Maximum und Minimum müssen sie nicht zur Menge gehören.

## Definition
$s$ heißt **Supremum** von $A\subseteq\mathbb R$, wenn

1. $a\le s$ für alle $a\in A$ (obere Schranke), und
2. jede obere Schranke $u$ erfüllt $s\le u$ (kleinste obere Schranke).

Das Supremum schreibt man $\sup A$. Entsprechend ist $\inf A$ die größte untere Schranke.

## Maximum oder Supremum?
Ein Maximum ist ein Element der Menge, das alle anderen übertrifft. Daher gilt: Maximum $\Rightarrow$ Supremum, aber nicht umgekehrt.

**Beispiel:** Für $A=(0,1)$ ist $\sup A=1$ und $\inf A=0$, aber weder $1$ noch $0$ liegt in $A$. Es gibt kein Maximum und kein Minimum.

Für $B=[0,1]$ sind dagegen $\min B=\inf B=0$ und $\max B=\sup B=1$.

## Warum Analysis das braucht
Die Vollständigkeit von $\mathbb R$ garantiert: Jede nichtleere, nach oben beschränkte Teilmenge besitzt ein Supremum. Daraus folgen zentrale Konvergenzresultate, etwa der Satz über monotone Folgen: [[Monotone Folge]].

## Typischer Fehler
Eine Schranke muss nicht angenommen werden. Zum Prüfen des Supremums braucht man beide Teile der Definition: obere Schranke **und** kleinste davon.
