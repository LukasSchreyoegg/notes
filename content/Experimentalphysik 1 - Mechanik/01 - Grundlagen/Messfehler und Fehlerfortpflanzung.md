---
fach: Experimentalphysik
semester: 1
kapitel: "01 - Grundlagen"
aliases: [Messunsicherheit, Fehlerrechnung, uncertainty propagation]
tags: [experimentalphysik, mechanik]
---
# Messfehler und Fehlerfortpflanzung (measurement uncertainty)

Ein Messwert ist nie exakt. Eine Unsicherheit beschreibt, in welchem Bereich der wahre Wert mit dem angegebenen Messverfahren plausibel liegt.

## Arten von Unsicherheit
- **Zufällig:** Messungen streuen; wiederholtes Messen und Mittelwertbildung helfen.
- **Systematisch:** Gerät oder Verfahren verschiebt alle Werte ähnlich, etwa ein Nullpunktfehler. Wiederholen allein beseitigt das nicht.

Schreibe einen Messwert etwa als $x=\bar x\pm\Delta x$ mit Einheit und sinnvoller Rundung.

## Fehlerfortpflanzung
Für $y=f(x_1,\ldots,x_n)$ und kleine, unabhängige Unsicherheiten $\sigma_i$ gilt näherungsweise

$$
\sigma_y^2\approx\sum_i\left(\frac{\partial f}{\partial x_i}\right)^2\sigma_i^2.
$$

Bei einer einzelnen Größe: $\sigma_y\approx|f'(x)|\sigma_x$. Für Produkt/Quotient unabhängiger Messgrößen addieren sich relative Unsicherheiten quadratisch.

## Beispiel
Widerstand $R=U/I$ mit $U=(5{,}0\pm0{,}1)\,\mathrm V$, $I=(2{,}0\pm0{,}1)\,\mathrm A$:

$$
R=2{,}50\,\Omega,\qquad
\frac{\sigma_R}{R}\approx\sqrt{(0{,}1/5{,}0)^2+(0{,}1/2{,}0)^2}=0{,}054.
$$

Also $R\approx(2{,}50\pm0{,}13)\,\Omega$.

## Typische Fehler
- Zufällige und systematische Fehler gleich behandeln.
- Einheiten oder Korrelationen ignorieren. Die quadratische Formel setzt unabhängige Unsicherheiten voraus.
- Mehr Nachkommastellen angeben, als die Unsicherheit rechtfertigt.
