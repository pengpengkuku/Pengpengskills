**English** · [简体中文](README.zh-CN.md) · [한국어](README.ko.md) · [Español](README.es.md) · [日本語](README.ja.md)

# Pengpengskills · Elephant & Goldfish

**Tell your agent what you need to decide. Let it figure out what to test next.**

Elephant & Goldfish is a research skill for Codex. Use it when a metric looks convincing, a team keeps debating the same idea, or you want a second opinion from someone who hasn't seen your reasoning.

[Install in Codex](#install-in-codex) · [Try it](#try-it) · [How it works](docs/guide.md#how-it-works) · [Agent entry · `$elephant-goldfish`](skills/elephant-goldfish/SKILL.md)

**New in v0.14.0** · [Explore an offline report](docs/guide.md#try-the-offline-report). A print shop can quote 15 for five booklets. Remove the till records and 17 becomes possible too. Which two-minute check would settle the price? [See the evidence](docs/guide.md#connect-the-evidence).

## A faster tool. Better results?

A fictional art school cut four seconds off the loading time of a new palette tool. **74%** of students using it finished a painting that met the grading criteria in class, compared with **66%** using the old tool. Should every class switch?

Two **Goldfish** looked at the decision independently. The **Elephant**, the lead agent, checked their findings against the original counts. They asked a question that changed the recommendation. *Did the two groups have the same mix of beginners and experienced students?*

| Students who met the criteria in time | Old tool | New tool |
| --- | ---: | ---: |
| Beginners | 24/40 (60%) | 5/10 (50%) |
| Experienced students | 9/10 (90%) | 32/40 (80%) |
| **Combined** | **33/50 (66%)** | **37/50 (74%)** |

The new tool attracted more experienced students. **Within each group, its success rate was 10 percentage points lower.** Students chose their tools, so the comparison can't tell us what caused the gap.

The recommendation was to hold off on switching every class. Next, randomly assign tools within each experience group and compare work under the same conditions. [See the trial and its limits](docs/guide.md#try-a-research-decision).

## Install in Codex

Paste this into a Codex chat to install the individual skill from v0.14.0.

```text
$skill-installer https://github.com/pengpengkuku/Pengpengskills/tree/v0.14.0/skills/elephant-goldfish
```

In your next message, type `$elephant-goldfish`. If it doesn't appear in the skill picker, restart Codex.

Prefer to install manually? [Download the release](https://github.com/pengpengkuku/Pengpengskills/releases/tag/v0.14.0) and copy the entire `skills/elephant-goldfish` folder into `~/.agents/skills/`. Compare any existing copy first. You can also [install the collection as a plugin](docs/guide.md#install-the-collection-in-codex). Choose one installation method.

## Try it

Copy this prompt into Codex. It needs no project files.

```text
$elephant-goldfish Should our art school switch everyone to the new palette tool?
Students chose their own tools last week. These students met the grading criteria in class.
Old tool — 24 of 40 beginners and 9 of 10 experienced students.
New tool — 5 of 10 beginners and 32 of 40 experienced students.
Tomorrow the two groups will be equally large. Give a recommendation only.
```

With equal groups, the observed rates imply **75% for the old tool and 65% for the new one**. Look for what evidence would change the recommendation.

## Three ways to use it on your own work

- **Check your direction.** `$elephant-goldfish Run a Shift Left review. Which part of our plan still needs a reason to exist?`
- **Improve a solution.** `$elephant-goldfish Find a faster approach to this function. Compare it with the original on the same inputs, including failures. Show the results before editing.`
- **Get a blind reading.** `$elephant-goldfish Give one fresh reader this notice. Return only their first reply.`

The Elephant keeps your goal and the evidence across rounds. Each Goldfish starts with a fresh context. Research and improvement default to three Goldfish per round and at most three rounds. The Elephant can stop early. You can set a smaller budget or request a single-agent investigation. Independent scouting requires a host that supports fresh agent contexts.

[Worked examples](docs/guide.md#worked-examples) · [Exploration cards](skills/elephant-goldfish/references/exploration.md) · [Sources and acknowledgements](docs/guide.md#acknowledgements-and-license) · [MIT + NO CLAUDE License](LICENSE)
