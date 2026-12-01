---
fach: Analysis
semester: 1
kapitel: "04 - Exponentialfunktion"
aliases: [Sinus, Kosinus, Tangens, trigonometric functions]
tags: [analysis]
---
# Trigonometrische Funktionen (trigonometric functions)

Sinus und Kosinus beschreiben periodische Bewegung. Am Einheitskreis ist $\cos x$ die horizontale und $\sin x$ die vertikale Koordinate des Punktes zum Winkel $x$.

## Definition und Periode
Beide Funktionen haben Periode $2\pi$:

$$
\sin(x+2\pi)=\sin x,\qquad \cos(x+2\pi)=\cos x.
$$

$\sin$ ist ungerade, $\cos$ gerade. Außerdem gilt $\sin^2x+\cos^2x=1$.

## Ableitungen

$$
(\sin x)'=\cos x,\qquad (\cos x)'=-\sin x.
$$

Der Winkel muss im Bogenmaß gemessen werden. Dann ist die Ableitung des Sinus genau der Kosinus.

## Phasenverschiebung
Eine Schwingung $A\cos(\omega t+\varphi)$ hat Amplitude $|A|$, Kreisfrequenz $\omega$ und Periode $T=2\pi/|\omega|$. Der Term $\varphi$ verschiebt die Phase.

**Komplexe Kurzform:** $e^{ix}=\cos x+i\sin x$. Sinus und Kosinus sind Real- und Imaginärteil der komplexen Exponentialfunktion: [[Komplexe Zahlen]].

## Beispiel
Für $x(t)=3\cos(2t)$ ist die Amplitude $3$, die Kreisfrequenz $2$ und die Periode $T=\pi$.

## Typische Fehler
- Gradmaß und Bogenmaß vermischen.
- Bei $\cos x$ das Minuszeichen in der Ableitung vergessen.
- $\omega$ als Frequenz in Hertz lesen: Die Frequenz ist $f=|\omega|/(2\pi)$.
