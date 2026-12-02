---
fach: Analysis
semester: 2
kapitel: "Satzsammlung"
aliases: [Alle Sätze Analysis 2, Theoreme Analysis 2]
tags: [analysis, satzsammlung]
---
# Satzsammlung Analysis 2

Diese Seite bündelt die Sätze, Kriterien und zentralen Folgerungen der mehrdimensionalen Analysis nach Themen. Voraussetzungen und Grenzen der Aussagen sind jeweils genannt. Für Erklärungen und Beispiele siehe die verlinkten Notizen, außerdem [[Analysis 2 - Mehrdimensionale Analysis/Analysis 2 - Überblick|Analysis 2 - Überblick]] und [[Analysis 2 - Mehrdimensionale Analysis/Zusammenhang Analysis 2|Zusammenhang Analysis 2]].

## 01 · Metrische Räume und Kompaktheit

### Folgenkriterium für Abgeschlossenheit

Eine Teilmenge $F$ eines metrischen Raums ist genau dann abgeschlossen, wenn sie den Grenzwert jeder konvergenten Folge aus $F$ enthält. Eine Menge ist offen, wenn jeder ihrer Punkte eine offene Kugel besitzt, die ganz in der Menge liegt. Beliebige Vereinigungen offener Mengen und endliche Schnitte offener Mengen sind offen; beliebige Schnitte abgeschlossener Mengen und endliche Vereinigungen abgeschlossener Mengen sind abgeschlossen. Siehe [[Analysis 2 - Mehrdimensionale Analysis/01 - Metrische Räume/Offene und abgeschlossene Mengen|Offene und abgeschlossene Mengen]].

### Kompaktheit in metrischen Räumen

Für eine Teilmenge eines metrischen Raums sind äquivalent:

- Jede offene Überdeckung besitzt eine endliche Teilüberdeckung.
- Jede Folge in der Menge besitzt eine konvergente Teilfolge, deren Grenzwert ebenfalls in der Menge liegt.

### Satz von Heine–Borel

Für $K\subseteq\mathbb R^n$ gilt

$$
K\text{ kompakt}\quad\Longleftrightarrow\quad K\text{ abgeschlossen und beschränkt}.
$$

Diese Charakterisierung gilt in dieser Form für $\mathbb R^n$, nicht für beliebige metrische Räume. Siehe [[Analysis 2 - Mehrdimensionale Analysis/01 - Metrische Räume/Kompaktheit|Kompaktheit]].

### Folgerungen aus Kompaktheit und Stetigkeit

Das stetige Bild einer kompakten Menge ist kompakt. Eine stetige reellwertige Funktion auf einer **nichtleeren** kompakten Menge ist beschränkt und nimmt Minimum und Maximum an. Auf einem kompakten metrischen Raum ist jede stetige Funktion gleichmäßig stetig. Siehe [[Analysis 2 - Mehrdimensionale Analysis/01 - Metrische Räume/Kompaktheit|Kompaktheit]] und [[Analysis 1 - Eindimensionale Analysis/05 - Stetigkeit/Gleichmäßige Stetigkeit|Satz von Heine–Cantor]].

### Zusammenhang

Das stetige Bild einer zusammenhängenden Menge ist zusammenhängend. In $\mathbb R$ sind genau die Intervalle zusammenhängend; wegzusammenhängend impliziert zusammenhängend. Daraus folgt der Zwischenwertsatz für stetige Funktionen auf Intervallen. Siehe [[Analysis 2 - Mehrdimensionale Analysis/01 - Metrische Räume/Zusammenhängende Menge|Zusammenhängende Menge]].

### Folgenkriterium für Stetigkeit

Eine Abbildung zwischen metrischen Räumen ist in $x_0$ stetig genau dann, wenn für jede Folge $x_n\to x_0$ auch $f(x_n)\to f(x_0)$ gilt. Stetige Abbildungen erhalten Kompaktheit und Zusammenhang; Verkettungen stetiger Abbildungen sind stetig. Siehe [[Analysis 2 - Mehrdimensionale Analysis/01 - Metrische Räume/Stetigkeit in metrischen Räumen|Stetigkeit in metrischen Räumen]].

## 02 · Normierte Räume

### Äquivalenz von Normen

Zwei Normen auf demselben Vektorraum sind äquivalent, wenn es Konstanten $c,C>0$ gibt mit

