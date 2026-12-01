---
fach: Analysis
semester: 1
kapitel: "01 - Foundations"
aliases: [Aussagenlogik und Beweistechniken, logic and proof techniques]
tags: [analysis, english]
language: en
---
# Logic and proof techniques

Mathematics separates what is claimed from why it must be true. Logic gives precise rules for statements; proofs show that the assumptions force the conclusion.

## Statements and implication
A statement is either true or false. The implication $P\Rightarrow Q$ is false only when $P$ is true and $Q$ is false. Its converse $Q\Rightarrow P$ is a separate claim, so proving one direction does not automatically prove the other.

To prove $P\Leftrightarrow Q$, prove both implications. To disprove a universal claim, one counterexample is enough.

## Common proof strategies
- **Direct proof:** start from the assumptions and derive the claim.
- **Contrapositive:** prove $\neg Q\Rightarrow\neg P$ instead of $P\Rightarrow Q$.
- **Contradiction:** assume the claim is false and derive an impossibility.
- **Induction:** prove a base case, then show that one case implies the next.

Quantifiers matter: the negation of “for every $x$ there exists $y$” is “there exists an $x$ such that for every $y$, the claim fails.” See [[English/Analysis 1 - Eindimensionale Analysis/01 - Grundlagen/Mengen und Quantoren|sets and quantifiers]].

**Typical mistake:** reverse an implication or move a quantifier without changing its meaning.
