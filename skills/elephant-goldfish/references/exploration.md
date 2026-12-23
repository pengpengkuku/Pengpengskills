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

An initial random draw can give the five seed directions equal probability. This leaves two of the five directions dedicated to bold departure. When a round calls for several creative Goldfish, draw distinct seed cards from the remaining directions to give them different starting points. Choose or combine cards deliberately when a particular uncertainty or opportunity warrants it. Reuse a card when it can produce a materially different route. Draw only for the creative assignments when other slots are needed for specialist or evidence checks. When local improvements stall, actively consider a wild or radical departure with substantial potential upside.

For a complementary question, select a useful lens such as one of these:

| Lens | Starting question |
| --- | --- |
| Remove | Could the underlying need or a whole step disappear? |
| Borrow | Where does another discipline or mature solution address the same constraint? |
| Reverse | Under what conditions would the opposite approach succeed? |
| Hinge | Which change in an uncertain fact would flip the decision? |
| Invent | What new way to understand the problem is emerging from the evidence? |

Combine an ambition card and a lens when they lead to a worthwhile experiment. Optionally add independent emphasis on simplification or on explaining the proposed mechanism and its expected effect. The AlphaEvolve sampler uses a 20% simplification modifier and a 50% explanation modifier as illustrative choices. Use such emphasis when it helps the task. Every consequential claim still needs appropriate evidence.

Adapt this neutral creative assignment to the authorized work:

> Start from the supplied goal, constraints and original material. Use the assigned exploration card and any suggested reasoning method as starting cues. Seek a distinctive route independently, and select or discover a better method when useful. Explain the idea, the assumption or limitation it addresses, the potential user benefit, and the smallest useful way to test it. Run a small authorized test if it would materially improve the finding. Return the actual observations and how to reproduce them, any relevant limits, and what remains a hypothesis. If the route fails, share what it rules out and what could still work.

## Compose a reasoning approach

Choose a card for direction and a method for the question at hand. Borrow, combine or invent methods freely. A cue earns its place when it changes a prediction, a test or a decision.

| Perspective | Possible cues |
| --- | --- |
| Researcher | Literature review, abduction, competing hypotheses, Bayesian updating, value of information |
| Mathematician | Formalization, symmetry, invariants, bounds, optimization, limiting cases |
| Physicist | Thought experiments, dimensional analysis, controlled variation, falsification |
| Across perspectives | First principles, TRIZ (Ideal Final Result, contradiction analysis), Theory of Constraints, morphological analysis, analogical and counterfactual reasoning |

For instance, combine Radical departure with the Ideal Final Result to ask how the entire operation might disappear, then derive a lower bound on the work that would still be necessary. Share a short cue with a creative or specialist scout if helpful. Preserve blind and Shift Left prompts. Revisit the choice after the findings arrive.

When a prior result guides the search, check the correspondence. A method learned on one task may depend on a unit, input order or constraint that changed. Where it matters, compare it with a fresh start on the same new case. Keep a useful principle even when its original implementation fails.

## Discover a useful discipline

When progress depends on expertise outside the current routes, the Elephant can assign a fresh Goldfish to investigate a relevant broad field. If the field itself is uncertain, use the Borrow lens for open cross-disciplinary discovery and avoid seeding the assignment with the Elephant's preferred explanation.

> Read the original user outcome, constraints and relevant evidence. Identify the underlying mechanism that makes this difficult. Which disciplines or other kinds of systems have faced a structurally similar problem? Propose a transferable method, explain the correspondence and where it might break, and state the smallest experiment or source check that would demonstrate its usefulness here. Explore within the authorized research scope.

The useful result may be an established technique from an unexpected discipline, a new combination of methods, or evidence that a tempting analogy fails. The Elephant determines whether it can test the method directly or whether a specialist in the newly discovered field can add decision-changing evidence. Keep the original success conditions when comparing a borrowed method with the baseline.

**Synthetic example.** At a fictional event, 60 attendees arrive within ten minutes and two volunteers each process about one attendee per minute. A fresh cross-disciplinary scout identified queueing theory and operations research as relevant fields. The nominal capacity during the initial ten minutes is 20 check-ins, leaving about 40 attendees outstanding. In an independently checked synthetic two-server simulation, six arrivals at each minute mark for ten minutes yielded an average queue wait of ten minutes. Five-person arrival windows every three minutes reduced the simulated average wait to 0.8 minutes without adding volunteers, while extending the final completion from minute 30 to minute 36. This identifies the opportunity and its tradeoff. A real trial would need actual arrival patterns, measured service times and the feasibility of staggered arrival windows.

## Let useful discoveries become new cards