$$
c\|x\|_a\le\|x\|_b\le C\|x\|_a\qquad\text{für alle }x.
$$

Äquivalente Normen erzeugen dieselben konvergenten Folgen, offenen und abgeschlossenen Mengen sowie stetigen Abbildungen. Auf jedem endlichdimensionalen Vektorraum sind alle Normen äquivalent. Siehe [[Analysis 2 - Mehrdimensionale Analysis/02 - Normierte Räume/Äquivalenz von Normen|Äquivalenz von Normen]].

### Operatornorm

Für eine lineare Abbildung $A$ zwischen normierten Räumen gilt

$$
\|A\|=\sup_{x\ne0}\frac{\|Ax\|}{\|x\|}.
$$

$A$ ist genau dann beschränkt, wenn $\|A\|<\infty$; beschränkte lineare Abbildungen sind stetig. Für Verkettungen gilt $\|AB\|\le\|A\|\,\|B\|$. In endlichdimensionalen Räumen ist jede lineare Abbildung stetig. Siehe [[Analysis 2 - Mehrdimensionale Analysis/02 - Normierte Räume/Operatornorm|Operatornorm]].

## 03 · Differentialrechnung im $\mathbb R^n$

### Totale Differenzierbarkeit

Ist $f$ in $x_0$ total differenzierbar, dann gibt es eine lineare Abbildung $Df(x_0)$ mit

$$
f(x_0+h)=f(x_0)+Df(x_0)h+o(\|h\|).
$$

Totale Differenzierbarkeit impliziert Stetigkeit. Stetige partielle Ableitungen in einer Umgebung sind eine hinreichende Bedingung für totale Differenzierbarkeit. Die bloße Existenz partieller oder aller Richtungsableitungen reicht im Allgemeinen nicht. Siehe [[Analysis 2 - Mehrdimensionale Analysis/03 - Differentialrechnung/Totale Ableitung|Totale Ableitung]].

### Kettenregel und Jacobi-Matrix

Für differenzierbare Abbildungen $f:\mathbb R^n\to\mathbb R^m$ und $g:\mathbb R^m\to\mathbb R^p$ gilt

$$
D(g\circ f)(x)=Dg(f(x))\,Df(x).
$$

In Koordinaten ist dies $J_{g\circ f}(x)=J_g(f(x))J_f(x)$. Siehe [[Analysis 2 - Mehrdimensionale Analysis/03 - Differentialrechnung/Jacobi-Matrix und Kettenregel|Jacobi-Matrix und Kettenregel]].

### Richtungsableitung und Gradient

Ist $f$ total differenzierbar, so gilt für jede Richtung $v$

$$
D_vf(x)=Df(x)v.
$$

Für skalare Funktionen im euklidischen Raum ist $D_vf(x)=\nabla f(x)\cdot v$. Unter allen Einheitsrichtungen ist die Steigung höchstens $\|\nabla f(x)\|$ und wird in Gradientenrichtung erreicht, sofern der Gradient nicht null ist. An einer regulären Niveaumenge steht der Gradient senkrecht zur Fläche. Siehe [[Analysis 2 - Mehrdimensionale Analysis/03 - Differentialrechnung/Gradient|Gradient]] und [[Analysis 2 - Mehrdimensionale Analysis/03 - Differentialrechnung/Richtungsableitung|Richtungsableitung]].

### Satz von Schwarz

Sind die zweiten partiellen Ableitungen einer Funktion in einer Umgebung stetig, dann dürfen gemischte zweite Ableitungen vertauscht werden:

$$
\frac{\partial^2 f}{\partial x_i\,\partial x_j}
=\frac{\partial^2 f}{\partial x_j\,\partial x_i}.
$$

Die bloße Existenz beider Ableitungen an einem einzelnen Punkt genügt nicht allgemein. Siehe [[Analysis 2 - Mehrdimensionale Analysis/03 - Differentialrechnung/Satz von Schwarz|Satz von Schwarz]].

### Taylorformel im $\mathbb R^n$

Für zweimal stetig differenzierbares $f$ gilt lokal

$$
f(x_0+h)=f(x_0)+\nabla f(x_0)\cdot h
+\frac12h^TH_f(x_0)h+o(\|h\|^2),
$$

wobei $H_f$ die Hesse-Matrix ist. Siehe [[Analysis 2 - Mehrdimensionale Analysis/03 - Differentialrechnung/Taylorformel im Rn|Taylorformel im $\mathbb R^n$]].

