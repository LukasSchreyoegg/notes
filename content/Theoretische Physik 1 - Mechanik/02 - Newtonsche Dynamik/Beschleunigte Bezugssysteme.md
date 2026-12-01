---
fach: Theoretische Physik
semester: 2
kapitel: "02 - Newtonsche Dynamik"
aliases: [accelerated frames, Scheinkräfte in beschleunigten Systemen]
tags: [theoretische-physik, mechanik]
---
# Beschleunigte Bezugssysteme (accelerated frames)

In einem beschleunigten Bezugssystem gilt $m\vec a=\vec F$ allein nicht. Damit die Bewegung dort mit einer Newton-Gleichung beschrieben werden kann, ergänzt man Scheinkräfte.

## Nur translatorisch beschleunigtes System
Bewegt sich der Ursprung des Systems mit Beschleunigung $\vec A$, dann ist $\vec a_{\rm inertial}=\vec a_{\rm rel}+\vec A$. Einsetzen in Newtons Gesetz ergibt
$$
m\vec a_{\rm rel}=\vec F- m\vec A,
\qquad \vec F_{\rm schein}=-m\vec A.
$$
Die Scheinkraft wirkt entgegen der Beschleunigung des Bezugssystems.

**Beispiel:** Ein Bus beschleunigt nach vorn. Im Bus scheint ein loser Gegenstand nach hinten zu beschleunigen. Im Straßen-System erklärt dieselbe Beobachtung die Trägheit des Gegenstands.

## Rotierendes System
Wenn das System mit Winkelgeschwindigkeit $\vec\Omega$ rotiert, treten zusätzlich Coriolis-, Zentrifugal- und bei veränderlicher Rotation Eulerkraft auf:
$$
\vec F_{\rm schein}=-m\vec A-2m\vec\Omega\times\vec v_{\rm rel}
-m\vec\Omega\times(\vec\Omega\times\vec r)-m\dot{\vec\Omega}\times\vec r.
$$
Die Terme sind jeweils Translations-, Coriolis-, Zentrifugal- und Eulerkraft. Bei konstanter Rotation entfällt der letzte Term.

Diese zusätzlichen Kräfte sind keine Wechselwirkungen mit einem zweiten Körper. Sie entstehen aus der Wahl des Bezugssystems und helfen, eine Bewegung relativ zu ihm zu beschreiben. Im [[Lagrange-Formalismus]] können sie auch über zeitabhängige Koordinaten erscheinen.

**Typischer Fehler:** Corioliskraft mit $\vec v$ des Labors statt mit der Relativgeschwindigkeit im rotierenden System berechnen.
