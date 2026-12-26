# Local research tool

Use this when checking many possible completions, tracing a conclusion to its sources or planning a sequence of tests would otherwise take custom code. For a few obvious cases, check them directly. Keep discovery, interpretation and authorization with the researcher.

## Try the decision

Run from this skill's directory using Node.js with built-in `util.parseArgs` (tested on Node 24). No packages are needed. Resolve paths relative to the installed `SKILL.md`, including in a plugin. The CLI reads a JSON file or standard input and writes only to the console.

```sh
node scripts/research.mjs --demo --inspect today/N7
node scripts/research.mjs --demo --omit till
node scripts/research.mjs study.json --json
node scripts/research.mjs study.json --packet | node scripts/research.mjs -
```

[The fictional print shop](print-shop.json) needs a quote for five booklets. The till recorded 9. Only rate A permits that total, so quote 15. Two booklets is an inference. Omitting the till leaves 15 and 17. The cheapest check, printing three, returns 11 either way. A one-copy check distinguishes the rates in two minutes.

## Start with the originals

Match on identity **and** applicable conditions such as revision, time and unit. Preserve zero, distinguish numbers from codes, and omit missing fields. Reconcile the source counts and keys with what reached you, including partial records. Check for shared origins. The tool cannot recover an omitted file, verify the measurements or tell when the wrong records were joined.

Use the example JSON as a template. With many observations, generate the input directly from the originals in the task workspace. In JavaScript, import [study.mjs](../scripts/study.mjs). This example assumes `exportsByStation` maps each measurement name to an array of readings.

```js
import {analyze, decisionPaths} from './scripts/study.mjs'

const records = Object.entries(exportsByStation).flatMap(([field, readings]) =>
  readings.map(({day, id, value}, index) => ({
    key: JSON.stringify([day, id]), source: field, at: index + 1, values: {[field]: value}
  })))
const result = analyze({records, models, tests})
if (result.plan) console.table(decisionPaths(result.plan))
```

Before models exist, import `joinRecords` from the same module. It returns `{coverage, joined, conflicts}` with locations. Check `conflicts` before using `joined`. To see legal completions under the surviving models, pass `{inspect: [key]}` as the second argument to `analyze`, or repeat `--inspect KEY` on the CLI.

## Send a counterexample

**Witness Extraction · Leave-One-Source-Out.** For a scout checking existing alternatives, `makePacket(study)` or `--packet` returns a replayable study with selected original fields, their origins, all test readings and the same models. It checks that the same models survive in full and under any **one** source omission. The CLI writes the packet to standard output. Only share authorized material.

`subsetOf` records the original report count. `originalSources` keeps the source names so an omission can be replayed even if no fields from that source were needed. Small packets get a further pass to remove redundant fields. A packet may contain no historical records when nothing was refuted. It need not be minimal and cannot establish source coverage. Return to the originals for new hypotheses, multiple omissions, source counts or fresh discovery. A packet reveals the hypotheses, so keep it out of blind assignments.

## What the inputs mean

Only `models` is required. Use nonempty string identifiers. Actions and readings are safe integer literals, nonempty strings or booleans. Use consistent measured units. For fractional quantities, rescale to integers or use exact labels. The JSON CLI rejects repeated object keys, decimals and exponent notation to prevent silent loss. When importing from JavaScript, check precision before converting a source value. Do not coerce unknown measurements to zero.

| Input | Meaning |
| --- | --- |
| `records` | Reports of the form `{key, source, at?, values: {field: value}}`. A key denotes one event. Use one source name for copies with a common origin. `at` optionally locates the original row. |
| `models` | Each candidate has a unique `id` and the `action` it implies for the user's decision. Different models can imply the same action. |
| Model `rows` | With records, enumerate **all** allowed joint tuples for one event. Include every observed field on every tuple. One tuple must match all fields of a key. Different keys can complete independently within the same model. Encode a shared hidden setting as separate global candidates, or check it outside this tool. |
| `tests` and model `predicts` | List checks as `{id, cost}`. Each model predicts one exact reading per test. Costs are nonnegative safe integers in a common `unit`. Observations must leave predictions unchanged. |
| Optional setup pricing | Use `{id, cost, group, nextCost}` on each member. Pay that test's `cost` if its group has never been used, otherwise its `nextCost`. Use nonempty group names. Setup persists across groups within a study. Each test can be used once. |
| `readings` | Already observed tests as `{test, source, at?, value}`. Record the predictions before measuring. Append the observation, rerun and compare decisions. Past cost is excluded. |
| `objective` | Default `worst` minimizes worst total cost. Use `mean` with an explicit positive integer `weight` on every model to minimize weighted mean total cost. The remaining weights must apply given the evidence. The tool does not estimate probabilities. |
| `question`, `unit` | Optional text naming the decision and cost unit. |
| `assumptions` | Optional list of claims the result depends on. Explain the shared conditions and limits. These notes travel with the report and packet. Only the structured predictions and observations affect the calculation. |

**State-dependent cost.** Suppose a calibration always reads zero. It costs 1 and starts the bench. A measurement costs 7 cold or 2 after setup. A separate inspection costs 4. If either measurement or inspection settles the decision, calibrate then measure for 3. The first reading has no information gain but changes the next price. Enter calibration and measurement in one group, leave inspection ungrouped. Include calibration in `readings` if already performed and the bench is still ready. Omitting its only source simulates a world without that setup. If physical setup and recorded evidence differ, model those situations separately.

## Use the result

- **Decided** (`decided`). All compatible models call for the same action. No check is needed for that decision within this model set. This does not prove uniqueness or causality.
- **Plan** (`plan`). Follow the matching branch only after an authorized observation. `first` compares informative checks and potential cost-saving setups with optimal continuation. Each node shows the price on that path. The solver breaks mean-cost ties by worst cost. Unexpected readings call for revisiting the inputs and models.
- **Partial identification** (`indistinguishable`). At least one group has identical forecasts but conflicting actions. The optional tree reaches the action sets obtainable with all listed tests. Its cost applies to narrowing those sets. A unique decision cannot be guaranteed. Seek a new observation before spending on an unresolved branch.
- **Stop** on `conflict` (sources disagree), `no-match` (all candidates fail) or `limit` (exact search reached a depth or work limit). Resolve the scope, expand the models or use a justified independent bound. No optimum is claimed on a limit.

Each rejection gives one witness and `restores`, the sources whose **individual** removal would let that model fit every remaining reading. Use `--omit SOURCE` to explore the consequences. This sensitivity check gives no evidence that the source is wrong.

Check a decisive witness and one branch against the original rules. A missing model cannot win. Use another method for noisy readings, changing outcomes, expiring setups, other pricing rules or an open-ended search.

## Deliver the branches

Use `decisionPaths(result.plan)` to keep conditions, actions, totals and model IDs together. Pass `{stepCosts:true}` as the second argument for itemized charges. The [CLI](../scripts/research.mjs) can generate a self-contained [HTML report](../assets/report.html). A reader can remove one source, explore the predicted readings, back up or try an unexpected result. It takes no measurements. Review embedded sources, witnesses, actions and predictions before sharing. Use a new destination for each export.

```sh
node scripts/research.mjs --demo --html > print-shop.html
```

The report computes a scenario for each source, so group records by actual origin. For a single omission only, combine `--omit SOURCE` with `--html`. The report needs a browser with JavaScript, no network or server. Text and JSON work without a browser.

Exit codes are 0 for a successful export, `decided` or `plan`, 2 for any other analysis status and 1 for invalid input. An export can describe an unresolved study. The JS API returns the same analysis and throws on malformed input.
