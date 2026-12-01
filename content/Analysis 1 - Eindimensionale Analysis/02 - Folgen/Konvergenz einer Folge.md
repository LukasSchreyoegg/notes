---
fach: Analysis
semester: 1
aliases: [Konvergenz, Grenzwert, Limes, Konvergenz von Folgen, Epsilon-N, convergence]
tags: [analysis]
---

# Konvergenz einer Folge (convergence)


> **Passende interaktive Visualisierung:** [Visualisierung öffnen ↗](https://lukasschreyoegg.github.io/analysis-visualizations/one-variable/limits/)

Eine Folge konvergiert gegen $a$, wenn ihre Glieder $a$ beliebig nahe kommen und dann auch dort bleiben.

![[Konvergenz_Schlauch.svg]]

## Definition
**Formal:** Eine Folge $(a_n)$ in $\mathbb C$ konvergiert gegen $a \in \mathbb C$, wenn

$$\forall \varepsilon > 0\ \ \exists N \in \mathbb N\ \ \forall n > N:\ \ |a_n - a| < \varepsilon$$

- $\forall \varepsilon > 0$: für jede noch so kleine Toleranz *(Schritt 1)*
- $\exists N \in \mathbb N$: gibt es eine Stelle $N$, die von $\varepsilon$ abhängen darf *(Schritt 2)*
- $\forall n > N:\ |a_n - a| < \varepsilon$: jedes spätere Glied ist weniger als $\varepsilon$ von $a$ entfernt *(Schritt 3)*

**Die Idee in drei Schritten:**
1. Irgendjemand gibt eine Toleranz $\varepsilon > 0$ vor: einen Schlauch um $a$.
2. Dann findet man eine Stelle $N$ in der Folge …
3. … ab der **alle** Glieder im Schlauch liegen.

Schreibweise: $a_n \to a$ oder $\lim_{n \to \infty} a_n = a$. Gibt es kein solches $a$, heißt die Folge divergent.

## Erklärung
**Die Reihenfolge der Quantoren ist alles.**
Erst kommt $\varepsilon$, dann $N$. Kleineres $\varepsilon$ → späteres $N$ (Bild rechts).
(Umgekehrt, $\exists N\ \forall \varepsilon$, hieße: ein $N$ für jedes $\varepsilon$. Dann wäre $a_n = a$ ab $N$ – viel zu stark)

**Endlich viele Ausreißer sind egal.**
Die ersten $N$ Glieder dürfen machen, was sie wollen. Merksatz: In jedem Schlauch liegen *fast alle* Glieder (alle bis auf endlich viele).

**Der Grenzwert ist eindeutig.**
Für zwei Kandidaten $a \neq a'$ nimmt man $\varepsilon = \frac13 |a - a'|$. Die beiden Schläuche überlappen nicht, und die Folge kann nicht ab einem $N$ in beiden liegen.

**Konvergent ⇒ beschränkt.**
Ab $N$ liegt alles im Schlauch, davor gibt es nur endlich viele Glieder. Umgekehrt falsch: $(-1)^n$ ist beschränkt, konvergiert aber nicht.

**Rechenregeln:** Aus $a_n \to a$ und $b_n \to b$ folgt
$$a_n + b_n \to a + b, \qquad a_n b_n \to ab, \qquad \frac{a_n}{b_n} \to \frac{a}{b} \quad (b \neq 0).$$

## Intuition
Ein Spiel: Der Gegner nennt ein $\varepsilon$, du musst ein passendes $N$ liefern. Konvergenz heißt, du gewinnst jede Runde – egal wie klein sein $\varepsilon$ ist.

Genau so arbeitet jedes numerische Verfahren: Für jede gewünschte Genauigkeit gibt es einen Schritt, ab dem das Ergebnis gut genug ist.

Ohne den Grenzwert vorher zu kennen, prüft man Konvergenz mit der [[Cauchy-Folge|Cauchy-Bedingung]].

## Beispiel
**Zeige:** $a_n = \dfrac{3n}{n+2} \to 3$.

**Schmierzettel** (rückwärts rechnen):
$$|a_n - 3| = \left| \frac{3n - 3(n+2)}{n+2} \right| = \frac{6}{n+2} < \frac{6}{n}$$
Gesucht: $\frac{6}{n} < \varepsilon$, also $n > \frac{6}{\varepsilon}$.

**Reinschrift:**
Sei $\varepsilon > 0$. Wähle $N \in \mathbb N$ mit $N \geq \frac{6}{\varepsilon}$. Für alle $n > N$ gilt
$$|a_n - 3| < \frac{6}{n} < \frac{6}{N} \leq \varepsilon. \qquad \square$$

Konkret: Für $\varepsilon = 0{,}01$ reicht $N = 600$.

**Gegenbeispiel:** $(-1)^n$ springt zwischen $1$ und $-1$. Ein Schlauch mit $\varepsilon = \frac12$ ist nur $1$ breit und kann nie beide Werte enthalten.

## Typische Fehler
- $N$ hängt von $n$ ab. Es darf nur von $\varepsilon$ abhängen.
- Nur zeigen, dass *ein* Glied im Schlauch liegt, statt *alle* ab $N$.
