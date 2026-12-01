---
fach: Analysis
semester: 1
kapitel: "06 - Differenzierbarkeit"
aliases: [Ableitungsregeln, differentiation rules]
tags: [analysis]
---
# Ableitungsregeln (differentiation rules)


> **Passende interaktive Visualisierung:** [Visualisierung öffnen ↗](https://lukasschreyoegg.github.io/analysis-visualizations/one-variable/derivative/)

Die Regeln zerlegen komplizierte Funktionen in bekannte Bausteine. Vor dem Ableiten lohnt sich, die äußerste Rechenoperation zu erkennen.

## Grundregeln
Für differenzierbare $f,g$ und Konstante $c$:

| Funktion | Ableitung |
|---|---|
| $cf$ | $cf'$ |
| $f+g$ | $f'+g'$ |
| $fg$ | $f'g+fg'$ |
| $f/g$ | $(f'g-fg')/g^2$, falls $g\ne0$ |
| $f(g(x))$ | $f'(g(x))g'(x)$ |

Die letzte Zeile ist die **Kettenregel**: äußere Ableitung, innere Funktion einsetzen, mit der inneren Ableitung multiplizieren.

## Standardableitungen

$$
(x^n)'=nx^{n-1},\quad (e^x)'=e^x,\quad (\ln x)'=\frac1x,\quad
(\sin x)'=\cos x,\quad (\cos x)'=-\sin x.
$$

Für $\ln x$ gilt $x>0$. Potenzregeln gelten im jeweiligen Definitionsbereich.

## Beispiel: Kettenregel
Für $f(x)=\sin(x^2)$ ist die äußere Funktion der Sinus und die innere $x^2$:

$$
f'(x)=\cos(x^2)\cdot2x.
$$

## Intuition
Produktregel: Beide Faktoren ändern sich, daher addiert man „Änderung links × rechts“ und „links × Änderung rechts“. Kettenregel: Eine Eingabeänderung wird erst durch die innere, dann durch die äußere Funktion weitergegeben.

## Typische Fehler
- Bei der Produktregel nur einen Faktor ableiten.
- Bei der Kettenregel die innere Ableitung vergessen.
- Beim Quotientenregel-Zähler die Reihenfolge vertauschen.
