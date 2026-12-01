---
fach: Analysis
semester: 1
kapitel: "Zusammenhänge"
aliases: [Analysis 1 Zusammenhang, roter Faden Analysis 1]
tags: [analysis, zusammenhang]
---
# Wie hängen die Themen der Analysis 1 zusammen?

Analysis 1 baut eine Kette von präzisen Zahlenaussagen zu Funktionen und ihren Änderungen auf: Folgen machen Grenzwerte greifbar, Grenzwerte begründen Stetigkeit und Ableitung, und Ableitung und Integral führen zu Reihen und Differentialgleichungen.

## Der rote Faden

```mermaid
flowchart LR
  G["Grundlagen und Vollständigkeit"] --> F["Folgen und Grenzwerte"]
  F --> C["Reihen und Funktionen"]
  C --> D["Stetigkeit und Ableitung"]
  D --> I["Integral und Hauptsatz"]
  D --> O["Differentialgleichungen"]
  C --> U["Taylor und Fourier"]
  U --> O
```

Die Kapitel sind keine starre Einbahnstraße: Reihen und Funktionen nutzen dieselbe Grenzwertidee wie Folgen; Differentialgleichungen greifen auf Ableitungen zurück und ihre Lösungen werden oft mit Exponential-, trigonometrischen oder Reihenfunktionen beschrieben.

## 01 · Grundlagen: Was darf man über Zahlen und Funktionen behaupten?

[[Aussagenlogik und Beweistechniken]] und [[Mengen und Quantoren]] liefern die Sprache für Definitionen und Beweise. [[Vollständige Induktion]] beweist Aussagen für alle natürlichen Zahlen. [[Injektiv, surjektiv, bijektiv]] beschreibt, wie Funktionen Eingaben und Ausgaben zuordnen.

[[Supremum und Infimum]] formulieren die Vollständigkeit der reellen Zahlen, die später Grenzwert- und Konvergenzsätze trägt. [[Abzählbarkeit]] vergleicht Größen unendlicher Mengen. [[Komplexe Zahlen]] erweitern den Zahlenraum und werden besonders bei Reihen, Exponentialfunktionen und Schwingungslösungen wichtig.

## 02 · Folgen: Was heißt, dass Werte sich einem Ziel nähern?

[[Konvergenz einer Folge]] definiert den Grenzwert mit Quantoren. [[Monotone Folge]] und [[Cauchy-Folge]] geben praktische Kriterien; [[Häufungspunkt und Bolzano-Weierstraß]] erklärt, warum beschränkte Folgen in $\mathbb R$ konvergente Teilfolgen besitzen.

## 03 · Reihen: Wann darf man unendlich viele Beiträge addieren?

Eine Reihe ist der Grenzwert ihrer Partialsummen: [[Reihe]]. [[Konvergenzkriterien für Reihen]] prüfen, ob dieser Grenzwert existiert; [[Absolute Konvergenz]] sichert zusätzlich Unabhängigkeit von der Summationsreihenfolge. [[Potenzreihe]] macht aus einer Zahlenreihe eine Funktion und verbindet Konvergenz mit Funktionsentwicklung.

## 04 · Exponentialfunktion: Wie beschreibt man Wachstum und periodische Bewegung?

[[Exponentialfunktion]] modelliert konstante relative Änderungsraten und liefert eine Standardlösung linearer Differentialgleichungen. [[Logarithmus]] kehrt exponentielles Wachstum um. [[Trigonometrische Funktionen]] beschreiben periodische Vorgänge und werden später in Fourier-Reihen und Schwingungen zerlegt.

## 05 · Stetigkeit: Wann passt der Grenzwert zum Funktionswert?

[[Grenzwert einer Funktion]] führt die Folgenidee auf Funktionen fort. [[Stetigkeit]] fordert, dass Annäherung im Argument zur Annäherung der Funktionswerte passt. Daraus folgen [[Zwischenwertsatz]] und [[Satz vom Maximum]] auf kompakten Intervallen; [[Gleichmäßige Stetigkeit]] macht die Kontrolle unabhängig vom Ort.

## 06 · Differenzierbarkeit: Wie wird aus lokaler Änderung eine Steigung?

[[Differenzierbarkeit]] ist der Grenzwert des Differenzenquotienten; [[Ableitungsregeln]] machen Ableitungen zusammengesetzter Funktionen berechenbar. Der [[Mittelwertsatz]] verbindet lokale Steigung mit Änderung über ein ganzes Intervall.

Mit dem Mittelwertsatz untersucht man [[Lokale Extrema]], leitet die [[Regel von L'Hospital]] unter ihren Voraussetzungen her und versteht bei [[Konvexität]], wie Steigungen und Krümmung zusammenhängen.

## 07 · Integralrechnung: Wie summiert man kontinuierliche Beiträge?

Das [[Riemann-Integral]] ist ein Grenzwert von Summen. Der [[Hauptsatz der Differential- und Integralrechnung]] verbindet es mit der Ableitung: Integrieren sammelt Änderungen auf, Ableiten gibt die momentane Änderungsrate zurück.

[[Integrationsmethoden]] und [[Partialbruchzerlegung]] helfen beim Rechnen. [[Uneigentliches Integral]] erweitert das Integral auf unbeschränkte Intervalle oder unbeschränkte Funktionen, wenn ein passender Grenzwert existiert.

## 08 · Funktionenfolgen: Wie nähert man ganze Funktionen an?

[[Gleichmäßige Konvergenz]] kontrolliert den Fehler einer ganzen Funktionenfolge gleichzeitig für alle Argumente; dadurch bleiben Stetigkeit und unter Zusatzbedingungen Integrale gut kontrollierbar. [[Taylorentwicklung]] nähert lokal durch Polynome an, [[Fourierreihe]] zerlegt periodische Funktionen in harmonische Bausteine.

## 09 · Gewöhnliche Differentialgleichungen: Welche Funktion erfüllt ein Änderungsmodell?

[[Trennung der Variablen]] und [[Lineare DGL]] liefern Lösungsverfahren für wichtige Gleichungstypen. Der [[Banachscher Fixpunktsatz|Banachsche Fixpunktsatz]] ist ein allgemeiner Existenz- und Eindeutigkeitstrick; der [[Satz von Picard-Lindelöf]] nutzt ihn, um lokale Lösungen gewöhnlicher Differentialgleichungen zu begründen.

## Die wichtigsten Querbezüge

- **Grenzwerte tragen mehrere Kapitel.** Folgen, Reihen, Funktionsgrenzwerte, Ableitungen, Integrale und gleichmäßige Konvergenz beruhen alle auf präzisem Annähern. Der Überblick dazu steht in [[Zusammenhang Stetig, differenzierbar, integrierbar]].
- **Ableitung und Integral sind Umkehroperationen mit Bedingungen.** Der Hauptsatz verbindet lokale Änderungsrate und aufsummierte Änderung.
- **Reihen und Differentialgleichungen treffen sich bei Lösungen.** Exponential-, trigonometrische, Taylor- und Fourierdarstellungen liefern Funktionen, mit denen man Änderungsmodelle ausdrücken kann.
- **Physikalische Bedeutung:** Ableitungen werden zu Geschwindigkeit und Beschleunigung; Integrale zu Arbeit und aufsummierten Beiträgen; Differentialgleichungen zu Bewegung und Schwingung.

## Fachüberblick

[[Analysis 1 - Überblick]] enthält die Kapitelstruktur und die Leitfragen der einzelnen Notizen.

