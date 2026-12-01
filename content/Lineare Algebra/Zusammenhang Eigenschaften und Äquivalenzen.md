---
fach: Lineare Algebra
semester: 1
kapitel: "Zusammenhänge"
aliases: [Eigenschaften & Äquivalenzen, Zusammenhang aller Eigenschaften]
tags: [lineare-algebra, zusammenhang]
---
# Wie hängen die Eigenschaften der linearen Algebra zusammen? (properties and equivalences)

Vektorräume, Abbildungen, Determinanten, Eigenwerte und Skalarprodukte beschreiben verschiedene Seiten derselben linearen Struktur.

## Die zusammenhängenden Aussagen

| Bereich | Aussage oder Äquivalenz | Bild im Kopf |
|---|---|---|
| Körper und Gruppe | $(K,+)$ ist eine abelsche Gruppe; $K\setminus\{0\}$ ist es unter Multiplikation ([[Gruppe]]). Ein [[Vektorraum]] ergänzt die Addition um Skalarmultiplikation. | Rechnen hat neutrale Elemente und Gegenoperationen. |
| Unterraum | $U\subseteq V$ ist ein [[Unterraum]] genau dann, wenn $0\in U$ und $U$ unter Addition und Skalarmultiplikation abgeschlossen ist. $U+W$ und $U\cap W$ sind Unterräume; $U\cup W$ im Allgemeinen nicht. | Addieren oder Strecken führt nicht aus dem Teilraum heraus. |
| Basis | Eine [[Basis und Dimension|Basis]] ist maximal [[Lineare Unabhängigkeit|linear unabhängig]] und zugleich ein minimales [[Erzeugnis|Erzeugendensystem]]. Alle Basen eines endlichdimensionalen Raums haben gleich viele Elemente: die Dimension. In $K^n$ sind mehr als $n$ Vektoren abhängig. | Eine Basis ist ein vollständiges Koordinatensystem ohne überflüssige Richtung. |
| Lineare Abbildung | Eine [[Lineare Abbildung]] erfüllt $\varphi(v+w)=\varphi(v)+\varphi(w)$ und $\varphi(av)=a\varphi(v)$. So eine strukturverträgliche Abbildung heißt Homomorphismus; ist sie bijektiv, heißt sie Isomorphismus. | Addieren und Abbilden können in beliebiger Reihenfolge passieren. |
| Schnelltest auf Nichtlinearität | Bei $f(x)=x^2$ scheitert Additivität, denn $(x+y)^2=x^2+2xy+y^2$. Eine konstante Verschiebung $f(x)=Ax+b$ mit $b\ne0$ scheitert an $f(0)=0$. Ein Produkt $f(x,y)=xy$ ist als Abbildung von $\mathbb R^2$ nach $\mathbb R$ nicht linear. | Lineare Abbildungen erhalten Addition und müssen den Nullvektor auf den Nullvektor schicken. |
| Kern und Injektivität | $\varphi$ ist injektiv $\iff \operatorname{Kern}(\varphi)=\{0\}$ ([[Kern]]). | Keine zwei Eingaben fallen auf dieselbe Ausgabe. |
| Bild und Surjektivität | $\varphi$ ist surjektiv $\iff \operatorname{Bild}(\varphi)=W$ ([[Bild]]). | Jede Richtung im Ziel ist erreichbar. |
| Dimensionssatz | Für endlichdimensionales $V$ gilt $\dim V=\dim\operatorname{Kern}(\varphi)+\dim\operatorname{Bild}(\varphi)$ ([[Dimensionssatz]]). Für $A:K^n\to K^m$: $\dim\operatorname{Kern}(A)=n-\operatorname{rg}(A)$ und $\operatorname{rg}(A)=\dim\operatorname{Bild}(A)$. | Eingaberichtungen werden entweder ausgelöscht oder bleiben als erreichbare Richtungen übrig. |
| Gleiche endliche Dimension | Bei $\dim V=\dim W<\infty$ gilt: injektiv $\iff$ surjektiv $\iff$ Isomorphismus. | Bei gleich großen Räumen reicht es, eine Seite zu prüfen. |
| Rang eines Produkts | Für passende Matrizen gilt $\operatorname{rg}(AB)\leq\min\{\operatorname{rg}(A),\operatorname{rg}(B)\}$ ([[Rang]]). | Hintereinander ausgeführte Abbildungen können keine neue Richtung zurückholen. |
| Matrixregeln | Das [[Matrixprodukt]] erfüllt $(AB)^T=B^TA^T$ und, falls beide Faktoren invertierbar sind, $(AB)^{-1}=B^{-1}A^{-1}$. | Beim Transponieren und Rückgängigmachen dreht sich die Reihenfolge um. |
| Determinante | Für $A\in K^{n\times n}$ erfüllt die [[Determinante]] $\det(AB)=\det A\det B$, $\det(cA)=c^n\det A$, $\det(A^T)=\det A$ und für invertierbares $A$: $\det(A^{-1})=1/\det A$. Für quadratische Blöcke $A,C$ gilt bei Block-Dreiecksgestalt $\det\begin{pmatrix}A&B\\0&C\end{pmatrix}=\det A\det C$. | Determinanten messen gerichtete Volumenfaktoren; verkettete Faktoren multiplizieren sich. |
| Permutation und Signum | Die Leibniz-Formel summiert über alle [[Permutation|Permutationen]]; das [[Signum|Signum]] liefert das Vorzeichen. Zwei vertauschte Spalten kehren das Vorzeichen der Determinante um. | Jede Auswahl nimmt genau einen Eintrag aus jeder Zeile und Spalte. |
| Invertierbarkeit | Für $A\in K^{n\times n}$ sind äquivalent: $A$ invertierbar; $\det A\neq0$; $\operatorname{rg}(A)=n$; $\operatorname{Kern}(A)=\{0\}$; die Spalten sind unabhängig; $0$ ist kein Eigenwert; $Ax=b$ hat für jedes $b$ genau eine Lösung ([[Zusammenhang Invertierbarkeit]]). | Keine Richtung wird plattgedrückt, also kann die Wirkung rückgängig gemacht werden. |
| Eigenwert und Kern | $\lambda$ ist ein [[Eigenwert|Eigenwert]] von $A$ genau dann, wenn $\det(\lambda I-A)=0$, also $\operatorname{Kern}(A-\lambda I)\neq\{0\}$ ([[Charakteristisches Polynom]]). | $A-\lambda I$ verliert genau bei einem Eigenwert eine Richtung. |
| Vielfachheiten | Für jeden [[Eigenwert|Eigenwert]] gilt $1\leq m_g(\lambda)=\dim\operatorname{Kern}(A-\lambda I)\leq m_a(\lambda)$. Die geometrische Vielfachheit zählt unabhängige Eigenrichtungen. | Die algebraische Vielfachheit zählt, wie oft der Eigenwert im charakteristischen Polynom vorkommt; die geometrische, wie viele Eigenrichtungen es gibt. |
| Diagonalisierbarkeit | [[Diagonalisierbarkeit|A ist diagonalisierbar]] genau dann, wenn das charakteristische Polynom über $K$ zerfällt und für jeden Eigenwert $m_g=m_a$ gilt. $n$ verschiedene Eigenwerte genügen. | Eine Eigenvektorbasis macht jede Richtung unabhängig voneinander. |
| Trigonalisierung und Jordanform | $A$ ist [[Trigonalisierung|trigonalisierbar]] und besitzt eine [[Jordansche Normalform|Jordanform]] genau dann, wenn ihr charakteristisches Polynom in Linearfaktoren zerfällt; über $\mathbb C$ ist das immer der Fall. Setze $d_0=0$ und $d_k=\dim\operatorname{Kern}((A-\lambda I)^k)$. Dann zählt $d_k-d_{k-1}$ die Jordanblöcke der Länge mindestens $k$; die Anzahl der Blöcke der Länge genau $k$ ist $2d_k-d_{k-1}-d_{k+1}$. | Dreiecksform ist immer möglich, wenn alle Eigenwerte im Körper liegen; Einsen in Jordanblöcken zeigen fehlende Eigenvektoren. |
| Symmetrische Matrix | Der [[Spektralsatz]] und die [[Hauptachsentransformation]] sagen: Für reelles $A=A^T$ sind alle Eigenwerte reell und es gibt eine orthogonale Eigenvektorbasis: $Q^TAQ=D$. Über $\mathbb C$ übernimmt eine normale Matrix mit unitärem Basiswechsel diese Rolle. | Senkrechte Hauptachsen machen die Wirkung zu unabhängigen Streckungen. |
| Spur | Die [[Charakteristisches Polynom|Spur]] einer quadratischen Matrix ist $\operatorname{tr}(A)=\sum_i a_{ii}$; für quadratische Matrizen gleicher Größe gilt $\operatorname{tr}(AB)=\operatorname{tr}(BA)$ und $\operatorname{tr}(ABC)=\operatorname{tr}(BCA)=\operatorname{tr}(CAB)$. Über $\mathbb C$ ist die Spur die Summe, die Determinante das Produkt der Eigenwerte mit algebraischer Vielfachheit. | Spur und Determinante fassen Summe und Produkt der Eigenwerte zusammen. |
| Skalarprodukt | Das [[Skalarprodukt]] ist über $\mathbb R$ bilinear, symmetrisch und positiv definit. Über $\mathbb C$ ist es hermitesch und sesquilinear: linear im zweiten Argument, konjugiert-linear im ersten, zum Beispiel $\langle v,w\rangle=\bar v^Tw$. Cauchy-Schwarz lautet $|\langle v,w\rangle|\leq\|v\|\|w\|$, mit Gleichheit genau bei linear abhängigen Vektoren; daraus folgt $\|v+w\|\leq\|v\|+\|w\|$. | Aus dem Skalarprodukt entstehen Länge, Winkel und Senkrechtstehen. |
| Orthogonalität | [[Orthogonale Matrix|Orthogonalität]] bedeutet: Für einen Unterraum eines endlichdimensionalen Skalarproduktraums gilt $\dim U+\dim U^\perp=\dim V$ und $(U^\perp)^\perp=U$. Eine orthogonale Matrix erfüllt $Q^TQ=I$, also $Q^{-1}=Q^T$. | Senkrechte Richtungen ergänzen einander zum ganzen Raum; Drehungen und Spiegelungen erhalten Längen. |
| Definitheit | Für symmetrisches $A$ gilt [[Definitheit|positive Definitheit]] $\iff x^TAx>0$ für alle $x\neq0\iff$ alle Eigenwerte sind positiv. Für allgemeines reelles $A$ hat $x^TAx$ dieselben Werte wie seine symmetrische Komponente $(A+A^T)/2$. Bei $A=\begin{pmatrix}a&b\\b&c\end{pmatrix}$ genügt $a>0$ und $\det A>0$. | In Hauptachsenkoordinaten entscheidet das Vorzeichen jeder Streckung, ob die quadratische Form eine Schüssel, Rinne oder ein Sattel ist. |

