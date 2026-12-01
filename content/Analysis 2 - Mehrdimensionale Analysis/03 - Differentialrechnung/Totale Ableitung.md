---
fach: Analysis
semester: 2
kapitel: "03 - Differentialrechnung"
aliases: [totales Differential, Fréchet-Ableitung, totale Differenzierbarkeit, Df, total derivative]
tags: [analysis]
---
# Totale Ableitung (total derivative)

Die totale Ableitung ist die beste lineare Näherung einer Funktion an einer Stelle. In 1D ist das eine Zahl (die Steigung), im $\mathbb R^n$ eine Matrix, die beschreibt, wie kleine Pfeile verzerrt werden.

![[Totale_Ableitung.svg]]

## Definition
**Formal:** Seien $X, Y$ normierte Räume (in der Vorlesung Banachräume), $U \subseteq X$ offen und $f: U \to Y$. Eine lineare Abbildung $f'(x_0)$ heißt **Ableitung** von $f$ bei $x_0$, wenn

$$\lim_{\Delta \to 0} \frac{\left\| f(x_0 + \Delta) - f(x_0) - f'(x_0)\,\Delta \right\|}{\|\Delta\|} = 0$$

- $f(x_0 + \Delta) - f(x_0)$: wie sich $f$ wirklich ändert, wenn man um $\Delta$ weitergeht *(Schritt 1)*
- $f'(x_0)\,\Delta$: was die lineare Näherung vorhersagt *(Schritt 2)*
- $\dfrac{\|\ldots\|}{\|\Delta\|} \to 0$: Der Fehler wird schneller klein als der Schritt $\Delta$, egal aus welcher Richtung $\Delta \to 0$ geht *(Schritt 3)*

Gleichwertig: $f(x_0 + \Delta) = f(x_0) + f'(x_0)\,\Delta + o(\|\Delta\|)$. Schreibweise auch $Df(x_0)$.

**Die Idee in drei Schritten:**
1. Von $x_0$ ein Stück $\Delta$ weggehen.
2. Die echte Änderung mit der Vorhersage einer linearen Abbildung vergleichen.
3. Der Fehler muss im Verhältnis zu $\Delta$ verschwinden, in jeder Richtung.

**Im $\mathbb R^n$:** Für $f: \mathbb R^n \to \mathbb R^m$ ist $f'(x_0)$ die $m \times n$-[[Jacobi-Matrix und Kettenregel|Jacobi-Matrix]] der [[Partielle Ableitung|partiellen Ableitungen]]:
$$f'(x_0) = \left(\frac{\partial f_i}{\partial x_j}(x_0)\right)_{i,j}$$

## Erklärung
**Warum durch $\|\Delta\|$ teilen?**
Ohne Teilen würde der Fehler bei jeder stetigen Funktion gegen $0$ gehen. Das Teilen verlangt mehr: Der Fehler muss klein sein *im Vergleich zum Schritt*. Genau das heißt, die lineare Näherung ist gut.

**Warum $U$ offen?**
Man muss von $x_0$ aus in alle Richtungen gehen können. Sonst wäre $f'(x_0)$ nicht eindeutig.

**Total vs. partiell**

| | was es bedeutet |
|---|---|
| partiell differenzierbar | entlang jeder Achse gibt es eine Tangente |
| total differenzierbar | eine Tangentialebene, die in *alle* Richtungen passt |
| stetig partiell differenzierbar | ⇒ total differenzierbar |

Partiell reicht nicht: $f(x,y) = \frac{xy}{x^2 + y^2}$, $f(0,0) = 0$ hat bei $0$ beide partiellen Ableitungen ($= 0$), ist aber nicht einmal stetig, denn auf der Diagonale ist $f = \frac12$. Mehr dazu: [[Zusammenhang Differenzierbarkeit im Rn]].

**Differenzierbar ⇒ stetig.**
$f(x_0 + \Delta) - f(x_0) = f'(x_0)\,\Delta + o(\|\Delta\|) \to 0$.

**Kettenregel:** $(g \circ f)'(x) = g'(f(x)) \circ f'(x)$. Im $\mathbb R^n$ heißt das: Jacobi-Matrizen multiplizieren.

## Intuition
Hineinzoomen: Unter dem Mikroskop sieht jede differenzierbare Abbildung linear aus. Kurven werden zu Geraden, das gekrümmte Gitter wird zu einem Parallelogramm-Gitter (Bild rechts). $f'(x_0)$ ist genau die Abbildung, die man im Mikroskop sieht.

Deshalb ist $\lvert\det f'(x_0)\rvert$ der lokale Flächenfaktor ([[Determinante]]). Daher kommt die Jacobi-Determinante im Transformationssatz.

## Beispiel
**Zeige:** $f(x,y) = x^2 + y^2$ ist überall total differenzierbar mit $f'(x_0, y_0) = (2x_0 \ \ 2y_0)$.

$$
\begin{aligned}
\Delta &= (h, k) \\
f(x_0 + h,\, y_0 + k) - f(x_0, y_0) &= 2x_0 h + h^2 + 2y_0 k + k^2 \\
&= \underbrace{(2x_0 \ \ 2y_0)\begin{pmatrix} h \\ k \end{pmatrix}}_{\text{linear}} + \underbrace{h^2 + k^2}_{\text{Rest}} \\
\frac{\lvert\text{Rest}\rvert}{\|\Delta\|} &= \frac{h^2 + k^2}{\sqrt{h^2 + k^2}} = \sqrt{h^2 + k^2} \;\to\; 0
\end{aligned}
$$
✓

**Bild rechts:** $f(x,y) = (x^2 - y^2,\ 2xy)$ bei $x_0 = (1, \tfrac12)$:
$$f'(x_0) = \begin{pmatrix} 2x & -2y \\ 2y & 2x \end{pmatrix}_{x_0} = \begin{pmatrix} 2 & -1 \\ 1 & 2 \end{pmatrix}, \qquad \det f'(x_0) = 5$$
Kleine Quadrate werden also gedreht und ungefähr 5-mal so groß.

## Typische Fehler
- Die Ableitung als Zahl oder Vektor denken statt als lineare Abbildung. Für $f: \mathbb R^n \to \mathbb R^m$ ist sie eine $m \times n$-Matrix.
- Aus „partiell differenzierbar“ auf „total differenzierbar“ schließen.
- In der Kettenregel die Reihenfolge vertauschen: erst $f'$, dann $g'$, also $g' \cdot f'$.