### Notwendige Bedingung und Hesse-Test für Extrema

Hat eine differenzierbare Funktion im Inneren bei $x_0$ ein lokales Extremum, dann gilt $\nabla f(x_0)=0$. Ist $f$ zweimal stetig differenzierbar und der Gradient dort null, dann gilt:

- Positive definite Hesse-Matrix: striktes lokales Minimum.
- Negative definite Hesse-Matrix: striktes lokales Maximum.
- Indefinite Hesse-Matrix: Sattelpunkt, also kein lokales Extremum.
- Semidefinite Hesse-Matrix: Der Test entscheidet nicht.

Auf einer kompakten Menge nimmt eine stetige Funktion globale Maxima und Minima an. Siehe [[Analysis 2 - Mehrdimensionale Analysis/03 - Differentialrechnung/Lokale Extrema im Rn|Lokale Extrema im $\mathbb R^n$]].

## 04 · Kurvenintegrale und Vektoranalysis

### Bogenlänge

Für eine $C^1$-Kurve $\gamma:[a,b]\to\mathbb R^n$ ist ihre Länge

$$
L(\gamma)=\int_a^b\|\gamma'(t)\|\,dt.
$$

Eine Umparametrisierung, die denselben Weg einmal in derselben Richtung durchläuft, ändert die Länge nicht. Siehe [[Analysis 2 - Mehrdimensionale Analysis/04 - Kurvenintegrale und Vektoranalysis/Kurve und Bogenlänge|Kurve und Bogenlänge]].

### Hauptsatz für Kurvenintegrale konservativer Felder

Ist $F=\nabla\phi$ und $\gamma$ ein stückweise glatter Weg von $A$ nach $B$, dann

$$
\int_\gamma F\cdot dr=\phi(B)-\phi(A).
$$

Das Integral hängt nur von den Endpunkten ab; insbesondere ist jedes geschlossene Kurvenintegral null. Siehe [[Analysis 2 - Mehrdimensionale Analysis/04 - Kurvenintegrale und Vektoranalysis/Konservatives Vektorfeld|Konservatives Vektorfeld]].

### Poincaré-Lemma

Auf einem sternförmigen Gebiet gilt für hinreichend glatte Vektorfelder: Verschwindet die Rotation, also $\operatorname{rot}F=0$, dann besitzt $F$ ein Potential und ist konservativ. In zwei Dimensionen für $F=(P,Q)$ lautet die Bedingung

$$
\frac{\partial P}{\partial y}=\frac{\partial Q}{\partial x}.
$$

Auf Gebieten mit Löchern reicht Rotationsfreiheit allein für ein globales Potential nicht. Siehe [[Analysis 2 - Mehrdimensionale Analysis/04 - Kurvenintegrale und Vektoranalysis/Poincaré-Lemma|Poincaré-Lemma]].

### Potential und Rotation

Für ein hinreichend glattes Gradientenfeld gilt $\operatorname{rot}(\nabla\phi)=0$. Die Umkehrung benötigt eine passende Gebietstopologie, etwa die Voraussetzungen des Poincaré-Lemmas. Siehe [[Analysis 2 - Mehrdimensionale Analysis/04 - Kurvenintegrale und Vektoranalysis/Divergenz und Rotation|Divergenz und Rotation]].

## 05 · Umkehrsatz, implizite Funktionen und Nebenbedingungen

### Satz über die Umkehrfunktion

Sei $f:U\to\mathbb R^n$ stetig differenzierbar, $U$ offen, und sei $\det J_f(x_0)\ne0$. Dann gibt es Umgebungen von $x_0$ und $f(x_0)$, auf denen $f$ bijektiv ist und eine stetig differenzierbare lokale Umkehrfunktion besitzt. Es gilt

$$
J_{f^{-1}}(f(x_0))=J_f(x_0)^{-1}.
$$

Die Aussage ist lokal, nicht automatisch global. Siehe [[Analysis 2 - Mehrdimensionale Analysis/05 - Umkehrsatz und Untermannigfaltigkeiten/Satz über die Umkehrfunktion|Satz über die Umkehrfunktion]].

### Satz über implizite Funktionen

Sei $F:\mathbb R^n\times\mathbb R^k\to\mathbb R^k$ stetig differenzierbar, $F(x_0,y_0)=0$, und $D_yF(x_0,y_0)$ invertierbar. Dann lässt sich die Gleichung lokal eindeutig als $y=g(x)$ auflösen, wobei $g$ stetig differenzierbar ist und

