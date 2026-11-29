---
type: source
title: "Observation: pi-bar × pi-lens：行归属契约与去重规则定案"
tags:
  - pi-bar
  - pi-lens
  - tui
  - layout
  - contract
status: observation
created: 2026-11-29
updated: 2026-11-29
slug: obs-2026-11-29-pi-bar-pi-lens
relevance: high
observed_at: 2026-11-29T12:44:21.670Z
source_context: pi-bar 与 pi-lens 同时安装时的 chrome 行冲突
---

# ⭐ Observation: pi-bar × pi-lens：行归属契约与去重规则定案

pi-bar × pi-lens 兼容问题的定案（grill 第 1 轮，用户采纳全部推荐）：pi-bar 只为自己 ≤3 行负责并归一化别人的状态行，不动别人的 widget（不硬编码 setWidget("pi-lens")、不遍历 tui.children 量高度）；总行数由黄金样本逐宽度钉住，断言 pi-bar 份额 ≤3 且每行 ≤ 宽度、同一事实只出现一次；加 layout.rows = 3|2|1 预算旋钮，先丢 place 再丢 reported；去重规则改成 key 按 [-_.\s] 切 token、任一 token ≥3 字符出现在 value 里就去掉 key（现在 pi-lens-lsp 的 keyRoot 是 "pi"，长度 2，所以去不掉）；测试用真 pi-tui Container 拼 widget+footer + pi-lens 形状假扩展，不装 node-pty。实测：≥70 列 chrome 5 行（pi-lens 2 + pi-bar 3），60–69 列 pi-lens 切竖版变 10 行、总 13 行，40/20 列 12 行。另发现 src/layout.ts:132-155 的 collapse 语义是数字小的先被牺牲，所以 collapse:0 的 ctx/providers 最先消失（另开 ticket）。

*Relevance: high*
*Context: pi-bar 与 pi-lens 同时安装时的 chrome 行冲突*
*Tags: pi-bar pi-lens tui layout contract*

---
*Observed: 2026-11-29T12:44:21.670Z*
