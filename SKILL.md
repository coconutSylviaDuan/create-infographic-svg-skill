---
name: create-infographic-svg
description: 将信息类问题的回答或用户提供的文本整理为结构化信息图 DSL，并使用本 skill 自带的灵犀渲染器输出 SVG。适用于用户要求制作信息图、可视化摘要、以图片回答问题，或将段落、文章、笔记、报告、列表转换为 SVG 的场景。需区分“回答问题”与“忠实转换文本”；不适用于任意 SVG 编辑或光栅图像生成。
---

# 创建信息图 SVG

先建立信息结构，再用受支持的 DSL 表达，最后使用自带渲染器生成 SVG。绝不要手写最终 SVG。

## 判断请求模式

起草内容前必须只选择一种模式。意图不明确时，阅读 [mode-routing.md](references/mode-routing.md)。

- **问题模式**：用户提出实质性问题并希望将答案可视化时使用。先形成可靠答案，再将该答案作为提取信息结构的唯一内容来源。
- **文本转换模式**：用户提供一段文字，并要求把“这段文字/内容”转换为 SVG 或信息图时使用。提取原文的信息结构，不添加无依据的事实，也不另行回答来替代原文。

两种模式都必须遵循：内容来源 → 信息结构 → DSL → SVG。

## 建立内容来源

### 问题模式

1. 先准确回答问题，再考虑布局。
2. 当答案依赖时效性、冷门、需引用或高风险事实时，浏览资料或使用相关工具核实。
3. 保留一份内部内容草稿，其中包含：
   - 一个明确结论；
   - 3–8 条支撑事实、阶段、对比或指标；
   - 必要的日期、单位、限定条件和来源说明。
4. 不得把已核实答案草稿中没有的事实放入信息图。

### 文本转换模式

1. 将用户提供的文本视为权威来源材料。
2. 保留原文含义、语言、数字、日期、限定条件和专有名词。
3. 只为适配视觉呈现而概括或合并；除非用户明确要求，否则不得引入外部事实。
4. 如果原文不足以支持三项真实内容，就减少项目数量，不得编造内容凑数。

## 提取信息结构

创建紧凑结构：包含标题、可选的一行说明，以及来源能够支持的 3–8 个项目。根据 [dsl-guide.md](references/dsl-guide.md) 和 [antv-dsl.md](references/antv-dsl.md) 选择模板并构造 DSL。只自动生成 [template-registry.json](assets/template-registry.json) 中标记为 `generate` 的模板；使用其他模板前必须先核对其字段约定。

将 DSL 写入目标 SVG 同目录下的 UTF-8 文件，使用相同的基本文件名和 `.dsl` 扩展名。文件内容不要包在 Markdown 代码围栏中。

## 渲染

确定本 skill 的目录，然后运行：

```text
node <skill-dir>/scripts/render-svg.mjs --input <input.dsl> --output <output.svg>
```

可选参数：

- `--width <pixels>`：默认值为 `760`。
- `--height <pixels>`：默认省略，由内容自动决定高度。
- `--padding <pixels>`：默认值为 `8`。
- `--background <css-color>`：在 `preview` 主题中默认值为 `#F8FCFF`。
- `--theme <preview|light|dark|hand-drawn|lingxi-light>`：默认值为 `preview`。

`preview` 的默认设置与灵犀评审预览一致：信息图内边距 8px、背景色 `#F8FCFF`、SVG 圆角 8px、隐藏溢出，并自动计算内容高度。

渲染器已打包在 `scripts/runtime/` 下；不要从用户当前仓库导入代码或安装依赖。渲染失败时，不得改为手工构造 SVG；应修正 DSL，或报告渲染器诊断信息。

## 验证与交付

遵循 [quality-checks.md](references/quality-checks.md)。至少确认：

1. 渲染命令成功退出；
2. SVG 包含根 `<svg>` 元素，以及 `viewBox` 或尺寸属性；
3. SVG 中不存在 `NaN`、`undefined`、未解析占位符、远程图标 URL，或找不到对应本地符号的 `<use>` 引用；
4. 可见文字忠实于所选内容来源。

在问题模式下，返回简洁的答案摘要和渲染后的信息图。在文本转换模式下，只返回渲染后的信息图，不另行回答主题内容。始终提供 SVG 和 DSL 两个文件的链接；客户端支持本地 SVG 预览时，内联展示 SVG。

## 移植与维护

本目录遵循 Agent Skills 的 `SKILL.md` 结构，并要求 Node.js 20 或更高版本。为 Codex、Claude Code、Cursor、Qoder 或其他兼容代理安装时，阅读 [installation.md](references/installation.md)。仅在新增或修改渲染器模板时，阅读 [template-maintenance.md](references/template-maintenance.md)。
## Agent 引用与环境

不同 Agent 的安装位置、调用方式、Node.js 要求和 ZIP 移植注意事项见 [agent-usage.md](references/agent-usage.md)。
