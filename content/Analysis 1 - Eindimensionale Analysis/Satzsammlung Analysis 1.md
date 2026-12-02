---
fach: Analysis
semester: 1
kapitel: "Satzsammlung"
aliases: [Alle Sätze Analysis 1, Theoreme Analysis 1]
tags: [analysis, satzsammlung]
---
# Satzsammlung Analysis 1

Diese Seite sammelt die Sätze, Kriterien und zentralen Folgerungen aus den Themen von Analysis 1. Die Voraussetzungen stehen jeweils direkt bei der Aussage; die verlinkten Themennotizen enthalten Erklärungen und Beispiele. Zum roten Faden siehe [[Analysis 1 - Eindimensionale Analysis/Analysis 1 - Überblick|Analysis 1 - Überblick]] und [[Analysis 1 - Eindimensionale Analysis/Zusammenhang Analysis 1|Zusammenhang Analysis 1]].

## 01 · Grundlagen und Vollständigkeit

### Vollständigkeit der reellen Zahlen

Jede nichtleere, nach oben beschränkte Menge $A\subseteq\mathbb R$ besitzt ein Supremum $\sup A\in\mathbb R$. Entsprechend besitzt jede nichtleere, nach unten beschränkte Menge ein Infimum. Das ist die Grundlage vieler Grenzwertsätze, insbesondere des Satzes über monotone Folgen. Siehe [[Analysis 1 - Eindimensionale Analysis/01 - Grundlagen/Supremum und Infimum|Supremum und Infimum]].

### Vollständige Induktion

Gilt eine Aussage $P(n_0)$ und folgt für jedes $n\ge n_0$ aus $P(n)$ auch $P(n+1)$, dann gilt $P(n)$ für alle $n\ge n_0$. Siehe [[Analysis 1 - Eindimensionale Analysis/01 - Grundlagen/Vollständige Induktion|Vollständige Induktion]].

### Abzählbarkeit

$\mathbb Z$ und $\mathbb Q$ sind abzählbar; $\mathbb R$ ist überabzählbar. Insbesondere können rationale Zahlen dicht in $\mathbb R$ liegen, obwohl die meisten reellen Zahlen irrational sind. Siehe [[Analysis 1 - Eindimensionale Analysis/01 - Grundlagen/Abzählbarkeit|Abzählbarkeit]].

### Umkehrfunktion

Eine Abbildung $f:X\to Y$ besitzt genau dann eine Umkehrfunktion $f^{-1}:Y\to X$, wenn sie bijektiv ist. Injektivität bedeutet Eindeutigkeit der Urbilder, Surjektivität deren Existenz. Siehe [[Analysis 1 - Eindimensionale Analysis/01 - Grundlagen/Injektiv, surjektiv, bijektiv|Injektiv, surjektiv, bijektiv]].

## 02 · Folgen

### Eindeutigkeit und Rechenregeln für Grenzwerte

Eine konvergente Folge besitzt genau einen Grenzwert und ist beschränkt. Aus $a_n\to a$ und $b_n\to b$ folgt

$$
a_n+b_n\to a+b,\qquad a_nb_n\to ab.
$$

Wenn $b\ne0$, dann ist $b_n\ne0$ für alle hinreichend großen $n$ und $a_n/b_n\to a/b$. Siehe [[Analysis 1 - Eindimensionale Analysis/02 - Folgen/Konvergenz einer Folge|Konvergenz einer Folge]].

### Cauchy-Kriterium

In $\mathbb R$ und $\mathbb C$ konvergiert eine Folge genau dann, wenn sie eine Cauchy-Folge ist:

$$
\forall\varepsilon>0\ \exists N\ \forall m,n>N:\ |a_n-a_m|<\varepsilon.
$$

Die Vollständigkeit des Zahlenraums ist entscheidend; in $\mathbb Q$ gilt die Rückrichtung nicht allgemein. Siehe [[Analysis 1 - Eindimensionale Analysis/02 - Folgen/Cauchy-Folge|Cauchy-Folge]].

### Satz über monotone Folgen

Jede monoton wachsende und nach oben beschränkte reelle Folge konvergiert gegen das Supremum ihrer Folgenglieder. Jede monoton fallende und nach unten beschränkte Folge konvergiert gegen deren Infimum. Siehe [[Analysis 1 - Eindimensionale Analysis/02 - Folgen/Monotone Folge|Monotone Folge]].

### Satz von Bolzano–Weierstraß

Jede beschränkte Folge in $\mathbb R^d$ besitzt eine konvergente Teilfolge. Die ganze Folge muss dabei nicht konvergieren. Siehe [[Analysis 1 - Eindimensionale Analysis/02 - Folgen/Häufungspunkt und Bolzano-Weierstraß|Bolzano–Weierstraß]].

