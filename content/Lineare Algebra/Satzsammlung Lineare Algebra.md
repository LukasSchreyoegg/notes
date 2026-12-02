---
fach: Lineare Algebra
semester: 1
kapitel: "Satzsammlung"
aliases: [Alle Sätze Lineare Algebra, Theoreme der Linearen Algebra]
tags: [lineare-algebra, satzsammlung]
---
# Satzsammlung Lineare Algebra

Hier stehen die Sätze, Kriterien und zentralen Äquivalenzen der linearen Algebra nach Themen. Die verlinkten Notizen enthalten Herleitungen, Beispiele und Rechenwege. Für den Zusammenhang siehe [[Lineare Algebra/Lineare Algebra - Überblick|Lineare Algebra - Überblick]], [[Lineare Algebra/Zusammenhang Lineare Algebra|Zusammenhang Lineare Algebra]] und [[Lineare Algebra/Zusammenhang Eigenschaften und Äquivalenzen|Zusammenhang Eigenschaften und Äquivalenzen]].

## 01 · Matrizen, Rang und lineare Gleichungssysteme

### Zeilenumformungen und Lösbarkeit

Elementare Zeilenumformungen der erweiterten Matrix $(A|b)$ ändern die Lösungsmenge von $Ax=b$ nicht. Das System ist genau dann lösbar, wenn

$$
\operatorname{rg}(A)=\operatorname{rg}(A|b).
$$

Für ein homogenes System $Ax=0$ gibt es immer mindestens die triviale Lösung $x=0$. Siehe [[Lineare Algebra/01 - Matrizen und LGS/Gauß-Verfahren|Gauß-Verfahren]] und [[Lineare Algebra/01 - Matrizen und LGS/Lineares Gleichungssystem|Lineares Gleichungssystem]].

### Rang

Der Rang einer Matrix ist zugleich die Dimension ihres Spaltenraums und die Dimension ihres Bildes. Zeilenrang und Spaltenrang sind gleich. Für $A\in K^{m\times n}$ gilt $\operatorname{rg}(A)\le\min(m,n)$. Siehe [[Lineare Algebra/01 - Matrizen und LGS/Rang|Rang]].

Für passende Matrizen gilt außerdem

$$
\operatorname{rg}(AB)\le\min\{\operatorname{rg}(A),\operatorname{rg}(B)\}.
$$

Die Verkettung kann keine zusätzlichen unabhängigen Richtungen erzeugen.

### Matrixprodukt und Verkettung

Das Matrixprodukt ist assoziativ, im Allgemeinen aber nicht kommutativ:

$$
(AB)C=A(BC),\qquad AB\ne BA\ \text{im Allgemeinen}.
$$

Die rechte Matrix wirkt zuerst: $(AB)x=A(Bx)$. Für Transponierte und Inverse gilt

$$
(AB)^T=B^TA^T,\qquad (AB)^{-1}=B^{-1}A^{-1}
$$

sofern beide Faktoren invertierbar sind. Siehe [[Lineare Algebra/01 - Matrizen und LGS/Matrixprodukt|Matrixprodukt]].

## 02 · Vektorräume, Unterräume, Basis und Dimension

### Unterraumkriterium

Eine nichtleere Teilmenge $U$ eines Vektorraums $V$ ist genau dann ein Unterraum, wenn sie unter Addition und Skalarmultiplikation abgeschlossen ist. Äquivalent kann man prüfen: $0\in U$, $u+v\in U$ und $au\in U$ für alle $u,v\in U$ und $a\in K$. Schnitte von Unterräumen sind Unterräume; Vereinigungen im Allgemeinen nicht. Siehe [[Lineare Algebra/02 - Vektorräume/Unterraum|Unterraum]].

### Erzeugnis

Das Erzeugnis $\langle S\rangle$ einer Menge $S\subseteq V$ ist der kleinste Unterraum, der $S$ enthält; es besteht aus allen endlichen Linearkombinationen von Elementen aus $S$. Siehe [[Lineare Algebra/02 - Vektorräume/Erzeugnis|Erzeugnis]].

### Lineare Unabhängigkeit und eindeutige Darstellung

