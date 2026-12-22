# Pengpengskills

Reusable Agent Skills for independent thinking, sound decisions, and verifiable work.

## Skills

| Skill | What it helps you do |
| --- | --- |
| [Elephant & Goldfish · 大象与金鱼](skills/elephant-goldfish/SKILL.md) | Evolve a working baseline through bold exploration, independent scouts, evidence, and selection. Also supports independent first impressions and specialist review. |

## Elephant & Goldfish

The Elephant carries a working baseline, its goal, and accumulated evidence, like a mountain with a shape that can change. Each Goldfish starts afresh and scouts a different route. It returns findings, experiments, or working alternatives.

The Elephant also explores. After checking the findings, it may climb a promising route, combine different discoveries, or set aside its familiar design and try a radically different path. Both the Elephant and Goldfish can select, draw, or invent [exploration cards](skills/elephant-goldfish/references/exploration.md) that help open new possibilities. Verified results determine what survives in the next baseline.

When specialist knowledge could change the result, the Elephant routes the question according to the underlying mechanism. A fresh Goldfish can [discover a useful discipline](skills/elephant-goldfish/references/exploration.md#discover-a-useful-discipline) across fields, even when the user has never heard of it, and test whether the borrowed method fits the actual goal.

```mermaid
flowchart TD
    baseline["Elephant: goal and working baseline"] --> explore["Choose, draw, or invent an exploration route"]
    explore --> scoutA["Fresh Goldfish: route A"]
    explore --> scoutB["Fresh Goldfish: route B"]
    explore --> own["Elephant: own exploratory experiment"]
    scoutA --> verify["Elephant: verify against the same outcome"]
    scoutB --> verify
    own --> verify
    verify --> select["Keep, combine, or replace the baseline"]
    select --> decide{"Goal reached or no worthwhile route?"}
    decide -->|Continue exploring| baseline
    decide -->|Finish| result["Deliver the best verified result"]
```

The workflow adapts to the work underway.

- **Baseline evolution:** scout distinct routes, compare results, develop a stronger baseline, and repeat while further exploration is worthwhile and authorized.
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

In a forward test, two independent scouts proposed alternatives. The Elephant then compared their implementations and its own candidates and selected a single-pass accumulator for the requested categories. An independent check on 20,000 synthetic rows across 200 categories and 120 queries preserved the output while reducing row visits from 2,400,000 to 20,000. Empty inputs, repeated and missing keys, negative amounts, and unusual string keys were also checked. These are synthetic workload results.

### Try an independent review

The following prompt uses a fictional design proposal.

> Use $elephant-goldfish for a full review of this proposal. Start with one fresh first-impression reader, then ask a different reviewer about reliability. The Elephant should verify both replies against the original proposal.
>
> Proposal: If a booking request times out, send it again automatically. Every accepted request creates a new reservation. The goal is to give the customer exactly one reservation.

中文示例：请用 `$elephant-goldfish` 改进这个已有方案。让金鱼从不同方向独立探索，大象核对回来的成果，也可以选择狂想卡亲自走一条完全不同的路。吸收实证有效的优点，需要时重组基线，直到目标达成或没有值得继续探索的路线。

## Acknowledgements and license

The independent review component draws on ideas from Google's [Elephant-Goldfish Model](https://github.com/google/elephant-goldfish-model). The exploration cards and the preservation of diverse candidates draw on Google DeepMind's [AlphaEvolve](https://github.com/google-deepmind/alphaevolve). The upstream software is licensed under Apache-2.0. The shared Elephant/Goldfish baseline evolution workflow and its card wording are developed for this repository. For precise references, see [review method sources](skills/elephant-goldfish/references/questions.md) and [exploration method sources](skills/elephant-goldfish/references/exploration.md).

The Pengpengskills materials are provided under the [MIT + NO CLAUDE License (MITNC-1.0)](LICENSE). The standalone skill includes its license so it travels with the package.
