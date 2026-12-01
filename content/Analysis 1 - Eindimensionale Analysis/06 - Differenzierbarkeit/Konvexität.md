---
fach: Analysis
semester: 1
kapitel: "06 - Differenzierbarkeit"
aliases: [konvexe Funktion, convexity, convex function]
tags: [analysis]
---
# Konvexität (convexity)

Eine konvexe Funktion liegt unter jeder Verbindungssehne ihres Graphen. Anschaulich ist ihr Graph nach oben geöffnet; ihre Steigung nimmt nicht ab.

## Definition
$f:I\to\mathbb R$ auf einem Intervall $I$ heißt konvex, wenn für alle $x,y\in I$ und $\lambda\in[0,1]$ gilt

$$
f(\lambda x+(1-\lambda)y)\le\lambda f(x)+(1-\lambda)f(y).
$$

Die linke Seite ist der Funktionswert auf der Strecke zwischen $x$ und $y$; rechts liegt die entsprechende Höhe der Sehne.

## Ableitungskriterien
- Ist $f$ differenzierbar, dann ist $f$ konvex genau dann, wenn $f'$ monoton wächst.
- Ist $f$ zweimal differenzierbar, genügt $f''(x)\ge0$ auf $I$.
- $f''>0$ bedeutet streng konvex.

## Beispiel
$f(x)=x^2$ ist streng konvex, denn $f''(x)=2>0$. Daher ist jede Tangente eine globale untere Schranke des Graphen.

## Verbindung zu Extrema
Bei einer konvexen Funktion ist jedes lokale Minimum bereits global. Ist zusätzlich streng konvex, kann es höchstens ein Minimum geben: [[Lokale Extrema]].

## Typische Fehler
- Konvexität mit „der Graph sieht wie eine Schüssel aus“ begründen, ohne das betrachtete Intervall festzulegen.
- Aus $f''(x_0)>0$ an nur einer Stelle auf Konvexität im ganzen Intervall schließen; das Kriterium muss auf dem ganzen Intervall gelten.