Vektoren $v_1,\dots,v_k$ sind linear unabhängig genau dann, wenn

$$
a_1v_1+\cdots+a_kv_k=0
\quad\Longrightarrow\quad
a_1=\cdots=a_k=0.
$$

Sie sind genau dann unabhängig, wenn jeder Vektor ihres Erzeugnisses eine eindeutige Linearkombination dieser Vektoren besitzt. In $K^m$ können höchstens $m$ Vektoren unabhängig sein. Siehe [[Lineare Algebra/02 - Vektorräume/Lineare Unabhängigkeit|Lineare Unabhängigkeit]].

### Basissatz

Eine Basis ist zugleich ein maximales linear unabhängiges System und ein minimales Erzeugendensystem. Alle Basen eines endlichdimensionalen Vektorraums haben gleich viele Elemente; diese Anzahl ist die Dimension.

In $K^n$ gilt für eine Liste aus genau $n$ Vektoren: Sie ist Basis genau dann, wenn sie linear unabhängig ist, und genau dann, wenn sie den Raum erzeugt. Mehr als $n$ Vektoren sind linear abhängig. Siehe [[Lineare Algebra/02 - Vektorräume/Basis und Dimension|Basis und Dimension]].

## 03 · Lineare Abbildungen, Kern, Bild und Inverse

### Kern und Injektivität

Für eine lineare Abbildung $\varphi:V\to W$ sind Kern und Bild Unterräume. Außerdem gilt

$$
\varphi\text{ injektiv}\quad\Longleftrightarrow\quad\ker\varphi=\{0\}.
$$

Siehe [[Lineare Algebra/03 - Lineare Abbildungen/Kern|Kern]].

### Bild und Surjektivität

Eine lineare Abbildung ist genau dann surjektiv, wenn ihr Bild der ganze Zielraum ist:

$$
\varphi\text{ surjektiv}\quad\Longleftrightarrow\quad\operatorname{Bild}(\varphi)=W.
$$

Für eine Matrix ist $\operatorname{Bild}(A)$ der Spann ihrer Spalten und $\dim\operatorname{Bild}(A)=\operatorname{rg}(A)$. Siehe [[Lineare Algebra/03 - Lineare Abbildungen/Bild|Bild]].

### Dimensionssatz (Rang-Nullität)

Für eine lineare Abbildung $\varphi:V\to W$ mit endlichdimensionalem $V$ gilt

$$
\dim V=\dim\ker\varphi+\dim\operatorname{Bild}(\varphi).
$$

Für $A:K^n\to K^m$ folgt daraus $\dim\ker A=n-\operatorname{rg}(A)$. Siehe [[Lineare Algebra/03 - Lineare Abbildungen/Dimensionssatz|Dimensionssatz]].

### Gleiche endliche Dimension

Sind $V$ und $W$ endlichdimensional und $\dim V=\dim W$, dann gilt für eine lineare Abbildung $\varphi:V\to W$:

$$
\varphi\text{ injektiv}
\quad\Longleftrightarrow\quad
\varphi\text{ surjektiv}
\quad\Longleftrightarrow\quad
\varphi\text{ bijektiv}.
$$

### Invertierbarkeitskriterium

Für $A\in K^{n\times n}$ sind äquivalent:

- $A$ ist invertierbar.
- $\det A\ne0$.
- $\operatorname{rg}(A)=n$.
- $\ker A=\{0\}$.
- Die Spalten von $A$ sind linear unabhängig.
- $0$ ist kein Eigenwert von $A$.
- Für jedes $b\in K^n$ besitzt $Ax=b$ genau eine Lösung.
- Das Gauß-Verfahren bringt $A$ auf $I_n$.

Siehe [[Lineare Algebra/Zusammenhang Invertierbarkeit|Zusammenhang Invertierbarkeit]] und [[Lineare Algebra/03 - Lineare Abbildungen/Inverse Matrix|Inverse Matrix]].

### Darstellung und Basiswechsel

Die Spalten der Darstellungsmatrix einer linearen Abbildung sind die Koordinatenbilder der Basisvektoren. Bei einem Basiswechsel mit Matrix $S$ gilt

$$
A_{\mathrm{neu}}=S^{-1}AS.
$$