## Warum hängt das zusammen?

**Der Kern verbindet Abbildung, Rang und Determinante.**
Ein nichttrivialer Kern bedeutet, dass Spalten abhängig sind. Dann ist der Rang nicht voll, die Determinante null und $0$ ein Eigenwert. Umgekehrt bedeutet trivialer Kern bei einer quadratischen Matrix, dass jede Ausgabe genau einmal erreichbar ist.

**Eigenwerte ordnen die Abbildung nach ihren Richtungen.**
Das charakteristische Polynom findet diese Richtungen. Reichen die Eigenvektoren für eine Basis, wird $A$ diagonal. Fehlen Eigenvektoren, bleibt eine Dreiecks- oder Jordanform. Symmetrie sichert eine orthogonale Eigenbasis.

**Ähnlichkeit ändert Koordinaten, nicht die Abbildung.**
Beim Basiswechsel gilt $A_{\mathrm{neu}}=S^{-1}AS$. Darum bleiben charakteristisches Polynom, Eigenwerte, Spur und Determinante gleich. Die Spurregel erklärt sich aus $\operatorname{tr}(AB)=\operatorname{tr}(BA)$.

**Skalarprodukt ergänzt die Algebra um Geometrie.**
Es macht Begriffe wie orthogonal, Norm und Hauptachse messbar. Die Hauptachsentransformation verbindet diese Geometrie mit Eigenwerten und quadratischen Formen.