## 03 · Reihen und Potenzreihen

### Notwendige Bedingung für Reihen

Wenn $\sum_{n=1}^{\infty}a_n$ konvergiert, dann gilt $a_n\to0$. Die Umkehrung ist falsch; etwa divergiert die harmonische Reihe $\sum 1/n$. Siehe [[Analysis 1 - Eindimensionale Analysis/03 - Reihen/Reihe|Reihe]].

### Geometrische Reihe

Für $|q|<1$ gilt

$$
\sum_{n=0}^{\infty}q^n=\frac1{1-q}.
$$

Für $|q|\ge1$ divergiert sie. Siehe [[Analysis 1 - Eindimensionale Analysis/03 - Reihen/Reihe|Reihe]].

### Konvergenzkriterien

- **Vergleich:** Für schließlich $0\le a_n\le b_n$ folgt aus der Konvergenz von $\sum b_n$ die Konvergenz von $\sum a_n$. Für schließlich $0\le b_n\le a_n$ folgt aus der Divergenz von $\sum b_n$ die Divergenz von $\sum a_n$.
- **Quotientenkriterium:** Existiert $L=\lim |a_{n+1}/a_n|$, dann konvergiert die Reihe absolut für $L<1$ und divergiert für $L>1$. Bei $L=1$ entscheidet das Kriterium nicht.
- **Wurzelkriterium:** Für $L=\limsup_{n\to\infty}\sqrt[n]{|a_n|}$ gelten dieselben Schlüsse: absolute Konvergenz bei $L<1$, Divergenz bei $L>1$.
- **Leibniz-Kriterium:** Ist $a_n\ge0$, monoton fallend und $a_n\to0$, dann konvergiert $\sum (-1)^n a_n$. Der Betrag des Restfehlers nach $N$ Summanden ist höchstens $a_{N+1}$.
- **Integraltest:** Ist $f$ positiv und monoton fallend, so konvergieren $\sum f(n)$ und $\int_1^\infty f(x)\,dx$ gemeinsam oder divergieren gemeinsam.

Siehe [[Analysis 1 - Eindimensionale Analysis/03 - Reihen/Konvergenzkriterien für Reihen|Konvergenzkriterien für Reihen]].

### Absolute Konvergenz

Aus $\sum |a_n|<\infty$ folgt die Konvergenz von $\sum a_n$. Eine absolut konvergente reelle oder komplexe Reihe darf beliebig umgeordnet werden, ohne ihren Wert zu ändern. Siehe [[Analysis 1 - Eindimensionale Analysis/03 - Reihen/Absolute Konvergenz|Absolute Konvergenz]].

### Potenzreihensatz

Zu $\sum_{n=0}^{\infty}a_n(x-x_0)^n$ gibt es einen Konvergenzradius $R\in[0,\infty]$: Die Reihe konvergiert für $|x-x_0|<R$ absolut und divergiert für $|x-x_0|>R$. Randpunkte müssen einzeln geprüft werden. Innerhalb des Konvergenzradius darf gliedweise differenziert und integriert werden; der Radius bleibt dabei gleich. Allgemein gilt

$$
\frac1R=\limsup_{n\to\infty}\sqrt[n]{|a_n|}.
$$

Siehe [[Analysis 1 - Eindimensionale Analysis/03 - Reihen/Potenzreihe|Potenzreihe]].

## 04 · Stetigkeit

### Folgenkriterium und Rechenregeln

Eine Funktion $f$ ist in $x_0$ stetig genau dann, wenn für jede Folge $x_n\to x_0$ auch $f(x_n)\to f(x_0)$ gilt. Summen, Produkte und Verkettungen stetiger Funktionen sind stetig; ein Quotient ist dort stetig, wo der Nenner nicht null ist. Siehe [[Analysis 1 - Eindimensionale Analysis/05 - Stetigkeit/Stetigkeit|Stetigkeit]].

### Zwischenwertsatz

Ist $f:[a,b]\to\mathbb R$ stetig und liegt $y$ zwischen $f(a)$ und $f(b)$, dann gibt es ein $c\in[a,b]$ mit $f(c)=y$. Insbesondere besitzt $f$ eine Nullstelle, wenn die Randwerte verschiedene Vorzeichen haben oder einer davon null ist. Siehe [[Analysis 1 - Eindimensionale Analysis/05 - Stetigkeit/Zwischenwertsatz|Zwischenwertsatz]].

### Satz vom Maximum und Minimum

Ist $f:[a,b]\to\mathbb R$ stetig, dann nimmt $f$ auf $[a,b]$ ein Minimum und ein Maximum an. Die abgeschlossenen, beschränkten Intervallgrenzen und die Stetigkeit sind wesentlich. Siehe [[Analysis 1 - Eindimensionale Analysis/05 - Stetigkeit/Satz vom Maximum|Satz vom Maximum]].

