# AntV 原生信息图 DSL

本文件补充 `@antv/infographic` 原生模板的生成规则。模板清单已与当前项目依赖的运行时注册表核对：官方文档列出的 65 个模板全部存在于当前版本注册表（共 276 个原生模板）。

## 语言规则

- DSL 中的 `title`、`desc`、`label`、`value` 等可见文案必须沿用用户输入语言。
- 用户输入中文时不要自动翻译成英文；用户输入英文时不要自动翻译成中文。
- 模板名、字段名、图标 ID 和主题参数保持 AntV 规定的英文标识。

## 通用语法

- 第一行必须是 `infographic <template-name>`。
- 使用 `data` 和可选的 `theme` 块；块内统一使用两个空格缩进。
- 键值之间使用一个空格；对象数组使用 `-` 作为条目前缀。
- `data` 只放一个与模板匹配的主数据字段，不要同时混用 `lists`、`sequences`、`compares`、`values`、`root`、`nodes`、`items`。
- `value` 优先使用纯数值；单位放入 `label` 或 `desc`。
- `icon` 可使用精确 ID，也可使用语义短语，例如 `shield check`、`chart line`、`rocket launch`。多个关键词用空格分隔，不要写成 `rocket-launch`。
- 列表、步骤、节点和对比项默认补充 `icon`；只有纯图表数据点或用户明确要求极简文本版时才省略。
- `theme.palette` 使用裸颜色值，例如 `palette #4f46e5 #06b6d4 #10b981`，不要加引号或逗号。
- `theme.base.text.font-family` 可用于指定字体族；字体名称必须保持原样，不要擅自替换。
- `theme.stylize` 可使用 `rough`、`pattern`、`linear-gradient` 或 `radial-gradient`；只在内容确实需要手绘、纹理或渐变表达时启用。
- DSL 文件必须是纯文本，不要包在 Markdown 代码围栏中；当前 skill 会将其写入 `.dsl` 文件并渲染为 SVG。

## 主数据字段选择

| 模板类别 | 主数据字段 | 结构要点 |
| --- | --- | --- |
| `list-*` | `lists` | 每项通常包含 `label`，可选 `value`、`desc`、`icon` |
| `sequence-*` | `sequences` | 每项通常包含 `label`、`icon`；可选 `desc`、`value`；顺序用 `order asc\|desc` |
| `sequence-interaction-*` | `sequences` + `relations` | 泳道用 `label`，节点写在 `children`，节点应有 `label`、`id`、`step`；关系单独写在 `relations` |
| `compare-binary-*`、`compare-hierarchy-left-right-*` | `compares` | 第一层且只能有两个根节点；每个根节点用 `children` 放对比项 |
| `compare-swot`、`compare-quadrant-*` | `compares` | SWOT 可有多个根节点；象限直接放四个根节点 |
| `hierarchy-structure` | `items` | 使用条目层级表达结构 |
| `hierarchy-tree-*`、`hierarchy-mindmap-*` | `root` | 单一根节点，通过 `children` 递归嵌套 |
| `relation-*` | `nodes` + `relations` | 节点通常有 `label`，关系使用 `A - 关系文字 -> B` |
| `chart-*` | `values` | 单条有序数值序列，每项使用 `label` 和 `value` |

### 结构约束

- `sequence-interaction-*` 的通道使用 `sequences`，通道内的节点放在 `children`；节点关系必须另写 `relations`，不要把关系文本塞进 `children`。
- `compare-binary-*` 与 `compare-hierarchy-left-right-*` 只生成两个根节点；两侧的具体比较项放在各自的 `children`。
- `compare-swot` 允许多个根节点；`compare-quadrant-*` 应直接提供四个象限根节点。
- `hierarchy-tree-*` 与 `hierarchy-mindmap-*` 使用单一 `root`，其下通过 `children` 递归；不要同时提供 `root` 和平铺的 `items`。
- `relation-*` 的 `nodes` 中应提供稳定的 `id`，`relations` 两端应引用这些 `id`；若使用节点标签，标签必须唯一。

## 模板选择

- 严格顺序、步骤推进、阶段演进：`sequence-*`
- 多角色或多系统交互：`sequence-interaction-*`
- 并列要点：`list-row-*`、`list-column-*`、`list-grid-*`
- 双方或前后对比：`compare-binary-*`
- SWOT：`compare-swot`
- 象限：`compare-quadrant-*`
- 层级树：`hierarchy-tree-*`
- 思维导图：`hierarchy-mindmap-*`
- 趋势或单组数值：`chart-line-plain-text`、`chart-bar-plain-text`、`chart-column-simple`
- 饼图或词频：`chart-pie-*`、`chart-wordcloud`
- 节点关系或流程依赖：`relation-*`

## 当前版本可自动生成的原生模板

以下模板均已通过“官方文档清单 ∩ 当前运行时注册表”检查，并在 `template-registry.json` 中登记为 `generate`。

### 图表

`chart-bar-plain-text`、`chart-column-simple`、`chart-line-plain-text`、`chart-pie-compact-card`、`chart-pie-donut-pill-badge`、`chart-pie-donut-plain-text`、`chart-pie-plain-text`、`chart-wordcloud`