Ähnliche Matrizen beschreiben dieselbe Abbildung in verschiedenen Basen. Siehe [[Lineare Algebra/03 - Lineare Abbildungen/Darstellungsmatrix|Darstellungsmatrix]] und [[Lineare Algebra/03 - Lineare Abbildungen/Basiswechsel|Basiswechsel]].

## 04 · Determinante

### Multiplikativität und elementare Eigenschaften

Für quadratische Matrizen gleicher Größe gilt

$$
\det(AB)=\det A\,\det B,\qquad
\det(A^T)=\det A,\qquad
\det(cA)=c^n\det A.
$$

Für invertierbares $A$ gilt $\det(A^{-1})=1/\det A$. Zwei gleiche Zeilen oder Spalten erzwingen $\det A=0$; ein Vertauschen zweier Zeilen oder Spalten ändert das Vorzeichen. Bei Dreiecksmatrizen ist die Determinante das Produkt der Diagonaleinträge. Siehe [[Lineare Algebra/04 - Determinante/Determinante|Determinante]] und [[Lineare Algebra/04 - Determinante/Determinante berechnen|Determinante berechnen]].

Für eine block-obere Dreiecksmatrix gilt

$$
\det\begin{pmatrix}A&B\\0&C\end{pmatrix}=\det A\,\det C.
$$

Als geometrischer Volumenfaktor ist die Determinante linear in jeder Spalte, wechselt bei Vertauschung zweier Spalten ihr Vorzeichen und erfüllt $\det I_n=1$. Diese Eigenschaften legen die Determinante eindeutig fest.

## 05 · Eigenwerte und Normalformen

### Charakteristisches Polynom

Für $A\in K^{n\times n}$ ist $\chi_A(t)=\det(tI-A)$ ein normiertes Polynom vom Grad $n$. Seine Nullstellen im Körper $K$ sind genau die Eigenwerte von $A$. Ähnliche Matrizen besitzen dasselbe charakteristische Polynom. Siehe [[Lineare Algebra/05 - Eigenwerte/Charakteristisches Polynom|Charakteristisches Polynom]].

### Algebraische und geometrische Vielfachheit

Für jeden Eigenwert $\lambda$ gilt

$$
1\le m_g(\lambda)=\dim\ker(A-\lambda I)\le m_a(\lambda),
$$

wobei $m_g$ die geometrische und $m_a$ die algebraische Vielfachheit ist. Siehe [[Lineare Algebra/05 - Eigenwerte/Eigenwert|Eigenwert]].

Eigenvektoren zu paarweise verschiedenen Eigenwerten sind linear unabhängig. Daher genügen $n$ verschiedene Eigenwerte, um in $K^n$ eine Eigenvektorbasis zu erhalten.

### Diagonalisierbarkeit

Eine Matrix ist genau dann diagonalisierbar, wenn sie eine Basis aus Eigenvektoren besitzt, also zu einer Diagonalmatrix ähnlich ist. Äquivalent: Das charakteristische Polynom zerfällt über $K$ in Linearfaktoren und für jeden Eigenwert stimmen algebraische und geometrische Vielfachheit überein. $n$ verschiedene Eigenwerte sind hinreichend. Siehe [[Lineare Algebra/05 - Eigenwerte/Diagonalisierbarkeit|Diagonalisierbarkeit]].

### Trigonalisierung und Jordanform

Zerfällt das charakteristische Polynom über $K$ in Linearfaktoren, dann ist $A$ zu einer oberen Dreiecksmatrix ähnlich; über $\mathbb C$ ist das stets möglich. Unter derselben Zerfällungsbedingung existiert eine Jordansche Normalform. Ihre Jordanblöcke erfassen die fehlenden Eigenvektoren.

Für einen Eigenwert $\lambda$ setze $d_k=\dim\ker((A-\lambda I)^k)$ und $d_0=0$. Dann ist $d_k-d_{k-1}$ die Zahl der Jordanblöcke der Länge mindestens $k$; die Zahl der Blöcke der Länge genau $k$ ist $2d_k-d_{k-1}-d_{k+1}$. Siehe [[Lineare Algebra/05 - Eigenwerte/Trigonalisierung|Trigonalisierung]] und [[Lineare Algebra/05 - Eigenwerte/Jordansche Normalform|Jordansche Normalform]].