### Satz von Heine–Cantor

Jede stetige Funktion auf einem kompakten Intervall $[a,b]$ ist gleichmäßig stetig: Zu jedem $\varepsilon>0$ gibt es ein einziges $\delta>0$, das für alle Punkte des Intervalls funktioniert. Siehe [[Analysis 1 - Eindimensionale Analysis/05 - Stetigkeit/Gleichmäßige Stetigkeit|Gleichmäßige Stetigkeit]].

### Stetigkeit und Riemann-Integrierbarkeit

Jede stetige Funktion auf einem abgeschlossenen, beschränkten Intervall ist Riemann-integrierbar. Die Umkehrung gilt nicht: Eine beschränkte Sprungfunktion kann integrierbar und unstetig sein. Siehe [[Analysis 1 - Eindimensionale Analysis/Zusammenhang Stetig, differenzierbar, integrierbar|Stetigkeit, Differenzierbarkeit und Integrierbarkeit]].

## 05 · Differenzierbarkeit und Extremwerte

### Differenzierbarkeit impliziert Stetigkeit

Ist $f$ in $x_0$ differenzierbar, dann ist $f$ dort stetig. Die Umkehrung gilt nicht allgemein. Siehe [[Analysis 1 - Eindimensionale Analysis/06 - Differenzierbarkeit/Differenzierbarkeit|Differenzierbarkeit]].

### Satz von Rolle und Mittelwertsatz

Ist $f$ stetig auf $[a,b]$ und differenzierbar auf $(a,b)$, dann gibt es ein $c\in(a,b)$ mit

$$
f'(c)=\frac{f(b)-f(a)}{b-a}.
$$

Im Spezialfall $f(a)=f(b)$ ergibt sich der Satz von Rolle: $f'(c)=0$. Daraus folgen: $f'=0$ auf einem Intervall impliziert, dass $f$ konstant ist; $f'\ge0$ impliziert Monotonie; $|f'|\le L$ impliziert $|f(y)-f(x)|\le L|y-x|$. Siehe [[Analysis 1 - Eindimensionale Analysis/06 - Differenzierbarkeit/Mittelwertsatz|Mittelwertsatz]].

### Satz von Fermat und Test mit der zweiten Ableitung

Hat eine differenzierbare Funktion an einer inneren Stelle $x_0$ ein lokales Extremum, dann gilt $f'(x_0)=0$. Ist zusätzlich $f'(x_0)=0$ und $f''(x_0)>0$, liegt ein striktes lokales Minimum vor; bei $f''(x_0)<0$ ein striktes lokales Maximum. Für $f''(x_0)=0$ ist der Test unentschieden. Siehe [[Analysis 1 - Eindimensionale Analysis/06 - Differenzierbarkeit/Lokale Extrema|Lokale Extrema]].

### Ableitungskriterien für Konvexität

Auf einem Intervall gilt für differenzierbares $f$: $f$ ist konvex genau dann, wenn $f'$ monoton wächst. Ist $f$ zweimal differenzierbar, so genügt $f''\ge0$ auf dem ganzen Intervall; $f''>0$ impliziert strenge Konvexität. Jedes lokale Minimum einer konvexen Funktion ist global. Siehe [[Analysis 1 - Eindimensionale Analysis/06 - Differenzierbarkeit/Konvexität|Konvexität]].

### Regel von l’Hôpital

Liegt beim Grenzwert $f(x)/g(x)$ die Form $0/0$ vor, sind $f,g$ in einer punktierten Umgebung differenzierbar, ist $g'\ne0$ und existiert $\lim f'(x)/g'(x)=L$ (auch $L=\pm\infty$), dann gilt unter den üblichen einseitigen oder zweiseitigen Grenzwertvoraussetzungen

$$
\lim_{x\to x_0}\frac{f(x)}{g(x)}=L.
$$

