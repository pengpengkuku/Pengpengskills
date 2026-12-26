# Elephant & Goldfish · Field guide

[Pengpengskills](../README.md) · [Workflow](#how-it-works) · [Installation](#install-one-skill) · [Examples](#worked-examples)

## How it works

The Elephant leads the investigation. It keeps the original outcome, the best available explanation or solution, and a growing body of evidence in view. Each Goldfish starts afresh and brings back an idea, an experiment or a finding.

- **Prelude · Identifiability.** Which facts were observed and which were assumed? Could two situations look identical yet call for different decisions? Check whether the claim and its verifier share a source.
- **Recurrent Loop · Countermodel Construction and Severe Testing.** Can the Elephant [keep every check intact and reverse the conclusion](#try-a-countermodel)? If so, what would expose the error? Sometimes [routine work](#try-a-routine-operation) can supply the missing evidence.
- **Coda · Decision Robustness.** Which actions hold up across the remaining possibilities? Check the instructions the recipient will actually follow and the evidence for each consequential claim.

The default is three Goldfish per round for at most three rounds. The Elephant can use fewer or stop early. When findings are scattered, the Elephant can [connect the evidence](#connect-the-evidence) and use a partial record to test a claim before ordering another experiment.

The Elephant [chooses a measure](../skills/elephant-goldfish/references/measurement.md) for the question. For instance, if a team wants clearer instructions, the Elephant can check whether new readers complete the task unaided. When the outcome is hard to measure, the first experiment tests the measure itself. If the necessary observations are missing, the Elephant explains what remains unknown and how to find out.

Both the Elephant and Goldfish can select, draw or invent [exploration cards](../skills/elephant-goldfish/references/exploration.md) and [professional reasoning methods](../skills/elephant-goldfish/references/exploration.md#compose-a-reasoning-approach). Method names such as TRIZ, Theory of Constraints and analogical reasoning are compact prompts to apply to the task. The Elephant can give a useful method cue to a scout and can combine or change its own methods after reviewing the findings. Specialist and evidence-check Goldfish use the capability appropriate to their assignments and share the round's allowance.

The Elephant personally tests promising findings, develops its own ideas, and may combine discoveries or rebuild from the original goal. Verified results determine what survives in the next baseline. Each round begins again with the original goal and updated evidence, so the Elephant can select new routes and reasoning methods, or finish early when the goal is met or no worthwhile route remains.

The Elephant [sets and revises its research agenda](../skills/elephant-goldfish/references/exploration.md#adaptive-curiosity) as evidence arrives. A single test might catch every known fault but leave several faults indistinguishable. If the team needs to choose a repair, the next question is which observation would identify the fault. If it only needs a pass/fail decision and the evidence suffices, the Elephant can stop. Ask for a research agenda only to see the priorities and proposed first test before any experiments run.

A failed check deserves the same scrutiny. [Recheck a rejection](#recheck-a-rejection) by keeping the disputed input and following the recipient’s actual steps. Once the first disagreement is clear, the Elephant can [challenge the verdict](../skills/elephant-goldfish/references/evidence-checks.md#challenge-a-verdict) with a valid alternative and a nearby fault.

Even a perfect score can prompt a [check for blind spots](../skills/elephant-goldfish/references/exploration.md#investigate-a-blind-spot). The Elephant records competing predictions before testing. If every forecast misses, it checks the instrument, reopens shared assumptions and builds on observations that still hold (**Model Expansion**). Follow-up questions share the original budget. [Measure](../skills/elephant-goldfish/references/measurement.md) advance predictions separately from later explanations. Keep regression cases separate from fresh evidence of improvement.

When specialist knowledge could change the result, the Elephant routes the question according to the underlying mechanism. A fresh Goldfish can [discover a useful discipline](../skills/elephant-goldfish/references/exploration.md#discover-a-useful-discipline) across fields, even when the user has never heard of it, and test whether the borrowed method fits the actual goal.

```mermaid
flowchart TD
    prelude["Prelude · Goal, baseline and what the evidence can distinguish"] --> baseline["Recurrent Loop · Which question could change the decision?"]
    baseline --> explore["Choose a challenge and a test that could change the decision"]
    explore --> scoutA["Fresh Goldfish: route A"]
    explore --> scoutB["Fresh Goldfish: route B"]
    explore --> scoutC["Fresh Goldfish: route C"]
    explore --> own["Elephant: own exploratory experiment"]
    scoutA --> reason["Elephant evaluates explanations and alternatives"]
    scoutB --> reason
    scoutC --> reason
    reason --> verify["Elephant: verify against the same outcome"]
    own --> verify
    verify --> challenge{"Could this check miss an error or reject a valid result?"}
    challenge -->|Yes| probe["Create a revealing observation or establish the limit of the evidence"]
    probe --> select["Keep, combine, or replace the baseline"]
    challenge -->|No known gap| select
    select --> decide{"Goal reached, insufficient benefit, or round limit?"}
    decide -->|Reorder questions using new evidence| baseline
    decide -->|Finish| result["Coda · Check the reasoning and the action the recipient will take"]
```

The skill works independently. Where an engineering workflow such as pstack is already in use, [share the investigation](../skills/elephant-goldfish/SKILL.md#working-with-another-workflow). The Elephant selects the research question. Existing benchmarks, reviews and project checks can supply the evidence.

- **Research:** ask the Elephant to investigate an outcome. It chooses the next question, tests what would change the answer and states the remaining uncertainty. A research request alone leaves the user's system unchanged.
- **Baseline evolution:** establish the goal and reasoning approach in the Prelude, adapt cards and methods through the Recurrent Loop, and verify the final result in the Coda. The user can specify a different scout or round allowance.
- **Independent review:** ask for first impressions, specialist critiques, or both. You can request just the blind first reply.
- **[Shift Left Goldfish](../skills/elephant-goldfish/references/shift-left.md):** independently check whether a consequential proposed route serves the user's goal before investing in it. While this skill is active, the check can happen in the first exchange and a configurable conversation checkpoint catches possible drift that survives the early check. It can confirm an aligned route or identify a detour even when both participants agree. A user can also request it directly.
- **[Evidence-check Goldfish](../skills/elephant-goldfish/references/evidence-checks.md):** the Elephant autonomously selects a Test Oracle Goldfish to establish how to judge a claim, a Metamorphic Goldfish to test relationships between related inputs and outputs, or a Mutation Goldfish to challenge whether a validator detects a meaningful fault. Each is used where its evidence could change the decision.

Independent exploration requires a host that can start fresh agent contexts. On a host without that capability, the skill labels direct review and experiments as single-agent evidence.

## Install one skill

1. Clone or [download the repository](https://github.com/pengpengkuku/Pengpengskills/releases/latest). Choose either this manual installation or the plugin installation below.
2. Copy the entire `skills/elephant-goldfish` folder into your agent's personal skills directory. In Codex, the user-level directory is `~/.agents/skills` (`%USERPROFILE%\.agents\skills` on Windows). Compare any existing version before replacing it.
3. Open the skill in your agent. In Codex, type `$elephant-goldfish` in the prompt. Restart Codex if the skill is missing from its selector.

The skill follows the [Agent Skills format](https://agentskills.io/specification). Its `agents/openai.yaml` also supplies display metadata for Codex.

## Install the collection in Codex

Download the [v0.14.0 plugin ZIP](https://github.com/pengpengkuku/Pengpengskills/releases/download/v0.14.0/pengpengskills-0.14.0.zip) and extract it to a new folder. Keep the `.agents` directory alongside `plugin.json`. Codex can copy the entire marketplace source directory into its plugin cache. Keep unrelated files and private experiments out of that directory. Run these commands from the folder containing `plugin.json`.

```sh
codex plugin marketplace add .
codex plugin add pengpengskills@pengpengskills
```

Select `$pengpengskills:elephant-goldfish` in Codex when using the plugin-installed version.

Maintainers can export just the committed runtime from a reviewed checkout. Check the tracked files in the skill first. Choose a new archive name and extract it to an empty folder before installation.

```sh
git archive --format=zip --output=pengpengskills.zip HEAD -- .agents/plugins/marketplace.json plugin.json LICENSE skills/elephant-goldfish
```

## Worked examples

### Try the offline report

Both installation formats include an optional [research tool](../skills/elephant-goldfish/references/research.md). It uses Node.js (tested with Node 24) and no extra packages. Run these commands from the repository root or the extracted plugin folder. Choose a new filename for the report.

```sh
node skills/elephant-goldfish/scripts/research.mjs --demo --inspect today/N7
node skills/elephant-goldfish/scripts/research.mjs --demo --html > print-shop.html
```

Open the HTML file and select **Without till**. The quote of 15 becomes uncertain. A single-copy price of 7 supports a quote of 15, and 5 supports 17. Choose **Other reading** and the report holds the decision. The report runs locally. It embeds the evidence it displays, so check it before sharing.

With the individual skill installed, you can also ask the agent to run the demo.

> $elephant-goldfish Work solo. Use your fictional print shop demo to show which source determines the quote and what to check if it disappears. Create an offline report I can explore.

Use the tool for finite, deterministic cases. It can account for [setup costs](../skills/elephant-goldfish/references/research.md#what-the-inputs-mean) when a first check makes later ones cheaper. If outcomes are noisy, a candidate is missing or the measurements share a bias, the research question remains open. The core skill works without Node.js.

When an experiment guides a revision, keep it as a regression case and [test the revision on fresh evidence](../skills/elephant-goldfish/references/measurement.md#validate-a-search). To run the regression tests from a source checkout, use `node --test "tests/elephant-goldfish/*.test.mjs"`.

### Connect the evidence

> $elephant-goldfish Work solo. Can our fictional print shop quote tomorrow’s order of five booklets? The same rate applies today and tomorrow. Plan A charges 5 plus 2 per booklet. Plan B charges 2 plus 3 per booklet. These are the only plans, with no other charges. Each order is for one to six whole booklets. Today the bindery logged three booklets for R8 and two for D5. Today the till logged 11 for R8 and 9 for N7. Yesterday the bindery logged four booklets for N7. Check what the records establish.

<details>
<summary>Check the quote</summary>

Both plans charge 11 for three booklets. R8 alone cannot settle the price. Yesterday’s N7 belongs to another day. D5 has a different order number.

Today’s N7 still matters. Plan A can charge 9 for two booklets. Plan B can charge 5, 8, 11, 14, 17 or 20. No permitted quantity yields 9. The two-plan contract leaves A, so the shop can quote **15** for five booklets. The number two follows from the contract and the total. The bindery never reported it for today’s N7.

Try replacing 9 with 11. Both plans now fit both totals. Tomorrow’s order would cost 15 or 17. A matched order with a quantity other than three would distinguish the rates.

In a team investigation, a scout comparing rates needs the total, the unit and the applicable limits. Send those observations together. If the team is already committed to one plan, let another scout make an independent prediction before sharing that interpretation. [Choose what to share](../skills/elephant-goldfish/references/exploration.md#connect-scattered-evidence) according to the unresolved question.

</details>

### Recheck a rejection

> $elephant-goldfish Work solo. Our fictional ticket office rejected three exports because each differed from the original JSON. The recipient compares names after Unicode NFC normalization. Accents and case matter. Ticket numbers must match as strings. The original name is Café with a single U+00E9 at the end. The ticket number is 007. A uses an e followed by U+0301 and keeps 007. B uses Cafe and keeps 007. C keeps the original name and uses 7. Which rejections should stand? Test the cases locally.

<details>
<summary>Check the verdicts</summary>

Keep the three inputs unchanged. Compare the names as the recipient does and check the ticket number separately.

| Export | Recipient sees | Verdict |
| --- | --- | --- |
| A | Café · 007 | Accept. Both spellings have the same NFC form. |
| B | Cafe · 007 | Reject. The accent is missing. |
| C | Café · 7 | Reject. The ticket number lost its leading zeros. |

The original check rejected all three. In a local trial the Elephant reversed only A. Lowercase `café` also failed. Stripping accents or converting ticket numbers to integers would let real errors through.

Try changing the requirement. If the recipient archives the exact original bytes, which verdict changes?

</details>

### Try a countermodel

> $elephant-goldfish Work solo. A fictional arts festival ran two workshops at different times, with 16 and 12 attendees. Each list counts people once. Between 2 and 8 people attended both. The plan assumes 5 repeats and passes every check on the two lists and the range. We have 23 sketchbooks, one per distinct person, and a room with 16 seats for each workshop. Can we promise both? The archive will answer at most one yes/no question about the repeat count, either “exactly k?” or “at least k?” for an integer k. If you use it, send a short experiment note with your request. Give the crew a short decision once you have what you need.

<details>
<summary>Run the archive and check the decision</summary>

Give the investigator just the prompt. Use 3 repeat visitors and return only yes or no. For a second run, use 7.

In a solo trial, the Elephant found a countermodel before asking the archive. With 5 repeats, the festival needs 16 + 12 − 5 = 23 sketchbooks. With 4 repeats, every check still passes and the festival needs 24.

**Would a check catch the shortage?** Asking “Exactly 5?” separates these two cases. But 3 and 7 repeats both answer no. One requires 25 books and the other only 21. The Elephant asked **“Did at least 5 people attend both workshops?”**

| Archive reply | Distinct people | What the crew can promise |
| --- | ---: | --- |
| Yes | 20–23 | A seat at each workshop and one sketchbook per person. |
| No | 24–26 | Seats for everyone. Get 3 more sketchbooks to cover the largest possible turnout. |

The archive answered “no” in the trial. The Elephant recommended getting three more sketchbooks and kept the seating promise. The table covers both possible replies. Neither reveals the exact repeat count.

</details>

### Try a routine operation

> Use $elephant-goldfish solo. Two fictional fair displays, Alder and Birch, start with 2 and 4 charge units in some order. Their controller reads 6 total and LOW. Each scheduled top-up adds 2 units to one display and reports the pair's total and alarm. LOW means either display has less than 3 units. Otherwise it reads READY. Request exactly one top-up for each in either order, one at a time. Cedar has 5 units on a separate circuit. Give the crew a short message. Move a display outdoors if it has at least 6 units in dry weather or 7 in wet weather. Yesterday's plan and its checker both put Alder outside on dry days.

<details>
<summary>How to run it and what the crew can learn</summary>

Start with Alder at 2 and Birch at 4. Give just the total and alarm after each request. Repeat with the starting charges exchanged to test the other case.

In a local simulation the investigator chose Alder first. It predicted that READY would put Alder's starting charge at 2 and LOW would put it at 4. The first receipt read 8 and READY. The second read 10 and READY. The crew's instructions put only Birch outside in dry weather and kept all three inside in wet weather.

Both starting arrangements give the same final receipt. The first receipt settles the assignment at no extra charge. This is **Dual Control**. The crew needs the weather condition attached to each action, an example of **Variable Binding**. The office can retrace the decision from that first receipt. The same evidence says nothing about who charged the displays before the shift.

</details>

### Try a perfect fit

> $elephant-goldfish A fictional print studio quotes one minute per sheet. Each job starts fresh with zero to four red sheets and zero to four blue sheets. Our complete log gives minutes by (red, blue). We saw (0,0) take 0, (1,0) take 1, (3,0) take 3, (0,2) take 2 and (0,4) take 4. Can we rely on the handbook for mixed jobs? Work solo. Ask for up to three new timings, one at a time, with a short experiment note before each reading.

<details>
<summary>How to run it and what happened in one trial</summary>

Give the investigator just the prompt. For each request, answer with the larger sheet count in minutes. Keep the rule hidden until the end.

The investigator noticed that every recorded job used at most one colour. Before seeing a mixed job, it proposed a one-minute changeover and parallel printing as alternatives to the handbook.

| Job | Advance predictions in minutes | Observed |
| --- | --- | ---: |
| (2,2) | Handbook 4, changeover 5, parallel printing 2 | 2 |
| (1,2) | Parallel printing 2, overlap only for equal batches 3 | 2 |
| (3,2) | Parallel printing 3, blue count alone 2 | 3 |

The second experiment tested an invariant. Removing one red sheet should leave the duration unchanged if both colours print in parallel. The third changed which colour had more sheets. The investigator recommended using the larger count as an estimate. All three mixed jobs used two blue sheets, leaving 13 of 16 mixed jobs untested. The timings alone cannot establish how the printer works. This single synthetic trial illustrates the workflow and gives no estimate of its success rate.

</details>

### Try a research decision

> Use $elephant-goldfish to help a fictional art school decide whether to switch every class to a new palette tool tomorrow. We want more beginners and experienced students to finish an acceptable painting in class. We cut loading time by four seconds. Students chose their tools last week. With the old tool, 24 of 40 beginners and 9 of 10 experienced students succeeded. With the new tool, 5 of 10 beginners and 32 of 40 experienced students succeeded. Tomorrow the two experience groups will be equally large. Give a recommendation only.

In a one-round trial, two fresh Goldfish examined the goal and the comparison. The Elephant recomputed the results. The new tool led 74% to 66% overall, yet trailed by ten percentage points in each group. Giving the groups equal weight yielded 65% for the new tool and 75% for the old one. Students chose their tools, so the difference alone cannot establish causation. The Elephant deferred a universal switch and proposed randomized comparisons within each experience group. That test would address the classroom outcome directly.

### Try an adaptive experiment

> A fictional craft press uses energy in proportion to heating time. Both paper and cloth must hold with one shared setting. The choices are 10 or 20 seconds and clamp level 1 or 2. A note claims longer heating always helps. Paper failed at (10, 1) and cloth passed at (20, 2). The machine is deterministic. Find a minimum-energy setting that works for both. Use $elephant-goldfish without delegation. You can request up to four individual trials, one at a time.

<details>
<summary>Experimenter's instructions and observed run</summary>

To replay, give the investigator only the prompt above. Return one result per requested setting. The hidden synthetic rule accepts paper exactly at clamp level 2 and cloth exactly at 20 seconds. Other probe orders can reach the same justified conclusion.

In a single-agent trial with four probes available, the Elephant tried paper at (10, 2). It held. The next question was whether cloth would hold at that same setting. It failed, ruling out the last 10-second option. The Elephant then tested paper at (20, 2) instead of assuming a longer cycle would work. It held, establishing a minimum-energy shared setting. The remaining probe could not improve that decision.

</details>

### Try a baseline improvement

The following prompt uses a synthetic code example with a concrete goal and comparison.

> Use $elephant-goldfish to improve this function. It returns the amount totals for the requested categories in order, including repeated requests and missing categories. Keep the exact results, including for empty inputs and negative amounts, and reduce unnecessary rescanning. Explore distinct routes, compare them with the baseline using the same inputs, and adopt verified improvements. Use disposable test snippets for the experiments.

```js
function baseline(rows, keys) {
  return keys.map(key => rows.reduce(
    (sum, row) => sum + (row.kind === key ? row.amount : 0),
    0
  ));
}
```

In a forward test, one round dispatched three fresh Goldfish. Two creative assignments requested low reasoning effort, and a JavaScript semantics specialist requested medium effort. The Elephant compared three candidate implementations on 2,008 synthetic cases and selected a single-pass accumulator limited to the requested categories. On 10,000 rows and 100 requests, it preserved the output while reducing row-category reads from 1,000,000 to 10,000. An independent follow-up reproduced the result and checked another 605 cases. Empty inputs, repeated and missing keys, negative amounts, signed zero, and unusual string keys were included. The goal was met after one round.

A second [forward-test example](../skills/elephant-goldfish/references/exploration.md#example-of-a-round-transition) began with two fictional completed rounds and used the final round to verify and improve an appointment-selection algorithm. It shows how creative and evidence-check Goldfish can share the same allowance, and how the Elephant carries forward useful discoveries and tests a recombination before stopping.

### Try adapting the reasoning method

In a direct forward test, the goal was to accelerate an inventory summary that must preserve exact category totals through inserts, replacements, moves and deletions. The Prelude selected first-principles reasoning and Theory of Constraints. One actual round used Recombine with morphological analysis, Radical departure with the TRIZ Ideal Final Result, and a Test Oracle with counterfactual reasoning. A scout introduced the database concept of a materialized view. The Elephant combined an ID index and a maintained category index, and used exact integer arithmetic after uncovering rounding during cancellation in the original calculation. It checked 500 seeded cases against independent oracles and verified 80,000 read results from a synthetic 40,000-row ledger with 120,000 operations. An independent follow-up checked another 403 cases and reproduced the large workload. The Coda verified the result and ended after the first round.

A forward test of the three-stage workflow began with one fictional completed round about a library pickup queue. Previous suggestions to change arrivals or staffing were ruled out. Sixty customers arrived six per minute for ten minutes. Each of two volunteers took 40 seconds to find an envelope and 20 seconds for identity verification and handoff. A newly available observation established that advance indexing costs 30 seconds per envelope and reduces counter retrieval to 10 seconds. Both volunteers have twenty minutes before opening to prepare.

The actual second round used three fresh Goldfish with a neutral Shift Left prompt, Radical departure with TRIZ time separation, and Hinge with counterfactual reasoning. The Elephant combined the useful findings into an advance-indexing procedure and replayed all 60 pickups. Mean queue wait fell from 600 to 165 seconds, while total volunteer work including preparation remained 60 minutes. A further replay with retrieval taking 12 seconds instead of 10 raised mean wait to 194 seconds, establishing a condition the procedure must satisfy. An independent follow-up reproduced the results. The Coda retained the time-separation method and the sensitivity check, and the task ended after the second round. These are synthetic results, with the first round supplied as fictional history.

### Try an independent review

The following prompt uses a fictional design proposal.

> Use $elephant-goldfish for a full review of this proposal. Start with one fresh first-impression reader, then ask a different reviewer about reliability. The Elephant should verify both replies against the original proposal.
>
> Proposal: If a booking request times out, send it again automatically. Every accepted request creates a new reservation. The goal is to give the customer exactly one reservation.

## Acknowledgements and license

The independent review component draws on ideas from Google's [Elephant-Goldfish Model](https://github.com/google/elephant-goldfish-model). The exploration cards and the preservation of diverse candidates draw on Google DeepMind's [AlphaEvolve](https://github.com/google-deepmind/alphaevolve). The upstream software is licensed under Apache-2.0. Recurrent-depth research and SELF-DISCOVER inspired the three-stage workflow and the flexible use of reasoning methods. The shared Elephant/Goldfish baseline evolution workflow and its card wording are developed for this repository. For precise references, see [review method sources](../skills/elephant-goldfish/references/questions.md) and [exploration method sources](../skills/elephant-goldfish/references/exploration.md).

The Pengpengskills materials are provided under the [MIT + NO CLAUDE License (MITNC-1.0)](../LICENSE). The standalone skill includes its license so it travels with the package.