The seed cards and reasoning methods are deliberately open to extension. A Goldfish or the Elephant can discover a better route, find an established method in a new discipline, or compose a new reasoning approach. Describe the trigger, the method and its concrete application, the observed result, and the conditions under which it may fail. Reapply it to a different or contrary case when that can establish whether the finding generalizes.

Keep distinctive candidates and findings when they provide a useful basis for a later experiment. A candidate with an exceptional strength and a serious weakness may still contribute that strength to a new combination. Recombination needs its own comparison. The result may be stronger, unchanged, or worse. Use real outcomes to decide which parts survive.

The Elephant retains the best usable baseline while it tests ambitious alternatives in the authorized scope. It can restart from a radically different premise, restructure several components at once, or use a learned card in the next round. Continue within the exploration allowance as long as another route can plausibly produce a worthwhile improvement or new evidence. A failed trial is grounds to reconsider the route in view of what has actually been learned.

For the next round, start with the original goal, the updated baseline, and what the experiments have established. The next card, reasoning method and research question can build on a useful discovery, challenge the current approach, or seek the evidence that would distinguish the remaining alternatives. Allocate them within the remaining exploration budget. In the Coda, retain the methods whose application proved useful and identify their scope of use.

## Example of a round transition

A synthetic forward test asked for the maximum total value of nonoverlapping appointments, permitting adjacent appointments and empty selection, with enough efficiency for 100,000 jobs. The supplied fictional records of two completed rounds left a quadratic prefix dynamic-programming baseline. The second round proposed binary searching preceding end times and compressing event times, but the faster candidates remained unverified.

Three actual fresh Goldfish used the remaining round: a Shift Left Goldfish checked the route against the required result, a Mutation Goldfish investigated the weak existing checks, and a Radical departure scout proposed a start-time sweep with a heap. The Mutation Goldfish exposed a meaningful boundary. Two adjacent jobs with values 2 and 3 must yield 5, while binary search using a strict end-before-start comparison yields 3.

The Elephant combined the prefix recurrence with binary search using the correct inclusive comparison. It independently compared the combination and the heap alternative against brute force on 1,203 small synthetic cases and tested a larger input of 100,000 mutually overlapping jobs with values 1 through 100,000. The selected combination returned the expected maximum of 100,000 in the larger case, and reduced worst-case time complexity to O(n log n). An independent follow-up reproduced the adjacent-job counterexample and checked another 504 small cases against brute force. The Elephant selected the verified combination and ended at the third-round limit. The first two rounds in this example were simulated history.

## Public method sources

- [AlphaEvolve stochastic prompt sampler](https://github.com/google-deepmind/alphaevolve/blob/c42694909d50f92cb01c2d50916f022b1c7e74d1/src/components/prompting.py#L104-L158) inspired the five equally weighted creativity directions and independently selected emphasis.
- [AlphaEvolve evolution database](https://github.com/google-deepmind/alphaevolve/blob/c42694909d50f92cb01c2d50916f022b1c7e74d1/src/components/evolution_database.py) and the [AlphaEvolve paper, sections 2.2 and 2.5](https://arxiv.org/html/2506.13131v1) inspired prompt variation and maintaining diverse useful candidates during improvement.
- The [AlphaEvolve paper, sections 2.3 and 2.4](https://arxiv.org/html/2506.13131v1) also describes combining models of different inference costs and evaluating candidates in stages, which inspired the allocation of creative scouting and deeper validation.
- [Scaling up Test-Time Compute with Latent Reasoning, section 3.1](https://arxiv.org/html/2502.05171v2) inspired the Prelude, Recurrent Loop and Coda structure, as well as returning to the original input throughout the loop.
- [SELF-DISCOVER](https://arxiv.org/html/2402.03620v1) inspired selecting, adapting and composing reasoning methods for a particular task. [Step-Back Prompting](https://arxiv.org/abs/2310.06117) and the study of [analogical guidance in cross-domain reasoning](https://www.nature.com/articles/s41467-026-70873-7) provide examples of prompting with higher-level principles and relevant analogies.
- [TRIZ and the Ideal Final Result](https://www.ee.iitb.ac.in/~apte/CV_PRA_TRIZ_INTRO.htm), the [Theory of Constraints](https://www.goldrattresearchlabs.com/introduction-to-toc/), and [general morphological analysis](https://www.rand.org/content/dam/rand/pubs/research_reports/RR1700/RR1701/RAND_RR1701.pdf#page=51) provide background for some of the professional method cues.

The linked AlphaEvolve software is under [Apache-2.0](https://github.com/google-deepmind/alphaevolve/blob/c42694909d50f92cb01c2d50916f022b1c7e74d1/LICENSE). These cards and the Elephant/Goldfish workflow use independent wording and generalize the ideas to agent research, design, and development.