Eine entsprechende Fassung gilt für $\infty/\infty$ und Grenzwerte im Unendlichen. Siehe [[Analysis 1 - Eindimensionale Analysis/06 - Differenzierbarkeit/Regel von L'Hospital|Regel von l’Hôpital]].

## 06 · Integralrechnung

### Eigenschaften des Riemann-Integrals

Für integrierbare Funktionen und $a\le c\le b$ gilt

$$
\int_a^b f=-\int_b^a f,\qquad
\int_a^c f+\int_c^b f=\int_a^b f.
$$

Aus $f\le g$ folgt $\int_a^b f\le\int_a^b g$. Das Integral zählt Flächen unterhalb der Achse negativ. Siehe [[Analysis 1 - Eindimensionale Analysis/07 - Integralrechnung/Riemann-Integral|Riemann-Integral]].

### Hauptsatz der Differential- und Integralrechnung

Ist $f$ stetig und $F(x)=\int_a^x f(t)\,dt$, dann ist $F'(x)=f(x)$. Ist umgekehrt $F'=f$ auf $[a,b]$, dann gilt die Newton–Leibniz-Formel

$$
\int_a^b f(x)\,dx=F(b)-F(a).
$$

Zwei Stammfunktionen derselben Funktion unterscheiden sich auf einem Intervall nur um eine Konstante. Siehe [[Analysis 1 - Eindimensionale Analysis/07 - Integralrechnung/Hauptsatz der Differential- und Integralrechnung|Hauptsatz]].

### Substitution und partielle Integration

Aus Ketten- und Produktregel folgen

$$
\int f(g(x))g'(x)\,dx=\int f(u)\,du,\qquad
\int u\,v'\,dx=uv-\int u'v\,dx.
$$

Siehe [[Analysis 1 - Eindimensionale Analysis/07 - Integralrechnung/Integrationsmethoden|Integrationsmethoden]].

### Uneigentliche Integrale und $p$-Test

Ein uneigentliches Integral ist per Grenzwert definiert und konvergiert genau dann, wenn dieser Grenzwert endlich existiert. Für $p\in\mathbb R$ gilt

$$
\int_1^\infty x^{-p}\,dx
\quad\text{konvergiert genau für }p>1.
$$

Bei einer Singularität im Inneren müssen die Teilintegrale auf beiden Seiten getrennt konvergieren. Siehe [[Analysis 1 - Eindimensionale Analysis/07 - Integralrechnung/Uneigentliches Integral|Uneigentliches Integral]].

## 07 · Taylor-, Funktionen- und Fourier-Reihen

### Taylorformel mit Restglied

Ist $f$ $(n+1)$-mal stetig differenzierbar zwischen $x_0$ und $x$, so gibt es ein $\xi$ zwischen diesen Punkten mit

$$
f(x)=\sum_{k=0}^{n}\frac{f^{(k)}(x_0)}{k!}(x-x_0)^k
+\frac{f^{(n+1)}(\xi)}{(n+1)!}(x-x_0)^{n+1}.
$$

Siehe [[Analysis 1 - Eindimensionale Analysis/08 - Funktionenfolgen/Taylorentwicklung|Taylorentwicklung]].

### Gleichmäßige Konvergenz

Der gleichmäßige Grenzwert stetiger Funktionen ist stetig. Auf einem kompakten Intervall darf man bei gleichmäßiger Konvergenz unter den üblichen Integrierbarkeitsvoraussetzungen Grenzwert und Integral vertauschen. Ableitungen dürfen nicht ohne zusätzliche Voraussetzungen vertauscht werden. Siehe [[Analysis 1 - Eindimensionale Analysis/08 - Funktionenfolgen/Gleichmäßige Konvergenz|Gleichmäßige Konvergenz]].

### Konvergenz von Fourierreihen

Für eine stückweise glatte periodische Funktion konvergiert ihre Fourierreihe an einer Stetigkeitsstelle gegen den Funktionswert. An einer Sprungstelle konvergiert sie gegen den Mittelwert der links- und rechtsseitigen Grenzwerte. Siehe [[Analysis 1 - Eindimensionale Analysis/08 - Funktionenfolgen/Fourierreihe|Fourierreihe]].

## 08 · Gewöhnliche Differentialgleichungen

### Banachscher Fixpunktsatz

Sei $(X,d)$ vollständig und $T:X\to X$ eine Kontraktion, also $d(Tx,Ty)\le qd(x,y)$ mit einem $q<1$. Dann besitzt $T$ genau einen Fixpunkt $x^*$, und für jeden Startwert konvergiert die Iteration $x_{n+1}=T(x_n)$ gegen $x^*$. Siehe [[Analysis 1 - Eindimensionale Analysis/09 - Gewöhnliche DGL/Banachscher Fixpunktsatz|Banachscher Fixpunktsatz]].

### Satz von Picard–Lindelöf

Für das Anfangswertproblem $y'=F(x,y)$, $y(x_0)=y_0$ gilt: Ist $F$ in einer Umgebung stetig und lokal Lipschitz-stetig bezüglich $y$, dann besitzt das Problem auf einem genügend kleinen Intervall um $x_0$ genau eine Lösung. Stetigkeit allein reicht für Eindeutigkeit nicht. Siehe [[Analysis 1 - Eindimensionale Analysis/09 - Gewöhnliche DGL/Satz von Picard-Lindelöf|Picard–Lindelöf]].