### Spur und Determinante aus Eigenwerten

Über $\mathbb C$ ist die Spur die Summe und die Determinante das Produkt der Eigenwerte, jeweils mit algebraischer Vielfachheit gezählt. Außerdem gilt $\operatorname{tr}(AB)=\operatorname{tr}(BA)$ und damit die zyklische Invarianz der Spur bei Produkten.

## 06 · Skalarprodukt, Orthogonalität und Spektralsatz

### Cauchy–Schwarz und Dreiecksungleichung

In einem Skalarproduktraum gilt

$$
|\langle v,w\rangle|\le\|v\|\,\|w\|,\qquad
\|v+w\|\le\|v\|+\|w\|.
$$

Gleichheit in Cauchy–Schwarz gilt genau dann, wenn $v,w$ linear abhängig sind. Siehe [[Lineare Algebra/06 - Skalarprodukt/Skalarprodukt|Skalarprodukt]].

### Orthogonale Komplemente und orthogonale Matrizen

Für jeden Unterraum $U$ eines endlichdimensionalen Skalarproduktraums gilt

$$
\dim U+\dim U^\perp=\dim V,\qquad (U^\perp)^\perp=U.
$$

Eine reelle Matrix $Q$ ist orthogonal genau dann, wenn $Q^TQ=I$; dann ist $Q^{-1}=Q^T$, und $Q$ erhält Skalarprodukte, Normen und Winkel. Siehe [[Lineare Algebra/06 - Skalarprodukt/Orthogonale Matrix|Orthogonale Matrix]].

### Gram–Schmidt

Aus jeder linear unabhängigen endlichen Vektorliste lässt sich eine Orthonormalbasis desselben Erzeugnisses konstruieren. Abhängige Vektoren können dabei übersprungen werden. Siehe [[Lineare Algebra/06 - Skalarprodukt/Gram-Schmidt-Verfahren|Gram–Schmidt-Verfahren]].

### Spektralsatz

Für jede reelle symmetrische Matrix $A=A^T$ gibt es eine orthogonale Matrix $Q$, sodass

$$
Q^TAQ=\operatorname{diag}(\lambda_1,\dots,\lambda_n).
$$

Alle Eigenwerte sind reell; Eigenvektoren zu verschiedenen Eigenwerten sind orthogonal. Über $\mathbb C$ lässt sich jede normale Matrix durch einen unitären Basiswechsel diagonalisieren. Siehe [[Lineare Algebra/06 - Skalarprodukt/Spektralsatz|Spektralsatz]] und [[Lineare Algebra/06 - Skalarprodukt/Hauptachsentransformation|Hauptachsentransformation]].

### Definitheit

Für eine reelle symmetrische Matrix ist $A$ positiv definit genau dann, wenn alle Eigenwerte positiv sind; positiv semidefinit genau dann, wenn alle Eigenwerte nichtnegativ sind. Entsprechend charakterisieren nichtpositive beziehungsweise negative Eigenwerte negative Definitheit und Semidefinitheit. Siehe [[Lineare Algebra/06 - Skalarprodukt/Definitheit|Definitheit]].

Für eine symmetrische Matrix $\begin{pmatrix}a&b\\b&c\end{pmatrix}$ ist positive Definitheit äquivalent zu $a>0$ und $ac-b^2>0$.

## 07 · Matrixexponential

Für eine konstante Matrix $A$ konvergiert

$$
e^{At}=\sum_{k=0}^{\infty}\frac{t^kA^k}{k!}.
$$

Es gilt $\frac{d}{dt}e^{At}=Ae^{At}$; daher ist die Lösung von $\dot y=Ay$ mit $y(0)=y_0$

$$
y(t)=e^{At}y_0.
$$

Ist $A=SDS^{-1}$ mit $D=\operatorname{diag}(\lambda_i)$, dann

$$
e^{At}=S\operatorname{diag}(e^{\lambda_i t})S^{-1}.
$$

Siehe [[Lineare Algebra/05 - Eigenwerte/Matrixexponential|Matrixexponential]].
