# 安装说明

本包是一个自包含的 Agent Skill。必须完整保留整个 `create-infographic-svg` 目录，其中引用的脚本、资源和自带渲染器缺一不可。代理使用的终端必须能够运行 Node.js 20 或更高版本。

## 项目级安装

将目录复制到以下任一位置：

| 代理 | 项目路径 |
| --- | --- |
| Codex | `.agents/skills/create-infographic-svg/` |
| Claude Code | `.claude/skills/create-infographic-svg/` |
| Cursor | `.cursor/skills/create-infographic-svg/` or `.agents/skills/create-infographic-svg/` |
| Qoder CLI | `.qoder/skills/create-infographic-svg/` |

## 用户级安装

| 代理 | 用户路径 |
| --- | --- |
| Codex | `~/.codex/skills/create-infographic-svg/` |
| Claude Code | `~/.claude/skills/create-infographic-svg/` |
| Cursor | `~/.cursor/skills/create-infographic-svg/` or `~/.agents/skills/create-infographic-svg/` |
| Qoder CLI | `~/.qoder/skills/create-infographic-svg/` |

在 PowerShell 中运行 `scripts/install.ps1 -Agent <name> -Scope <user|project>`，或在 Bash 中运行 `scripts/install.sh <name> <user|project>`。支持的名称包括 `codex`、`claude`、`cursor` 和 `qoder`。

安装后，新建代理会话；如果宿主支持热重载，也可以重新加载 skills。可通过名称调用本 skill，也可以直接用自然语言要求制作信息图 SVG。

不同 Agent 的完整引用位置、直接调用方式和环境检查见 [agent-usage.md](agent-usage.md)。
