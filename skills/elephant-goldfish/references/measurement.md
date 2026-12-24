# Measuring a research question

The Elephant chooses the measure. Start with the action the user might take and what they would observe if it worked. A reproducible yes/no test or a bound can settle a question. Keep the user's requirements intact.

## When the outcome is hard to measure

1. Make measurement the next research question. Look for an existing definition, direct observation or [independent oracle](evidence-checks.md#test-oracle-goldfish--判定依據金魚). If none suffices, derive a measurable consequence. Invite a specialist or borrow another discipline's method when useful.
2. Try to break the measure. Check a known success and a plausible failure. Could a shortcut improve the score while hurting the user's outcome? Where judgment matters, use concrete examples and compare independent ratings. Check a proxy against actual outcomes before relying on it.
3. Pilot the smallest authorized test. If it separates the cases for the intended reason, return to the original question. Otherwise revise the measure, seek a different observation or report the supported bounds. If still unresolved, mark the score `Unknown`, state why and give the smallest observation that would resolve it. Continue work that does not depend on the missing score.

**Example.** A shorter instruction might omit a necessary step. To study clarity, measure how many first-time readers complete the task unaided on the first attempt, out of all eligible attempts. Check a deliberately incomplete version too. Without reader observations, report what the text covers and leave first-attempt success unknown.

## Choose what to count

Select or invent only the measures that could change the decision. A single measure may suffice.

| Question | Possible measure | Check |
| --- | --- | --- |
| Is it correct? | Correct outcomes / eligible cases, or error in the user's units | Separate critical failures and unsupported explanations from prediction accuracy. |
| Did the finding survive delivery? | Correct actions / required decisions and supported reasons / required explanations | Check what the recipient would do. Count necessary changes, mistaken reversals and unresolved cases separately. A correct total can hide a swap. |
| Can the benchmark catch mistakes? | Distinct faults exposed / predefined valid fault types | Require a passing control. Exclude proven equivalents and duplicates. List missed faults. |
| Does it transfer? | Paired results on independent cases, including regressions | Keep examples used to design the fix in a separate regression set. |
| Did we discover something? | Distinct verified findings under equal budgets | Count a root cause once, only if it was absent from the starting baseline, can be independently reproduced and changes a conclusion, decision or scope. Avoid percentages when the universe of possible discoveries is open. |
| Was it efficient? | Measured time, tokens or probes per verified outcome | Include failed attempts. With no outcomes, report total cost and zero outcomes. |

For a discovery claim, distinguish a rival proposed before any anomaly, a correct prediction where it disagreed with the baseline, and a fresh confirmation. Credit a theory formed after a surprise as a recovery. Test its next prediction on unused evidence. Keep supplied ideas, retrospective replays and independent discoveries separate. If the original holds, report that result too.

## Compare fairly

Before inspecting candidate results, fix the input population, exclusions, time window, unit, direction of improvement and what difference matters. Distinguish required thresholds from provisional choices. If two strict wins are required and only one baseline can improve, report the ceiling. Preserve the original verdict and design a separate comparison with headroom.

Keep enough evidence to reproduce the score. Show actual counts and denominators. An empty denominator or missing observation gives no rate. Report uncertainty and disagreements. Keep scores in their own units unless a defensible weighting follows from the decision. Never let an average hide a violated requirement. When the measure changes, [rescore both sides on the revised test](exploration.md#investigate-a-blind-spot) and preserve the original results.

## Method sources

The examples adapt ideas from [CheckList behavioral testing](https://aclanthology.org/2020.acl-main.442/), [PIT mutation testing](https://pitest.org/quickstart/basic_concepts/) and [research on benchmark saturation](https://aclanthology.org/2021.acl-long.92/).