### 对比

`compare-binary-horizontal-badge-card-arrow`、`compare-binary-horizontal-simple-fold`、`compare-binary-horizontal-underline-text-vs`、`compare-hierarchy-left-right-circle-node-pill-badge`、`compare-quadrant-quarter-circular`、`compare-quadrant-quarter-simple-card`、`compare-swot`

### 层级

`hierarchy-mindmap-branch-gradient-capsule-item`、`hierarchy-mindmap-level-gradient-compact-card`、`hierarchy-structure`、`hierarchy-tree-curved-line-rounded-rect-node`、`hierarchy-tree-tech-style-badge-card`、`hierarchy-tree-tech-style-capsule-item`

### 列表

`list-column-done-list`、`list-column-simple-vertical-arrow`、`list-column-vertical-icon-arrow`、`list-grid-badge-card`、`list-grid-candy-card-lite`、`list-grid-ribbon-card`、`list-row-horizontal-icon-arrow`、`list-sector-plain-text`、`list-waterfall-badge-card`、`list-waterfall-compact-card`、`list-zigzag-down-compact-card`、`list-zigzag-down-simple`、`list-zigzag-up-compact-card`、`list-zigzag-up-simple`

### 关系

`relation-dagre-flow-tb-animated-badge-card`、`relation-dagre-flow-tb-animated-simple-circle-node`、`relation-dagre-flow-tb-badge-card`、`relation-dagre-flow-tb-simple-circle-node`

### 流程与时间线

`sequence-ascending-stairs-3d-underline-text`、`sequence-ascending-steps`、`sequence-circular-simple`、`sequence-color-snake-steps-horizontal-icon-line`、`sequence-cylinders-3d-simple`、`sequence-filter-mesh-simple`、`sequence-funnel-simple`、`sequence-horizontal-zigzag-underline-text`、`sequence-mountain-underline-text`、`sequence-pyramid-simple`、`sequence-roadmap-vertical-plain-text`、`sequence-roadmap-vertical-simple`、`sequence-snake-steps-compact-card`、`sequence-snake-steps-simple`、`sequence-snake-steps-underline-text`、`sequence-stairs-front-compact-card`、`sequence-stairs-front-pill-badge`、`sequence-timeline-rounded-rect-node`、`sequence-timeline-simple`、`sequence-zigzag-pucks-3d-simple`、`sequence-zigzag-steps-underline-text`

### 交互流程

`sequence-interaction-default-badge-card`、`sequence-interaction-default-animated-badge-card`、`sequence-interaction-default-compact-card`、`sequence-interaction-default-capsule-item`、`sequence-interaction-default-rounded-rect-node`

## 正向示例

### 列表

```text
infographic list-grid-badge-card
data
  title 功能亮点
  lists
    - label 高性能
      desc 支持高并发处理
      icon zap
    - label 安全可靠
      desc 数据加密传输
      icon shield check
```

### 流程

```text
infographic sequence-ascending-steps
data
  title 发布流程
  sequences
    - label 需求确认
      icon clipboard check
    - label 开发实现
      icon code
    - label 发布上线
      icon rocket launch
  order asc
```

### 交互流程

```text
infographic sequence-interaction-default-badge-card
data
  title 登录校验流程
  sequences
    - label 用户
      icon user
      children
        - label 发起登录
          id user-login
          step 0
          icon login
    - label 服务端
      icon server
      children
        - label 校验凭证
          id server-verify
          step 1
          icon shield check
  relations
    user-login - 提交账号密码 -> server-verify
```

### 对比

```text
infographic compare-swot
data
  title 产品 SWOT
  compares
    - label 优势
      icon trophy
      children
        - label 品牌认知高
          icon star
    - label 劣势
      icon alert circle
      children
        - label 成本压力大
          icon wallet
```

### 层级

```text
infographic hierarchy-tree-curved-line-rounded-rect-node
data
  title 组织结构
  root
    label 公司
    icon building
    children
      - label 产品部
        icon package
      - label 技术部
        icon code
```

### 图表

```text
infographic chart-line-plain-text
data
  title 准确率变化
  values
    - label 第1周
      value 86.5
    - label 第2周
      value 89.1
    - label 第3周
      value 91.2
theme
  palette #4f46e5 #db2777 #14b8a6
```

### 关系

```text
infographic relation-dagre-flow-tb-simple-circle-node
data
  title 系统关系
  nodes
    - label API
      icon server
    - id db
      label 数据库
      icon database
  relations
    API - 读写 -> db
```

## 生成与交付边界

- 只从已核对并标记为 `generate` 的模板中选择。
- 如果模板字段不确定，优先换用字段约定更清晰的模板，不要猜测复杂结构。
- 生成的 DSL 写入 `.dsl` 文件后，再由当前 skill 的渲染器生成 SVG。
- 最终回复仍遵循当前 skill：提供答案摘要（问题模式）、SVG 预览、SVG 链接、DSL 链接和研究来源；不要照搬官方 skill 的“只输出一个代码块”要求。