## Beispiel: Was bei einer singulären Matrix gleichzeitig passiert

Sei
$$
A=\begin{pmatrix}1&1\\1&1\end{pmatrix}.
$$
Die beiden Spalten sind gleich. Deshalb sind sie abhängig, $\operatorname{rg}(A)=1$ und $\det A=0$. Außerdem gilt
$$
\operatorname{Kern}(A)=\left\langle\begin{pmatrix}1\\-1\end{pmatrix}\right\rangle,
\qquad
\operatorname{Bild}(A)=\left\langle\begin{pmatrix}1\\1\end{pmatrix}\right\rangle.
$$
Der Dimensionssatz stimmt: $1+1=2$. Das charakteristische Polynom ist $\chi_A(\lambda)=\lambda(\lambda-2)$; $0$ und $2$ sind Eigenwerte. $A$ ist trotz fehlender Inverse diagonalisierbar, denn sie ist symmetrisch und hat zwei unabhängige Eigenvektoren.

Auch die quadratische Form zeigt den Zusammenhang:
$$
x^TAx=(x_1+x_2)^2\geq0.
$$
Sie ist positiv semidefinit, aber nicht positiv definit, weil sie für $x=(1,-1)^T\neq0$ null wird.

## Typische Anwendung

Für eine quadratische Matrix zuerst $\operatorname{rg}(A)$ oder $\det A$ prüfen, wenn es um Invertierbarkeit oder die Eindeutigkeit von $Ax=b$ geht. Für Eigenrichtungen $\det(\lambda I-A)$ berechnen und danach die Eigenräume bestimmen. Ist $A$ symmetrisch, kann die Hauptachsentransformation direkt eine orthogonale Eigenbasis liefern; daran lassen sich Definitheit und physikalische Normalmoden ablesen. Für $\dot y=Ay$ liefert die [[Matrixexponential|Matrixexponentialfunktion]] die Zeitentwicklung.
