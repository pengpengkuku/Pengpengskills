# Exploration cards · 探索抽卡

The cards are starting points for invention and discovery. The Elephant can use them for its own next move and can assign a card to a fresh Goldfish or let that scout select or invent one. Select an appropriate direction deliberately when evidence suggests it. For stochastic exploration, use an available random source and keep track of the draw when that helps compare or reproduce attempts.

## Ambition: how far to explore

| Seed card | Starting question |
| --- | --- |
| Recombine | Which proven strengths of different candidates could work together, including a strength from a candidate that lost overall? |
| Wild | What strikingly unconventional route could solve the goal better if we set aside the usual approach? |
| Radical departure | Rebuild the problem from its original need. What solution would be possible if the structure everyone assumed were optional? Find a route absent from the approaches considered so far. |
| Original idea | Invent a materially different way to reach the result and identify what evidence would make it worth pursuing. |
| Expert exploration | What deep domain knowledge, mature implementation, or advanced optimization could change the result? |

An initial random draw can give the five seed directions equal probability. This leaves two of the five directions dedicated to bold departure. Choosing a card intentionally is equally valid. When local improvements stall, actively consider a wild or radical departure with substantial potential upside.

For a second, independent dimension, select a useful lens such as one of these:

| Lens | Starting question |
| --- | --- |
| Remove | Could the underlying need or a whole step disappear? |
| Borrow | Where does another discipline or mature solution address the same constraint? |
| Reverse | Under what conditions would the opposite approach succeed? |
| Hinge | Which change in an uncertain fact would flip the decision? |
| Invent | What new way to understand the problem is emerging from the evidence? |

Combine an ambition card and a lens when they lead to a worthwhile experiment. Optionally add independent emphasis on simplification or on explaining the proposed mechanism and its expected effect. The AlphaEvolve sampler uses a 20% simplification modifier and a 50% explanation modifier as illustrative choices. Use such emphasis when it helps the task. Every consequential claim still needs appropriate evidence.

## Let useful discoveries become new cards

The seed cards are deliberately open to extension. A Goldfish or the Elephant can discover a better route, define the new method in a way another scout can use, and show what happened when it was tried. Describe the trigger, the method, the observed result, and the conditions under which it may fail. Reapply it to a different or contrary case when that can establish whether the finding generalizes.

Keep distinctive candidates and findings when they provide a useful basis for a later experiment. A candidate with an exceptional strength and a serious weakness may still contribute that strength to a new combination. Recombination needs its own comparison. The result may be stronger, unchanged, or worse. Use real outcomes to decide which parts survive.

The Elephant retains the best usable baseline while it tests ambitious alternatives in the authorized scope. It can restart from a radically different premise, restructure several components at once, or use a learned card in the next round. Continue as long as another route can plausibly produce a worthwhile improvement or new evidence. A failed trial is grounds to reconsider the route in view of what has actually been learned.

## Public method sources

- [AlphaEvolve stochastic prompt sampler](https://github.com/google-deepmind/alphaevolve/blob/c42694909d50f92cb01c2d50916f022b1c7e74d1/src/components/prompting.py#L104-L158) inspired the five equally weighted creativity directions and independently selected emphasis.
- [AlphaEvolve evolution database](https://github.com/google-deepmind/alphaevolve/blob/c42694909d50f92cb01c2d50916f022b1c7e74d1/src/components/evolution_database.py) and the [AlphaEvolve paper, sections 2.2 and 2.5](https://arxiv.org/html/2506.13131v1) inspired prompt variation and maintaining diverse useful candidates during improvement.

The linked AlphaEvolve software is under [Apache-2.0](https://github.com/google-deepmind/alphaevolve/blob/c42694909d50f92cb01c2d50916f022b1c7e74d1/LICENSE). These cards and the Elephant/Goldfish workflow use independent wording and generalize the ideas to agent research, design, and development.