$$
Dg(x)=-\bigl(D_yF(x,g(x))\bigr)^{-1}D_xF(x,g(x)).
$$

Siehe [[Analysis 2 - Mehrdimensionale Analysis/05 - Umkehrsatz und Untermannigfaltigkeiten/Satz über implizite Funktionen|Satz über implizite Funktionen]].

### Satz über reguläre Niveauflächen

Hat $F:\mathbb R^n\to\mathbb R^m$ an jedem Punkt der Niveaumenge $F^{-1}(0)$ den Rang $m$, dann ist diese Menge lokal eine Untermannigfaltigkeit der Dimension $n-m$. Siehe [[Analysis 2 - Mehrdimensionale Analysis/05 - Umkehrsatz und Untermannigfaltigkeiten/Untermannigfaltigkeit|Untermannigfaltigkeit]].

### Tangential- und Normalraum

Für einen regulären Punkt $p$ der Niveaufläche $M=\{x:F(x)=0\}$ gilt

$$
T_pM=\ker DF(p),\qquad N_pM=(T_pM)^\perp.
$$

Bei einer skalaren Nebenbedingung $g(x)=0$ ist $\nabla g(p)$ ein Normalenvektor. Siehe [[Analysis 2 - Mehrdimensionale Analysis/05 - Umkehrsatz und Untermannigfaltigkeiten/Tangentialraum und Normalraum|Tangentialraum und Normalraum]].

### Lagrange-Multiplikatoren

Hat $f$ unter der regulären Nebenbedingung $g(x)=0$ ein Extremum, dann gilt an diesem Punkt

$$
\nabla f(x)=\lambda\nabla g(x)
$$

für einen Multiplikator $\lambda$. Bei mehreren regulären Nebenbedingungen $g_i(x)=0$ gilt $\nabla f(x)=\sum_i\lambda_i\nabla g_i(x)$. Das liefert notwendige Kandidatenbedingungen, keinen automatischen Beweis eines globalen Extremums. Siehe [[Analysis 2 - Mehrdimensionale Analysis/05 - Umkehrsatz und Untermannigfaltigkeiten/Extrema unter Nebenbedingungen|Extrema unter Nebenbedingungen]].

## 06 · Differentialgleichungen und Variationsrechnung

### Exaktheitskriterium für Differentialformen

Auf einem einfach zusammenhängenden Gebiet ist eine hinreichend glatte Form $M(x,y)\,dx+N(x,y)\,dy$ exakt, wenn

$$
\frac{\partial M}{\partial y}=\frac{\partial N}{\partial x}.
$$

Ist $\Phi_x=M$ und $\Phi_y=N$, dann sind die Lösungskurven durch $\Phi(x,y)=C$ gegeben. Ohne passende Gebietsvoraussetzung ist die Gleichheit der gemischten Ableitungen allein nicht immer global hinreichend. Siehe [[Analysis 2 - Mehrdimensionale Analysis/06 - DGL und Variationsrechnung/Exakte DGL|Exakte DGL]].

### Euler–Lagrange-Gleichung

Für ein Funktional

$$
J[y]=\int_a^b L(x,y,y')\,dx
$$

mit festen Endpunkten erfüllt jede hinreichend glatte stationäre Kurve die Euler–Lagrange-Gleichung

$$
\frac{\partial L}{\partial y}
-\frac{d}{dx}\left(\frac{\partial L}{\partial y'}\right)=0.
$$

Siehe [[Analysis 2 - Mehrdimensionale Analysis/06 - DGL und Variationsrechnung/Euler-Lagrange-Gleichung|Euler–Lagrange-Gleichung]].

### Isoperimetrische Nebenbedingung

Für stationäre Lösungen von $J[y]=\int_a^b L\,dx$ unter der Nebenbedingung $K[y]=\int_a^b G\,dx=c$ gibt es unter Regularitätsvoraussetzungen einen konstanten Multiplikator $\lambda$. Die Kurve erfüllt dann die Euler–Lagrange-Gleichung zum erweiterten Integranden $L+\lambda G$. Siehe [[Analysis 2 - Mehrdimensionale Analysis/06 - DGL und Variationsrechnung/Variationsrechnung mit Nebenbedingungen|Variationsrechnung mit Nebenbedingungen]].
