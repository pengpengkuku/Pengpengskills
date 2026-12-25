# Exploration cards · 探索抽卡

The cards are starting points for invention and discovery. The Elephant can use them for its own next move and can assign a card to a fresh Goldfish or let that scout select or invent one. Select an appropriate direction deliberately when evidence suggests it. For stochastic exploration, use an available random source and keep track of the draw when that helps compare or reproduce attempts.

## Adaptive curiosity

Keep a small working agenda for the current task. For each serious contender, identify the decision it could change, the cheapest revealing observation and what you would do with either result. When a new clue appears, check whether it overturns the priority of the current question. Set aside unrelated discoveries and name what evidence would make a deferred question worth reopening.

Judge learning by what evidence changed. On comparable trials, look for smaller prediction errors, tighter bounds, an eliminated explanation or a newly reproducible failure. A high score can hide a blind spot. A large error can be noise. If progress is unknown, try a cheap probe before committing a round. Allow a promising unfamiliar route a small reversible test even without a track record.

### Choose the pressure

The Elephant and creative Goldfish can independently choose, combine or invent methods. Share a cue without suggesting the answer. Let the evidence change the choice.

| Evidence | A useful challenge |
| --- | --- |
| Easy successes leave the real limit open | **Bottleneck Analysis.** Derive a bound or vary one resource in a reversible trial. Does the limit move? |
| The score improves but the user sees no benefit | **Construct Validity.** What could raise the score while leaving the intended outcome unchanged? Check that outcome directly. |
| Every route passes the same checks | Try [Countermodel Construction](#investigate-a-blind-spot). What could still be wrong if every check is right? |
| Different attempts fail in the same way | **Falsification.** Which shared premise could explain the pattern? Test a prediction that could refute it before trying another fix. |
| An old success guides a new task | **Negative Transfer.** On the same fresh case and budget, could borrowing the method do worse than starting without it? Which changed condition would explain the loss? |
| Several stories explain an outcome | **Process Tracing.** What trace should each proposed mechanism have left at the decisive step? Check records from that time and separate them from later explanations. |
| A local improvement looks safe | **Change Impact Analysis.** Who outside the measured path depends on what changed? Find the assumption protecting them and test where it might break. |
| A rule or component seems indispensable | **Blinded Ablation.** Vary only its presence on matched tasks. Hide which version produced each result from the evaluator and compare the outcomes that matter. |
| Every proposal looks alike | **Morphological Analysis.** Vary independent dimensions of the problem. Which feasible combination has nobody tried? |
| A surprising success or failure repeats | **Ablation and causal intervention.** Isolate the smallest contrast. Predict what removing and restoring a suspected cause would do in a fresh case. |
| A check may reward a familiar procedure | **Behavioral Equivalence and Mutation Testing.** Can the check accept a different route to the same outcome and reject a harmful change that preserves appearances? |
| A promising route fails a familiar check | **Differential Testing.** Where do the checker and the recipient first disagree? [Keep the counterexample](evidence-checks.md#challenge-a-verdict) and test the nearest harmful change. |
| Gains depend on familiar examples | **External Validity.** Transfer the idea to an independent setting while preserving the relevant constraints. |
| Further tuning yields little | **First Principles.** Which step could disappear if we rebuilt from the underlying need? |
| The question is currently too hard to test | **Operationalization.** Reduce it to a prerequisite or find a way to observe the missing signal. |

Test the new prediction within the original constraints. Label any relaxed constraint as a separate experiment. Keep the better verified baseline. Switch or stop if the only remaining work repeats an uninformative test, optimizes an irrelevant score or requires unavailable evidence. Follow-up questions share the remaining rounds and permissions. Keep the agenda within the task unless authorized to save it.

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
| Researcher | Literature review, abduction, competing hypotheses, Bayesian updating, value of information, Severe Testing |
| Mathematician | Formalization, symmetry, invariants, bounds, optimization, limiting cases, Countermodel Construction |
| Physicist | Thought experiments, dimensional analysis, controlled variation, falsification, intervention and reversal |
| Across perspectives | First principles, TRIZ (Ideal Final Result, contradiction analysis), Theory of Constraints, morphological analysis, analogical and counterfactual reasoning |

For instance, combine Radical departure with the Ideal Final Result to ask how the entire operation might disappear, then derive a lower bound on the work that would still be necessary. Share a short cue with a creative or specialist scout if helpful. Preserve blind and Shift Left prompts. Revisit the choice after the findings arrive.

For example, if a borrowed procedure hurts performance, remove just the transferred step and blind the comparison. Trace the first divergence to a changed unit, input order or constraint. Keep any useful principle that survives a fresh test.

## Connect scattered evidence

Use these cues when an investigation splits across people, instruments or rounds. Choose the ones that could change the next decision.

- **Portfolio Management · Real Options.** Separate confidence in the best tested route from confidence that the search is complete. If every assignment rests on the same premise, vary the scale, representation or failure condition. Reopen a discarded route when the evidence against it no longer applies. Check that the intended test actually ran.
- **Information Design · Epistemic Independence.** Share the goal, constraints and authorized evidence needed to work safely. A verified method may save rediscovery. If the interpretation could steer every search, invite an independent prediction first. Keep reviews blind. During research, a later exchange can test that prediction. Count a revision as a follow-up to the original work.
- **Value of Information.** Compare the competing predictions. Who already holds a reading that could separate them? Match records by source, identity, units and conditions. Forward the smallest useful observation with its provenance or test it yourself. Prefer complementary evidence when another copy would settle nothing. Keep deliberate overlap where independent verification matters.
- **Constraint Propagation.** Revisit incomplete records after the model changes. Hold observed fields fixed. Bound or enumerate the missing values allowed by the original contract. If none fit, the record can refute the claim. A feasible completion is a possibility, never a measured value. Check that the same completion satisfies all linked constraints.
- **Consilience · Severe Testing.** Try to falsify each explanation with another source’s observations. Check for a shared origin before counting corroboration. Test a new consequence on unused evidence. When judging whether the exchange helped, compare against the strongest solo result and a simpler allocation at the same cost.

A new connection can change the question even if the winning answer stays the same. If the remaining explanations require different actions, identify the smallest observation that could distinguish them. Stop when the decision is robust or the original allowance is spent.

## Discover a useful discipline

When progress depends on expertise outside the current routes, the Elephant can assign a fresh Goldfish to investigate a relevant broad field. If the field itself is uncertain, use the Borrow lens for open cross-disciplinary discovery and avoid seeding the assignment with the Elephant's preferred explanation.

> Read the original user outcome, constraints and relevant evidence. Identify the underlying mechanism that makes this difficult. Which disciplines or other kinds of systems have faced a structurally similar problem? Propose a transferable method, explain the correspondence and where it might break, and state the smallest experiment or source check that would demonstrate its usefulness here. Explore within the authorized research scope.

The useful result may be an established technique from an unexpected discipline, a new combination of methods, or evidence that a tempting analogy fails. The Elephant determines whether it can test the method directly or whether a specialist in the newly discovered field can add decision-changing evidence. Keep the original success conditions when comparing a borrowed method with the baseline.

**Synthetic example.** At a fictional event, 60 attendees arrive within ten minutes and two volunteers each process about one attendee per minute. A fresh cross-disciplinary scout identified queueing theory and operations research as relevant fields. The nominal capacity during the initial ten minutes is 20 check-ins, leaving about 40 attendees outstanding. In an independently checked synthetic two-server simulation, six arrivals at each minute mark for ten minutes yielded an average queue wait of ten minutes. Five-person arrival windows every three minutes reduced the simulated average wait to 0.8 minutes without adding volunteers, while extending the final completion from minute 30 to minute 36. This identifies the opportunity and its tradeoff. A real trial would need actual arrival patterns, measured service times and the feasibility of staggered arrival windows.

## Investigate a blind spot

Start with the decision a discovery would change. Even with no anomaly, set the explanation aside and keep the observations. What did the evidence never vary independently? Choose, combine or invent a method. The Elephant can use it directly or offer a creative Goldfish a cue and ask for a prediction with a way to disprove it. Keep blind readings neutral.

- **Perfect fit · Countermodel Construction.** Exploit observational equivalence. Redistribute a fixed total, reverse an unseen order or replace a hidden mechanism. Keep the actual constraints. Replay the old checks and show exactly where the conclusion flips. One valid countermodel shows that the evidence leaves the claim open. It need not describe the real world.
- **A test keeps passing · Severe Testing.** Name a consequential error. Would it usually escape this test? Try a known failure beside a valid control. For a proposed mechanism, predict a change that should induce failure and a reversal that should restore success. Check that the intervention took effect. Allow for noise when judging what a pass rules out.
- **Several explanations fit · Optimal Experimental Design.** Predict the readings before measuring. Group the remaining possibilities by what the instrument actually reports. Can any group still require opposite actions? Try a different input, a finer reading or a question about the decision threshold. A single yes/no answer may suffice. Allow for outcomes outside both forecasts.
- **Ordinary work can teach · Dual Control.** Can the order or timing of already authorized work expose a difference that disappears at the end? Capture the intermediate reading while preserving the required outcome and constraints. A useful experiment grants no extra permission.
- **The next test depends on the result · Sequential Decision Making.** Compare follow-up costs as well as the first reading. A cheap test can leave an expensive branch. Use expected cost with defensible probabilities or compare worst cases when a guarantee matters. Reassess after each observation. Claim a minimum only with a bound or a comparison covering the feasible alternatives.
- **One survivor · metamorphic testing.** Hold its predicted result fixed. Vary a neglected condition, preferably one that would change the predictions of discarded rivals. Check that the intervention worked. Another input with the same predictions from everyone may repeat the same blind spot.
- **All predictions miss · Model Expansion.** Check units, sampling and the measuring instrument against an independent reference. Reproduce the smallest failure beside a nearby success. Which shared assumption broke? Salvage a mechanism from a failed idea only where its conditions could hold. Derive a new prediction and test it on fresh evidence.
- **No separating test in reach.** Distinguish an untried test, an inaccessible observation and proven agreement across the relevant domain. Act on what holds across the remaining possibilities. Report bounds or conditional actions elsewhere. If the mechanism matters, seek a different source or state the missing evidence.

Ask what the finding invalidates. A wrong answer calls for a new candidate. A check that accepted it needs a counterexample and a valid control. A blind spot in how tests were chosen can become the next research question. Repeat only while the answer could change the original decision. The Elephant owns this recursion. Subquestions never restart the scout allowance.

When a result crosses hands, keep the evidence that assigns it to the right case. Try swapping two assignments while preserving totals. Would the check catch a changed instruction? If the answer and checker share one source, test that source independently. Recheck affected instructions after the last edit or transformation, including any text the recipient sees without the analysis.

Keep the original score intact. When changing a benchmark, compare old and new candidates on the same revised cases and report this separately. A case used to design a fix can detect recurrence. Reserve independent material to test transfer. Never silently change a user-defined success criterion.

## Let useful discoveries become new cards

The seed cards and reasoning methods are deliberately open to extension. A Goldfish or the Elephant can discover a better route, find an established method in a new discipline, or compose a new reasoning approach. Describe the trigger, the method and its concrete application, the observed result, and the conditions under which it may fail. Reapply it to a different or contrary case when that can establish whether the finding generalizes.

Keep distinctive candidates and findings when they provide a useful basis for a later experiment. A candidate with an exceptional strength and a serious weakness may still contribute that strength to a new combination. Recombination needs its own comparison. The result may be stronger, unchanged, or worse. Use real outcomes to decide which parts survive.

Separate an improvement to this answer from an improvement to research practice. Compare a promising method with the prior approach on fresh tasks under comparable budgets, including a case where the original should stand. Keep ties, regressions and costs visible. Use a provisional method in the current investigation when helpful. Persistent changes to a skill, benchmark or memory require authorization and appropriate privacy review.

## Example of a round transition

A synthetic forward test asked for the maximum total value of nonoverlapping appointments, permitting adjacent appointments and empty selection, with enough efficiency for 100,000 jobs. The supplied fictional records of two completed rounds left a quadratic prefix dynamic-programming baseline. The second round proposed binary searching preceding end times and compressing event times, but the faster candidates remained unverified.

Three actual fresh Goldfish used the remaining round: a Shift Left Goldfish checked the route against the required result, a Mutation Goldfish investigated the weak existing checks, and a Radical departure scout proposed a start-time sweep with a heap. The Mutation Goldfish exposed a meaningful boundary. Two adjacent jobs with values 2 and 3 must yield 5, while binary search using a strict end-before-start comparison yields 3.

The Elephant combined the prefix recurrence with binary search using the correct inclusive comparison. It independently compared the combination and the heap alternative against brute force on 1,203 small synthetic cases and tested a larger input of 100,000 mutually overlapping jobs with values 1 through 100,000. The selected combination returned the expected maximum of 100,000 in the larger case, and reduced worst-case time complexity to O(n log n). An independent follow-up reproduced the adjacent-job counterexample and checked another 504 small cases against brute force. The Elephant selected the verified combination and ended at the third-round limit. The first two rounds in this example were simulated history.

## Public method sources

- The prompts about shared premises and observable outcomes draw on Lauren Tan’s [pstack principles](https://github.com/cursor/plugins/tree/aa9d1dfec8a1e0a24e6cd71fb4f85d8ce66e75cb/pstack/skills) (MIT). The prompts work independently of that plugin.
- [NIST on sequential experiments](https://itl.nist.gov/div898/handbook/pri/section1/pri14.htm) and the [Center for Open Science on preregistration](https://www.cos.io/initiatives/prereg) inform the use of successive tests and the distinction between predictions and later explanations.

- The [model-theoretic account of logical consequence](https://plato.stanford.edu/entries/logical-consequence/) motivates looking for a case where the premises hold and the conclusion fails. [Deborah Mayo on severe testing](https://assets.cambridge.org/97811076/64647/frontmatter/9781107664647_frontmatter.pdf#page=10) motivates asking how readily a probe would detect a specific error. The cues here are qualitative unless the task supplies a basis for estimating detection probabilities.
- [Oudeyer, Kaplan and Hafner on intrinsic motivation](https://infoscience.epfl.ch/entities/publication/35c38488-2f5f-47c8-b02d-6955cde0fa43) inspired the use of learning progress when choosing questions. [Snell et al. on test-time compute](https://arxiv.org/abs/2408.03314) motivated adapting the effort to the difficulty of the task.
- [AlphaEvolve stochastic prompt sampler](https://github.com/google-deepmind/alphaevolve/blob/c42694909d50f92cb01c2d50916f022b1c7e74d1/src/components/prompting.py#L104-L158) inspired the five equally weighted creativity directions and independently selected emphasis.
- [AlphaEvolve evolution database](https://github.com/google-deepmind/alphaevolve/blob/c42694909d50f92cb01c2d50916f022b1c7e74d1/src/components/evolution_database.py) and the [AlphaEvolve paper, sections 2.2 and 2.5](https://arxiv.org/html/2506.13131v1) inspired prompt variation and maintaining diverse useful candidates during improvement.
- The [AlphaEvolve paper, sections 2.3 and 2.4](https://arxiv.org/html/2506.13131v1) also describes combining models of different inference costs and evaluating candidates in stages, which inspired the allocation of creative scouting and deeper validation.
- [Scaling up Test-Time Compute with Latent Reasoning, section 3.1](https://arxiv.org/html/2502.05171v2) inspired the Prelude, Recurrent Loop and Coda structure, as well as returning to the original input throughout the loop.
- [SELF-DISCOVER](https://arxiv.org/html/2402.03620v1) inspired selecting, adapting and composing reasoning methods for a particular task. [Step-Back Prompting](https://arxiv.org/abs/2310.06117) and the study of [analogical guidance in cross-domain reasoning](https://www.nature.com/articles/s41467-026-70873-7) provide examples of prompting with higher-level principles and relevant analogies.
- [TRIZ and the Ideal Final Result](https://www.ee.iitb.ac.in/~apte/CV_PRA_TRIZ_INTRO.htm), the [Theory of Constraints](https://www.goldrattresearchlabs.com/introduction-to-toc/), and [general morphological analysis](https://www.rand.org/content/dam/rand/pubs/research_reports/RR1700/RR1701/RAND_RR1701.pdf#page=51) provide background for some of the professional method cues.

The linked AlphaEvolve software is under [Apache-2.0](https://github.com/google-deepmind/alphaevolve/blob/c42694909d50f92cb01c2d50916f022b1c7e74d1/LICENSE). These cards and the Elephant/Goldfish workflow use independent wording and generalize the ideas to agent research, design, and development.
