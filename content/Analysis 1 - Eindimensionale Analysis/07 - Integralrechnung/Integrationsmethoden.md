---
fach: Analysis
semester: 1
kapitel: "07 - Integralrechnung"
aliases: [Integrationsregeln, integration techniques]
tags: [analysis]
---
# Integrationsmethoden (integration techniques)

Integration sucht eine Funktion, deren Ableitung der Integrand ist. Die Methode richtet sich danach, welche innere Struktur im Ausdruck steckt.

## Welche Methode wann?
| Integrand | Versuch |
|---|---|
| $f(g(x))g'(x)$ | Substitution $u=g(x)$ |
| Produkt aus „leicht ableitbar“ und „leicht integrierbar“ | Partielle Integration |
| rationale Funktion $P(x)/Q(x)$ | Polynomdivision, dann Partialbruchzerlegung |
| Symmetrie auf $[-a,a]$ | gerade/ungerade Funktion prüfen |

## Substitution
Wenn $u=g(x)$ und $du=g'(x)dx$, dann

$$
\int f(g(x))g'(x)\,dx=\int f(u)\,du.
$$

**Beispiel:** $\int 2x\cos(x^2)\,dx=\sin(x^2)+C$.

## Partielle Integration
Aus der Produktregel folgt

$$
\int u\,v'\,dx=uv-\int u'v\,dx.
$$

Sie ist hilfreich, wenn Ableiten einen Faktor vereinfacht, etwa bei $\int xe^x dx$:

$$
\int xe^x dx=xe^x-\int e^x dx=e^x(x-1)+C.
$$

## Verbindung
Nach dem Finden einer Stammfunktion wird das bestimmte Integral mit dem [[Hauptsatz der Differential- und Integralrechnung]] ausgewertet. Für rationale Funktionen ist oft [[Partialbruchzerlegung]] der entscheidende Zwischenschritt.

## Typische Fehler
- Bei Substitution das $dx$ beziehungsweise den Ableitungsfaktor nicht vollständig ersetzen.
- Bei bestimmten Integralen nach einer Substitution die Integrationsgrenzen nicht anpassen oder zurückwechseln.
- Das Minuszeichen bei partieller Integration verlieren.
