---
fach: Analysis
semester: 1
kapitel: "07 - Integralrechnung"
aliases: [Partialbruchzerlegung, partial fraction decomposition]
tags: [analysis]
---
# Partialbruchzerlegung (partial fraction decomposition)

Partialbruchzerlegung schreibt eine rationale Funktion als Summe einfacher Brüche. So wird ihr Integral auf Logarithmen und Potenzen zurückgeführt.

## Vorgehen
Für $P(x)/Q(x)$:

1. Falls $\deg P\ge\deg Q$: zuerst Polynomdivision.
2. Den Nenner über $\mathbb R$ in lineare und irreduzible quadratische Faktoren zerlegen.
3. Für jeden Faktor den passenden Ansatz aufstellen.
4. Koeffizienten durch Koeffizientenvergleich oder geschicktes Einsetzen bestimmen.

## Ansätze
- Einfacher Faktor $(x-a)$: $\frac{A}{x-a}$.
- Potenz $(x-a)^k$: $\frac{A_1}{x-a}+\dots+\frac{A_k}{(x-a)^k}$.
- Irreduzibles Quadrat $x^2+px+q$: $\frac{Bx+C}{x^2+px+q}$.
- Höhere Potenzen eines quadratischen Faktors: Zähler jeweils linear.

## Beispiel

$$
\frac1{x(x+1)}=\frac A{x}+\frac B{x+1}.
$$

Aus $1=A(x+1)+Bx$ folgt mit $x=0$: $A=1$, mit $x=-1$: $B=-1$. Daher

$$
\int\frac1{x(x+1)}\,dx=\ln|x|-\ln|x+1|+C.
$$

Die Logarithmen gelten auf jedem Intervall, das keine Polstelle überquert.

## Verbindung
Diese Methode ist ein Teil der [[Integrationsmethoden]] und wird nach dem [[Hauptsatz der Differential- und Integralrechnung]] für bestimmte Integrale eingesetzt.

## Typische Fehler
- Bei unechten Brüchen die Polynomdivision überspringen.
- Bei mehrfachen Faktoren Terme im Ansatz weglassen.
- $\ln|x-a|$ ohne Betrag schreiben, obwohl das betrachtete Intervall auch negative Argumente zulässt.
