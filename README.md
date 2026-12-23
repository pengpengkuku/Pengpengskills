# Pengpengskills

Reusable Agent Skills for independent thinking, sound decisions, and verifiable work.

## Skills

| Skill | What it helps you do |
| --- | --- |
| [Elephant & Goldfish · 大象与金鱼](skills/elephant-goldfish/SKILL.md) | Choose the next research question, test competing explanations and improve a baseline with independent scouts. Also supports blind first impressions and specialist review. |

## Elephant & Goldfish

The Elephant leads the investigation. It keeps the original outcome, the best available explanation or solution, and a growing body of evidence in view. Each Goldfish starts afresh and brings back an idea, an experiment or a finding.

In the Prelude, the Elephant asks which observation could change a decision and checks whether prior knowledge applies. Each pass through the Recurrent Loop starts from the original goal and the latest evidence. By default, up to three rounds of three Goldfish explore promising questions. The Elephant can use fewer scouts or stop early. The Coda checks the actual outcome and records where the conclusion holds or breaks down.

Both the Elephant and Goldfish can select, draw or invent [exploration cards](skills/elephant-goldfish/references/exploration.md) and [professional reasoning methods](skills/elephant-goldfish/references/exploration.md#compose-a-reasoning-approach). Method names such as TRIZ, Theory of Constraints and analogical reasoning are compact prompts to apply to the task. The Elephant can give a useful method cue to a scout and can combine or change its own methods after reviewing the findings. Specialist and evidence-check Goldfish use the capability appropriate to their assignments and share the round's allowance.

The Elephant personally tests promising findings, develops its own ideas, and may combine discoveries or rebuild from the original goal. Verified results determine what survives in the next baseline. Each round begins again with the original goal and updated evidence, so the Elephant can select new routes and reasoning methods, or finish early when the goal is met or no worthwhile route remains.

When specialist knowledge could change the result, the Elephant routes the question according to the underlying mechanism. A fresh Goldfish can [discover a useful discipline](skills/elephant-goldfish/references/exploration.md#discover-a-useful-discipline) across fields, even when the user has never heard of it, and test whether the borrowed method fits the actual goal.

```mermaid
flowchart TD
    prelude["Prelude · Goal, baseline and relevant prior knowledge"] --> baseline["Recurrent Loop · Which question could change the decision?"]
    baseline --> explore["Choose routes and tests that distinguish explanations"]
    explore --> scoutA["Fresh Goldfish: route A"]
    explore --> scoutB["Fresh Goldfish: route B"]
    explore --> scoutC["Fresh Goldfish: route C"]
    explore --> own["Elephant: own exploratory experiment"]
    scoutA --> reason["Elephant evaluates explanations and alternatives"]
    scoutB --> reason
    scoutC --> reason
    reason --> verify["Elephant: verify against the same outcome"]
    own --> verify
    verify --> select["Keep, combine, or replace the baseline"]
    select --> decide{"Goal reached, insufficient benefit, or round limit?"}
    decide -->|Continue exploring| baseline
    decide -->|Finish| result["Coda: verify and deliver, retain useful methods"]
```

The skill works independently. Where an engineering workflow such as pstack is already in use, [share the investigation](skills/elephant-goldfish/SKILL.md#working-with-another-workflow). The Elephant selects the research question. Existing benchmarks, reviews and project checks can supply the evidence.

- **Research:** ask the Elephant to investigate an outcome. It chooses the next question, tests what would change the answer and states the remaining uncertainty. A research request alone leaves the user's system unchanged.
- **Baseline evolution:** establish the goal and reasoning approach in the Prelude, adapt cards and methods through the Recurrent Loop, and verify the final result in the Coda. The user can specify a different scout or round allowance.
- **Independent review:** ask for first impressions, specialist critiques, or both. You can request just the blind first reply.
- **[Shift Left Goldfish](skills/elephant-goldfish/references/shift-left.md):** independently check whether a consequential proposed route serves the user's goal before investing in it. While this skill is active, the check can happen in the first exchange and a configurable conversation checkpoint catches possible drift that survives the early check. It can confirm an aligned route or identify a detour even when both participants agree. A user can also request it directly.
- **[Evidence-check Goldfish](skills/elephant-goldfish/references/evidence-checks.md):** the Elephant autonomously selects a Test Oracle Goldfish to establish how to judge a claim, a Metamorphic Goldfish to test relationships between related inputs and outputs, or a Mutation Goldfish to challenge whether a validator detects a meaningful fault. Each is used where its evidence could change the decision.

Independent exploration requires a host that can start fresh agent contexts. On a host without that capability, the skill labels direct review and experiments as single-agent evidence.

### Install one skill

1. Clone or download this repository.
2. Copy the entire `skills/elephant-goldfish` folder into your agent's personal skills directory. In Codex, the user-level directory is `~/.agents/skills` (`%USERPROFILE%\.agents\skills` on Windows). Compare any existing version before replacing it.
3. Open the skill in your agent. In Codex, type `$elephant-goldfish` in the prompt. Restart Codex if the skill is missing from its selector.

The skill follows the [Agent Skills format](https://agentskills.io/specification). Its `agents/openai.yaml` also supplies display metadata for Codex.

### Install the collection in Codex

The repository is also a portable plugin package. From its local root, run:

```sh
codex plugin marketplace add .
codex plugin add pengpengskills@pengpengskills
```

Select `$pengpengskills:elephant-goldfish` in Codex when using the plugin-installed version.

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

A second [forward-test example](skills/elephant-goldfish/references/exploration.md#example-of-a-round-transition) began with two fictional completed rounds and used the final round to verify and improve an appointment-selection algorithm. It shows how creative and evidence-check Goldfish can share the same allowance, and how the Elephant carries forward useful discoveries and tests a recombination before stopping.

### Try adapting the reasoning method

In a direct forward test, the goal was to accelerate an inventory summary that must preserve exact category totals through inserts, replacements, moves and deletions. The Prelude selected first-principles reasoning and Theory of Constraints. One actual round used Recombine with morphological analysis, Radical departure with the TRIZ Ideal Final Result, and a Test Oracle with counterfactual reasoning. A scout introduced the database concept of a materialized view. The Elephant combined an ID index and a maintained category index, and used exact integer arithmetic after uncovering rounding during cancellation in the original calculation. It checked 500 seeded cases against independent oracles and verified 80,000 read results from a synthetic 40,000-row ledger with 120,000 operations. An independent follow-up checked another 403 cases and reproduced the large workload. The Coda verified the result and ended after the first round.

A forward test of the three-stage workflow began with one fictional completed round about a library pickup queue. Previous suggestions to change arrivals or staffing were ruled out. Sixty customers arrived six per minute for ten minutes. Each of two volunteers took 40 seconds to find an envelope and 20 seconds for identity verification and handoff. A newly available observation established that advance indexing costs 30 seconds per envelope and reduces counter retrieval to 10 seconds. Both volunteers have twenty minutes before opening to prepare.

The actual second round used three fresh Goldfish with a neutral Shift Left prompt, Radical departure with TRIZ time separation, and Hinge with counterfactual reasoning. The Elephant combined the useful findings into an advance-indexing procedure and replayed all 60 pickups. Mean queue wait fell from 600 to 165 seconds, while total volunteer work including preparation remained 60 minutes. A further replay with retrieval taking 12 seconds instead of 10 raised mean wait to 194 seconds, establishing a condition the procedure must satisfy. An independent follow-up reproduced the results. The Coda retained the time-separation method and the sensitivity check, and the task ended after the second round. These are synthetic results, with the first round supplied as fictional history.

### Try an independent review

The following prompt uses a fictional design proposal.

> Use $elephant-goldfish for a full review of this proposal. Start with one fresh first-impression reader, then ask a different reviewer about reliability. The Elephant should verify both replies against the original proposal.
>
> Proposal: If a booking request times out, send it again automatically. Every accepted request creates a new reservation. The goal is to give the customer exactly one reservation.

中文示例　请用 `$elephant-goldfish` 研究这个问题。根据已有证据自己选择下一个值得研究的问题，找出什么观察会改变判断。如果获准改进方案，就让金鱼探索不同方向，由大象亲自验证、组合和调整基线。

## Acknowledgements and license

The independent review component draws on ideas from Google's [Elephant-Goldfish Model](https://github.com/google/elephant-goldfish-model). The exploration cards and the preservation of diverse candidates draw on Google DeepMind's [AlphaEvolve](https://github.com/google-deepmind/alphaevolve). The upstream software is licensed under Apache-2.0. Recurrent-depth research and SELF-DISCOVER inspired the three-stage workflow and the flexible use of reasoning methods. The shared Elephant/Goldfish baseline evolution workflow and its card wording are developed for this repository. For precise references, see [review method sources](skills/elephant-goldfish/references/questions.md) and [exploration method sources](skills/elephant-goldfish/references/exploration.md).

The Pengpengskills materials are provided under the [MIT + NO CLAUDE License (MITNC-1.0)](LICENSE). The standalone skill includes its license so it travels with the package.
