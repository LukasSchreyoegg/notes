---
fach: Analysis
semester: 1
aliases: [Zusammenhang Stetigkeit Ableitung Integral, continuity differentiability integrability]
tags: [analysis, zusammenhang]
---
# Was Stetigkeit, Differenzierbarkeit und Integrierbarkeit verbindet

Stetigkeit, Differenzierbarkeit und Integrierbarkeit sind verschiedene Stufen der Regularität: Differenzierbarkeit ist stärker als Stetigkeit; auf einem kompakten Intervall reicht Stetigkeit bereits für Riemann-Integrierbarkeit.

## Die Beziehungen
| Eigenschaft | Folgerung | Bild im Kopf |
|---|---|---|
| differenzierbar | stetig | eine lokale Tangente erzwingt einen zusammenhängenden Funktionswert |
| stetig auf $[a,b]$ | Riemann-integrierbar | auf einer kompakten Strecke lässt sich der Graph durch Rechtecke beliebig gut umschließen |
| differenzierbar auf $[a,b]$ | stetig und daher integrierbar | beide Schritte hintereinander |
| Riemann-integrierbar | keine Stetigkeit nötig | einzelne Sprünge ändern die Fläche nicht entscheidend |

## Warum hängt das zusammen?
**Differenzierbar ⇒ stetig.** Die Änderung hat die Form $f(x+h)-f(x)=f'(x)h+o(h)$ und geht daher für $h\to0$ gegen null.

**Stetig auf einem abgeschlossenen, beschränkten Intervall ⇒ Riemann-integrierbar.** Gleichmäßige Stetigkeit verhindert, dass die Funktionswerte innerhalb kleiner Teilintervalle stark auseinanderliegen. Dadurch nähern Ober- und Untersummen denselben Wert.

**Der Hauptsatz verbindet Ableitung und Integral.** Ist $f$ stetig, dann ist $F(x)=\int_a^x f(t)\,dt$ eine Stammfunktion. Umgekehrt berechnet eine Stammfunktion das bestimmte Integral: [[Hauptsatz der Differential- und Integralrechnung]].

## Was nicht folgt
- Stetig $\not\Rightarrow$ differenzierbar: $f(x)=|x|$ ist stetig, aber bei $0$ nicht differenzierbar.
- Riemann-integrierbar $\not\Rightarrow$ stetig: Die Sprungfunktion $f(x)=0$ für $x<0$, $f(x)=1$ für $x\ge0$ auf $[-1,1]$ ist integrierbar, aber bei $0$ unstetig.
- Ein bestimmtes Integral ist keine geometrische Fläche, wenn $f$ unter der Achse liegt; dort zählt es negativ: [[Riemann-Integral]].

## Ein Beispiel, in dem alles zusammenspielt
Für $f(x)=x^2$ auf $[0,1]$ gilt: $f$ ist differenzierbar, also stetig und integrierbar. Die Ableitung $2x$ beschreibt die lokale Steigung; das Integral $\int_0^1x^2\,dx=\frac13$ summiert die Werte. Mit der Stammfunktion $F(x)=x^3/3$ verbindet der Hauptsatz beides.

## Typische Anwendung
In der Mechanik beschreibt $x(t)$ die Position, $x'(t)$ die Geschwindigkeit und $\int_{t_0}^{t_1}v(t)\,dt$ die Ortsänderung. Die Voraussetzungen klären, wann diese Größen mathematisch sauber zusammenhängen.
