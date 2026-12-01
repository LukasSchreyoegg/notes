---
fach: Lineare Algebra
semester: 1
kapitel: "01 - Matrizen und LGS"
aliases: [Gauß-Algorithmus, Gauß-Elimination, Gaussian elimination]
tags: [lineare-algebra, methode, lgs]
---
# Gauß-Verfahren (Gaussian elimination)

Mit Zeilenumformungen wird ein LGS einfacher, ohne seine Lösungsmenge zu ändern. Danach liest man die Unbekannten von unten nach oben ab.

## Welche Umformung wann

| Umformung | Zweck | Wirkung auf die Lösungsmenge |
|---|---|---|
| Zwei Zeilen tauschen | Einen günstigen Pivot nach oben holen | unverändert |
| Zeile mit $c\neq0$ multiplizieren | Pivot normieren | unverändert |
| Vielfaches einer Zeile addieren | Einträge an einem Pivot löschen | unverändert |

## Rezept
1. Schreibe die erweiterte Matrix $(A|b)$.
2. Erzeuge von links nach rechts Pivots und Nullen darunter.
3. Bringe die Matrix bei Bedarf in reduzierte Zeilenstufenform.
4. Eine Zeile $0=\text{Zahl}\neq0$ bedeutet: keine Lösung. Sonst setze freie Variablen als Parameter und löse zurück.

## Beispiel
$$
\left(\begin{array}{cc|c}1&1&3\\2&-1&0\end{array}\right)
\xrightarrow{Z_2-2Z_1}
\left(\begin{array}{cc|c}1&1&3\\0&-3&-6\end{array}\right)
\xrightarrow{Z_2\mapsto-\frac13Z_2}
\left(\begin{array}{cc|c}1&1&3\\0&1&2\end{array}\right)
\xrightarrow{Z_1-Z_2}
\left(\begin{array}{cc|c}1&0&1\\0&1&2\end{array}\right).
$$
Also $x=1$, $y=2$. Einsetzen in das ursprüngliche [[Lineares Gleichungssystem]] bestätigt die Lösung. Die Zahl der Pivots ergibt den [[Rang]].

## Typische Fehler
- Bei einer Zeilenoperation die neue Zeile sofort für eine zweite gleichzeitige Operation verwenden.
- Durch einen Ausdruck mit Parameter teilen, ohne den Nullfall gesondert zu prüfen.
- Beim Umformen der erweiterten Matrix die rechte Seite auslassen.
