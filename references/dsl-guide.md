# 灵犀信息图 DSL 指南

## 通用规则

- 文件首行必须是 `infographic <template-name>`。
- 使用两个空格缩进。
- 依次使用 `data`、`title`、可选的 `desc` 和 `items`。
- 保留来源语言；除非用户要求，否则不要翻译专有名词。
- 优先使用 3–8 个项目，但绝不要为凑够三项而编造填充内容。
- 使用普通单行文本值；将值中的换行替换为空格。
- 值中避免使用 Markdown、HTML、制表符，以及未转义的结构前缀。

## 模板选择

本指南记录本地定制模板；AntV 原生模板及其数据字段见 [antv-dsl.md](antv-dsl.md)。所有允许自动生成的模板都必须在 [template-registry.json](../assets/template-registry.json) 中标记为 `generate`。标记为 `render-only` 的模板只用于兼容已有原始 DSL；在字段约定完成文档化且生成状态改为 `generate` 之前，不要自动选择这些模板。

### `list-row-time-metric`

适用于时间线、里程碑、进度、有日期的事件或多个数值指标。

```text
infographic list-row-time-metric
data
  title 2026年Q3产品计划
  desc 四个关键里程碑
  items
    - label 需求评审
      value 100%
      time 2026-07-15
      icon major_meeting
    - label 原型设计
      value 75%
      time 2026-08-01
      icon research_view
```

字段说明：

- `label`：完整短语，建议不超过 20 个汉字或 45 个拉丁字符。
- `value`：数字、百分比、带单位的数额或简短状态，建议不超过 12 个字符。
- `time`：保留来源中的时间粒度；不要自行补造年、月或日。
- `icon`：可选，但建议填写。

### `list-column-simple-text-list`

适用于解释、摘要、特性、原因、没有关键日期的步骤、建议或风险。

```text
infographic list-column-simple-text-list
data
  title 产品核心优势
  desc 四项关键能力
  items
    - label 高性能
      desc 响应时间小于100ms，支持高并发
      icon bullish_view
    - label 安全可靠
      desc 数据加密传输，通过合规认证
      icon security_defense
```

字段说明：

- `label`：精简标题，建议不超过 10 个汉字或 28 个拉丁字符。
- `desc`：一句清晰的补充说明，建议不超过 32 个汉字或 80 个拉丁字符。
- `icon`：可选，但建议填写。

## 图标目录

使用语义最接近的 ID。自带渲染器会把未知值解析为确定性的本地后备图标，但使用已知 ID 能更准确地表达含义。

| 含义 | ID |
| --- | --- |
| 政策与监管 | `policy_support`, `policy_change`, `regulatory_update`, `major_meeting` |
| 经济与复苏 | `fiscal_stimulus`, `monetary_easing`, `cycle_recovery` |
| 资金与市场 | `capital_inflow`, `capital_outflow`, `main_capital`, `market_watch`, `market_divergence`, `volume_surge` |
| 研究与机会 | `research_view`, `investment_opportunity`, `investment_plan`, `institutional_rating`, `bullish_view` |
| 业绩表现 | `earnings_growth`, `financial_report`, `earnings_decline` |
| 风险与安全 | `risk_warning`, `negative_factor`, `high_valuation`, `regulatory_risk`, `security_defense` |
| 通用 | `default` |

## 信息结构提取

1. 从明确标题或核心结论中提炼标题。
2. 使用 `desc` 说明范围或背景，不要重复标题。
3. 按语义作用拆分内容，而不是按句子边界机械拆分。
4. 合并重复证据；不同日期或指标应分别保留。
5. 保留单位、正负方向、不确定性和来源归属。
6. 当来源混合了零散或不可直接比较的数字时，优先使用文本列表模板。
