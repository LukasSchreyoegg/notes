---
fach: Analysis
semester: 2
kapitel: "01 - Metric spaces"
aliases: [Stetigkeit in metrischen Räumen, continuity in metric spaces]
tags: [analysis, english]
language: en
---
# Continuity in metric spaces

Continuity means nearby inputs have nearby outputs, measured using the metrics on both spaces. No coordinates are needed.

## Definition
For metric spaces $(X,d_X)$ and $(Y,d_Y)$, $f:X\to Y$ is continuous at $x_0$ if
$$
\forall\varepsilon>0\ \exists\delta>0:
d_X(x,x_0)<\delta\Rightarrow
d_Y(f(x),f(x_0))<\varepsilon.
$$
Equivalently, every sequence converging to $x_0$ is mapped to a sequence converging to $f(x_0)$.

The definition specializes to epsilon–delta continuity on $\mathbb R$. It also relates to topology: inverse images of open sets under a continuous map are open.

Continuity interacts strongly with [[English/Analysis 2 - Mehrdimensionale Analysis/01 - Metrische Räume/Kompaktheit|compactness]] and [[English/Analysis 2 - Mehrdimensionale Analysis/01 - Metrische Räume/Zusammenhängende Menge|connectedness]]: continuous images preserve both properties.

**Typical mistake:** use the same numerical distance in source and target without checking which metric belongs to each space.
