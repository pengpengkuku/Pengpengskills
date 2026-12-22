# Pengpengskills

Reusable Agent Skills for independent thinking, sound decisions, and verifiable work.

## Skills

| Skill | What it helps you do |
| --- | --- |
| [Elephant & Goldfish · 大象与金鱼](skills/elephant-goldfish/SKILL.md) | Evolve a working baseline through creative scouts, evidence, and Elephant-led recombination, with three Goldfish per round and up to three rounds by default. Also supports independent first impressions and specialist review. |

## Elephant & Goldfish

The Elephant carries a working baseline, its goal, and accumulated evidence, like a mountain with a shape that can change. Each Goldfish starts afresh and scouts a different route. It returns findings, experiments, or working alternatives.

Baseline evolution defaults to three fresh Goldfish per round and up to three rounds. Creative scouts can use economical available models to propose distinctive, testable ideas. Both the Elephant and Goldfish can select, draw, or invent [exploration cards](skills/elephant-goldfish/references/exploration.md) that help open new possibilities. Specialist and evidence-check Goldfish use the reasoning capability appropriate to their assignments and share the round's allowance.

The Elephant personally tests the promising findings, develops its own ideas, and may combine discoveries or rebuild from the original goal. Verified results determine what survives in the next baseline. After each round, the Elephant revisits the original goal and the updated evidence, chooses the next routes with the highest potential value, or finishes early when the goal is met or no worthwhile route remains.

When specialist knowledge could change the result, the Elephant routes the question according to the underlying mechanism. A fresh Goldfish can [discover a useful discipline](skills/elephant-goldfish/references/exploration.md#discover-a-useful-discipline) across fields, even when the user has never heard of it, and test whether the borrowed method fits the actual goal.

```mermaid
flowchart TD
    baseline["Elephant: original goal and verified baseline"] --> explore["Allocate round: cards and evidence gaps"]
    explore --> scoutA["Fresh Goldfish: route A"]
    explore --> scoutB["Fresh Goldfish: route B"]
    explore --> scoutC["Fresh Goldfish: route C"]
    explore --> own["Elephant: own exploratory experiment"]
    scoutA --> verify["Elephant: verify against the same outcome"]
    scoutB --> verify
    scoutC --> verify
    own --> verify
    verify --> select["Keep, combine, or replace the baseline"]
    select --> decide{"Goal reached, insufficient benefit, or round limit?"}
    decide -->|Continue exploring| baseline
    decide -->|Finish| result["Deliver the best verified result"]
```

The workflow adapts to the work underway.

- **Baseline evolution:** select distinct routes and cards, verify and reshape the baseline, and use the new evidence to decide whether another of the available rounds is worthwhile. The user can specify a different scout or round allowance.
- **Independent review:** ask for first impressions, specialist critiques, or both, then verify the findings and conclude the review.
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

### Try an independent review

The following prompt uses a fictional design proposal.

> Use $elephant-goldfish for a full review of this proposal. Start with one fresh first-impression reader, then ask a different reviewer about reliability. The Elephant should verify both replies against the original proposal.
>
> Proposal: If a booking request times out, send it again automatically. Every accepted request creates a new reservation. The goal is to give the customer exactly one reservation.

中文示例：请用 `$elephant-goldfish` 改进这个已有方案。按默认每轮三位金鱼、最多三轮，让金鱼利用探索抽卡提供新的创意。大象亲自验证、组合和重构基线，并根据每轮的实证结果判断下一轮值得探索的方向。目标达成或没有值得继续探索的路线时可以提前结束。

## Acknowledgements and license

The independent review component draws on ideas from Google's [Elephant-Goldfish Model](https://github.com/google/elephant-goldfish-model). The exploration cards and the preservation of diverse candidates draw on Google DeepMind's [AlphaEvolve](https://github.com/google-deepmind/alphaevolve). The upstream software is licensed under Apache-2.0. The shared Elephant/Goldfish baseline evolution workflow and its card wording are developed for this repository. For precise references, see [review method sources](skills/elephant-goldfish/references/questions.md) and [exploration method sources](skills/elephant-goldfish/references/exploration.md).

The Pengpengskills materials are provided under the [MIT + NO CLAUDE License (MITNC-1.0)](LICENSE). The standalone skill includes its license so it travels with the package.
