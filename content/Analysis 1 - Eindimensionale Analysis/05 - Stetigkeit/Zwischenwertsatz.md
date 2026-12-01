---
fach: Analysis
semester: 1
kapitel: "05 - Stetigkeit"
aliases: [Intermediate Value Theorem, Zwischenwertsatz]
tags: [analysis]
---
# Zwischenwertsatz (intermediate value theorem)

Eine stetige Funktion kann beim Übergang von einem Funktionswert zum anderen keinen Wert überspringen.

## Aussage
Ist $f:[a,b]\to\mathbb R$ stetig und liegt $y$ zwischen $f(a)$ und $f(b)$, dann gibt es ein $c\in[a,b]$ mit $f(c)=y$.

Besonders wichtig: Wenn $f(a)\le0\le f(b)$ oder umgekehrt, besitzt $f$ eine Nullstelle in $[a,b]$.

## Die Idee in drei Schritten
1. Man betrachtet alle Punkte, an denen $f(x)\le y$ gilt.
2. Deren kleinste obere Schranke markiert die Grenze zwischen „unter“ und „über“ $y$.
3. Stetigkeit schließt aus, dass der Funktionswert an dieser Grenze unter oder über $y$ liegt; also ist er genau $y$.

## Beispiel
Für $f(x)=x^3+x-1$ gilt $f(0)=-1$ und $f(1)=1$. Da $f$ stetig ist, besitzt die Gleichung $x^3+x-1=0$ eine Lösung zwischen $0$ und $1$. Der Satz liefert Existenz, aber nicht den genauen Wert.

## Voraussetzungen
- **Stetigkeit** ist entscheidend: Eine Sprungfunktion kann Werte überspringen.
- Das Intervall muss den Übergang einschließen.

## Verbindung zum Maximumsatz
Beide Resultate folgen aus Stetigkeit auf einem kompakten Intervall, aber der Zwischenwertsatz sichert Werte **dazwischen**, der Maximumsatz Randwerte des Funktionsbereichs: [[Satz vom Maximum]].

## Typischer Fehler
Aus $f(a)$ und $f(b)$ ohne Stetigkeit auf eine Nullstelle schließen.
