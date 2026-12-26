[English](README.md) · **简体中文** · [한국어](README.ko.md) · [Español](README.es.md) · [日本語](README.ja.md)

# Pengpengskills · 大象与金鱼

**告诉智能体你想做什么决定，让它自己找出下一步最值得验证的问题。**

大象与金鱼（Elephant & Goldfish）是一个面向 Codex 的研究技能。当一组数据看起来很有说服力、团队反复争论同一个方案，或你想听听没看过讨论过程的人怎么想时，就可以用它。

[安装到 Codex](#安装到-codex) · [试一试](#试一试) · [工作原理（英文）](docs/guide.md#how-it-works) · [代理入口 · `$elephant-goldfish`](skills/elephant-goldfish/SKILL.md)

**v0.14.0 新增** · [试用离线交互报告（英文指南）](docs/guide.md#try-the-offline-report)。印刷店给五本小册子报价 15。移除收银记录后，17 也说得通。哪项检查只要两分钟就能定价？[查看推断依据（英文）](docs/guide.md#connect-the-evidence)。

## 工具快了，学生的作品就更容易合格吗？

在一个虚构的美术学校案例中，新调色工具的加载时间缩短了 4 秒。使用新工具的学生中，**74%** 在课内完成了合格作品，旧工具只有 **66%**。全校都该换新工具吗？

两条**金鱼**各自独立研究。负责统筹的**大象**拿到结果后，用原始人数重新计算。它追问了一句，*选用两种工具的学生中，熟手的比例一样吗？*

| 课内完成合格作品的人数 | 旧工具 | 新工具 |
| --- | ---: | ---: |
| 初学者 | 24/40（60%） | 5/10（50%） |
| 有经验的学生 | 9/10（90%） | 32/40（80%） |
| **合计** | **33/50（66%）** | **37/50（74%）** |

选新工具的学生里，熟手占比更高。**分组看，新工具在两组的合格率都低了 10 个百分点。** 学生是自己选的工具，仅凭这组数据还无法断定差距由工具造成。

大象建议暂缓全校切换。下一步可以在每组内随机分配新旧工具，用相同的课题、时限和评分标准再比较。[查看这次试验及其局限（英文）](docs/guide.md#try-a-research-decision)

## 安装到 Codex

把下面这行贴到 Codex 对话里，单独安装 v0.14.0 版的大象与金鱼。

```text
$skill-installer https://github.com/pengpengkuku/Pengpengskills/tree/v0.14.0/skills/elephant-goldfish
```

下一条消息输入 `$elephant-goldfish`。如果技能列表里没出现，重启 Codex。

也可以[下载发布版](https://github.com/pengpengkuku/Pengpengskills/releases/tag/v0.14.0)，将整个 `skills/elephant-goldfish` 文件夹复制到 `~/.agents/skills/`。已有同名技能时，先比较两个版本。也支持[通过插件安装整个技能集（英文）](docs/guide.md#install-the-collection-in-codex)。任选一种安装方式即可。

## 试一试

把这段话贴到 Codex 里，不需要提供项目文件。

```text
$elephant-goldfish 我们美术学校明天要全校换用新调色工具吗？
上周学生自由选择工具，课内完成合格作品的人数如下。
旧工具，初学者 24/40，熟手 9/10。
新工具，初学者 5/10，熟手 32/40。
明天初学者和熟手人数相同。只给决策建议。
```

按明天的人数比例估算，**旧工具的合格率是 75%，新工具是 65%**。还可以看看大象有没有说清楚，什么证据会让它改变建议。

## 用在自己的工作中

- **检查方向**　`$elephant-goldfish 派一条 Shift Left 金鱼，看看计划中哪些工作还没有证据表明值得做。`
- **改进方案**　`$elephant-goldfish 给这个函数找一条更快的实现路径。用相同输入和失败案例对照原版，先给结果，暂时不改代码。`
- **独立盲读**　`$elephant-goldfish 只派一条直觉金鱼读这份通知，原样带回第一次回答。`

大象在各轮之间保留目标和证据，每条金鱼从独立的上下文出发。研究和改进任务默认每轮三条金鱼，最多三轮，可以提前停止。你也可以缩小预算或指定只由大象研究。独立派工需要运行环境支持新建独立的智能体上下文。

[更多实测案例（英文）](docs/guide.md#worked-examples) · [探索抽卡（英文）](skills/elephant-goldfish/references/exploration.md) · [来源与致谢（英文）](docs/guide.md#acknowledgements-and-license) · [MIT + NO CLAUDE 许可证](LICENSE)
