---
fach: Analysis
semester: 1
kapitel: "04 - Exponentialfunktion"
aliases: [natürlicher Logarithmus, ln, logarithm]
tags: [analysis]
---
# Logarithmus (logarithm)

Der natürliche Logarithmus beantwortet die Frage: Zu welchem Exponenten muss man $e$ potenzieren, um eine positive Zahl zu erhalten?

## Definition
Der Logarithmus $\ln:(0,\infty)\to\mathbb R$ ist die Umkehrfunktion der [[Exponentialfunktion|Exponentialfunktion]]:

$$
\ln y=x \iff e^x=y.
$$

Daraus folgen $\ln(e^x)=x$ und $e^{\ln y}=y$ für $y>0$.

## Rechenregeln
Für $x,y>0$ und $r\in\mathbb R$:

$$
\ln(xy)=\ln x+\ln y,\qquad
\ln\!\left(\frac{x}{y}\right)=\ln x-\ln y,\qquad
\ln(x^r)=r\ln x.
$$

Die Produktregel folgt aus $e^{a+b}=e^ae^b$ und der Umkehrbeziehung.

## Ableitung
Aus $e^{\ln x}=x$ und der Kettenregel folgt

$$
\frac{d}{dx}\ln x=\frac1x\qquad (x>0).
$$

## Beispiel
Löse $e^{2t}=5$: Logarithmieren ergibt $2t=\ln5$, also $t=\frac12\ln5$.

## Typische Fehler
- $\ln(x+y)$ lässt sich nicht in $\ln x+\ln y$ zerlegen.
- $\ln x$ ist für reelle $x$ nur bei $x>0$ definiert.
- Beim Logarithmieren einer Gleichung muss die Exponentialseite positiv sein.
