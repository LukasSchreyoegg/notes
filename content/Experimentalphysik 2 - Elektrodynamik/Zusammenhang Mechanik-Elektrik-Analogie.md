---
fach: Experimentalphysik
semester: 2
aliases: [Analogie zwischen Mechanik und Elektrik, mechanical electrical analogy]
tags: [experimentalphysik, elektrodynamik, zusammenhang]
---
# Wie mechanische und elektrische Schwingungen zusammenpassen

Ein Feder-Masse-Dämpfer-System und ein Serien-RLC-Kreis gehorchen derselben mathematischen Gleichungsform. Dadurch lassen sich Lösungswege und Intuition von einer Seite auf die andere übertragen.

## Modellvergleich
Mechanik:

$$
m\ddot x+b\dot x+kx=F(t).
$$

Elektrischer Serienkreis:

$$
L\ddot q+R\dot q+\frac qC=U(t),\qquad I=\dot q.
$$

| Mechanik | Elektrik | Rolle im Modell |
|---|---|---|
| Auslenkung $x$ | Ladung $q$ | gespeicherte Größe |
| Geschwindigkeit $\dot x$ | Strom $I=\dot q$ | Änderungsrate |
| Masse $m$ | Induktivität $L$ | Trägheit / Widerstand gegen schnelle Änderung |
| Dämpfung $b$ | Widerstand $R$ | Energieverlust |
| Federkonstante $k$ | $1/C$ | Rückstellung / elektrische Speicherung |
| Kraft $F$ | Spannung $U$ | äußerer Antrieb |

## Energie passt ebenfalls

$$
\tfrac12m\dot x^2\leftrightarrow\tfrac12LI^2,
\qquad
\tfrac12kx^2\leftrightarrow\frac{q^2}{2C}.
$$

Mechanische Bewegungsenergie entspricht magnetischer Feldenergie der Spule; Federenergie entspricht elektrischer Feldenergie des Kondensators.

## Was man daraus gewinnt
- Eigenfrequenz: $\omega_0=\sqrt{k/m}$ entspricht $\omega_0=1/\sqrt{LC}$.
- Dämpfung: Reibung entspricht Widerstand.
- Resonanz und Phasenverschiebung funktionieren nach derselben Logik.

Die Schwingungsfälle in Mechanik und Stromkreis stehen bei [[Harmonischer Oszillator]] und [[LRC-Schwingkreis]].

## Typischer Fehler
Die Analogie mit einer Identität verwechseln: Größen und Einheiten bleiben verschieden; nur Gleichungsstruktur und Lösungsverhalten stimmen überein.
