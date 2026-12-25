# Evidence checks · 寻找真相

These Goldfish address distinct gaps in the Elephant's evidence. The Elephant can send the relevant one during exploration, when examining a proposed improvement, or when judging its own conclusion. They can complement one another as new findings expose different uncertainties. Combine the evidence method with appropriate disciplinary expertise discovered through [exploration](exploration.md#discover-a-useful-discipline). Keep each assignment neutral, use authorized original material, and review the returned evidence independently. Distinguish performed checks from proposed checks and identify any unavailable evidence or execution capability.

## Challenge a verdict

Use these methods selectively when a check could reward a familiar implementation, hide a fault or reject a better route. The Elephant can run the comparison directly or give a Goldfish a method cue.

- **Test Oracle Problem · Differential Testing.** What does the recipient actually get? Compare that observation with the checker on the same input. A disagreement locates a question. Resolve it against the original requirement, especially when both implementations share a premise.
- **Behavioral Equivalence · Surviving Mutant.** Predict which differences should matter. Try a different valid route and a plausible fault that preserves the headline result. Show the fault actually changes a promised behavior on a permitted input. Use the complete acceptance procedure on both.
- **Counterexample Preservation.** Keep the input that caused the disagreement. Change the faulty comparison, then replay the original and the closest case that must get the opposite verdict. If the requirement is ambiguous, state which interpretation changes the action.
- **Metamorphic Testing · State Transition Testing.** Move the condition to another position or step where the same rule applies. Check what the user can do next. Keep discovered cases for regression and reserve fresh cases for claims of transfer.

## Test Oracle Goldfish · 判定依據金魚

Send this Goldfish when a claim matters and its correctness criterion is missing, ambiguous, disputed, or based on an unverified proxy. A test oracle supplies a defensible criterion or mechanism for distinguishing a correct result from an incorrect one.

Give the original user goal, the precise claim under examination, the available source material, and relevant scope or version constraints. Ask it to:

1. Establish which observable result demonstrates the claimed behavior, including any required boundaries.
2. Identify the most justified source or independent method that determines the expected result. For example, an applicable specification, original records with independent recomputation, a known example, or evidence from an actual user workflow. Check the source's scope, version and assumptions. If the current implementation is a reference for behavior preservation, explain the limits of using its results to judge correctness.
3. Apply the proposed criterion to the claim where authorized. Return the source, how to reproduce the check, the result, and any part of the claim that the criterion cannot settle.

If a reliable complete oracle is unavailable, state that finding and identify any partial oracle or valid metamorphic relationship that could still distinguish relevant errors. A disagreement among candidates calls for investigation against independent evidence.

**Synthetic check.** Two reports claim that 3 and 2 reservations are active. The agreed rule counts distinct reservations with a confirmed latest state. The event log records A confirmed, B confirmed, A confirmed again as a duplicate notification, B canceled, C confirmed, and D pending. Independent replay identified precisely A and C as active, establishing 2 against the agreed rule. The Elephant checks that the source and rule apply to the same snapshot before accepting the number.

## Metamorphic Goldfish · 蛻變關係金魚

Send this Goldfish when an exact correct answer is difficult to obtain, or a consequential claim should remain invariant or change predictably under a well-defined transformation of its input.

Give the original behavior or claim, relevant input semantics and constraints, and the candidate or permitted way to exercise it. Ask it to:

1. Derive a justified relationship between the outputs for related inputs before observing the follow-up result. State the conditions under which the relationship holds. For example, a calculation over an unordered set of independent records should give the same total after a permutation.
2. Construct a transformed input that preserves those conditions or changes exactly what the relationship calls for. Run the same method on the original and transformed inputs under comparable conditions, when authorized, and capture both outputs.
3. Check the relationship. A violated valid relationship establishes an inconsistency, though further evidence may be needed to identify which individual answer is wrong. Recheck the transformation and the observations before drawing that conclusion. A satisfied relationship provides evidence for that property and the tested inputs.

Return the relationship and its rationale, both inputs or reproducible transformations, both actual observations, and the consequence for the Elephant's decision. Mark any proposed but unexecuted test as such.

For a stochastic agent, define the relationship on the meaningful result or decision rather than exact wording. Repeat under comparable conditions when ordinary run-to-run variation could account for an apparent violation and would change the judgment.

**Synthetic check.** A candidate scoring method starts with `s = 0` and updates `s = (s * 7 + x) % 97` for each observation `x`. Its required behavior is invariant to observation order, but the correct numeric score is unspecified. Running `[1, 2, 3]` produced 66, while `[3, 2, 1]` produced 65. The observations and multiplicities are identical. The relationship exposes an inconsistency without a known target score.

## Mutation Goldfish · 變異測試金魚

Send this Goldfish when a passing test, automated evaluator, or acceptance claim is important and a plausible incorrect behavior might still obtain a passing result. Its job is to find out whether the judging mechanism can distinguish a known consequential defect.

Give the required behavior, the candidate or a clearly valid example, the existing validation mechanism, and an authorized disposable test scope. Ask it to:

1. Establish a valid control and check that the existing validation accepts it. Choose a meaningful fault that demonstrably violates the same required behavior. For software, mutate an isolated copy or test fixture. For an agent judgment, use a test-only incorrect artifact or claim that would matter to the user. Keep the shared baseline and live state outside the experiment.
2. Leave the validator and acceptance conditions unchanged. Run the original control and the mutated case through the same check. For a model-based evaluator, use its normal evaluation inputs without telling it which case contains the injected error, where that preserves the normal evaluation contract.
3. Compare the observed verdicts with the original requirement. Rejection of a genuinely faulty mutant is evidence that the check detects that particular fault. Acceptance of a faulty mutant exposes an acceptance gap. A mutation equivalent to the original behavior, an invalid experiment, or a rejected valid control needs separate investigation before judging the validator.

Return the exact fault and why it violates the requirement, the unchanged validation procedure, the actual verdict for both the control and mutant, and the specific missing protection if any. When the validation gap is real and correction is authorized, the Elephant can correct the relevant check and verify both valid and faulty cases before making the affected completion claim.

If the evaluator is stochastic, a surviving meaningful mutant exposes a possible false acceptance. Repeat the comparison under equivalent conditions when the reliability of the evaluator affects the decision.

**Synthetic check.** The required report must preserve every input row exactly once with its original ID and units. The input rows are `a: 2`, `b: 5`, and `c: 2`. The validator checks completed status, list length, and a declared total of 9. Both the correct report and a mutated report with rows `a: 2`, `b: 5`, `a: 2` passed the unchanged validator. The mutant's actual sum is also 9, yet it omits `c` and duplicates `a`. The surviving mutant exposes a distinct gap in the acceptance mechanism.

## Public method sources

- Barr et al., [The Oracle Problem in Software Testing: A Survey](https://discovery.ucl.ac.uk/id/eprint/1471263/).
- Chen et al., [Metamorphic Testing: A Review of Challenges and Opportunities](https://hub.hku.hk/handle/10722/254895).
- [PIT: mutation testing concepts](https://pitest.org/quickstart/basic_concepts/), including surviving mutations and limits of interpreting them.

The Goldfish assignments above adapt these general software testing approaches to independent agent research and evidence-based decisions.
