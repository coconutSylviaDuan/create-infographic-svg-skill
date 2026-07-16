# 不同 Agent 的引用方式与环境要求

本 skill 必须以完整目录形式安装。不要只复制 `SKILL.md`，因为渲染器、模板注册表、示例 DSL 和运行时 bundle 都在同一个目录中。

## 目录结构

```text
create-infographic-svg/
├── SKILL.md
├── agents/openai.yaml
├── scripts/render-svg.mjs
├── scripts/self-test.mjs
├── scripts/runtime/renderer.bundle.cjs
├── assets/template-registry.json
└── references/
```

## Agent 引用位置

| Agent | 项目级目录 | 用户级目录 | 推荐触发方式 |
| --- | --- | --- | --- |
| Codex | `.agents/skills/create-infographic-svg/` | `~/.codex/skills/create-infographic-svg/` | `$create-infographic-svg` 或自然语言请求 |
| Claude Code | `.claude/skills/create-infographic-svg/` | `~/.claude/skills/create-infographic-svg/` | 使用 skill 名称或自然语言请求 |
| Cursor | `.cursor/skills/create-infographic-svg/` 或 `.agents/skills/create-infographic-svg/` | `~/.cursor/skills/create-infographic-svg/` | 在 Agent 对话中引用 skill 名称 |
| Qoder CLI | `.qoder/skills/create-infographic-svg/` | `~/.qoder/skills/create-infographic-svg/` | 使用 skill 名称或自然语言请求 |

项目级安装适合团队仓库，用户级安装适合跨项目复用。若同时存在两份，建议只保留一份明确的版本，避免 Agent 读取到不同版本。

## 运行环境

- Node.js 20 或更高版本：用于执行内置 SVG 渲染器。
- UTF-8 文件系统：DSL、中文文本和 SVG 文件都应以 UTF-8 保存。
- 文件系统写权限：Agent 需要写入 `.dsl` 和 `.svg` 文件；直接调用渲染器时还需要写入指定输出目录。
- 可执行子进程：Agent 需要能够运行 `node` 命令。
- 渲染阶段不要求安装 npm/pnpm 依赖；`scripts/runtime/renderer.bundle.cjs` 已包含运行时。
- 生成实时数据时，Agent 可能需要联网检索资料；仅渲染已有 DSL 时不需要联网。
- 查看 SVG 只需要支持 SVG 的浏览器或桌面预览器，不要求安装前端开发环境。

检查 Node.js：

```bash
node --version
```

## 在不同 Agent 中使用

### Codex

将目录放入项目的 `.agents/skills/` 后，重新开启会话，然后输入：

```text
$create-infographic-svg 请把这段内容制作成信息图：……
```

### 不支持 `$skill-name` 语法的 Agent

直接告诉 Agent 读取 skill 文件，并要求遵循其中的流程：

```text
请使用 /path/to/create-infographic-svg/SKILL.md，
将下面内容生成 DSL，并调用该目录下的 scripts/render-svg.mjs 输出 SVG：……
```

### 直接调用渲染器

任何能运行 Node.js 的 Agent 都可以绕过 skill 自动编排，直接执行：

```bash
node <skill-dir>/scripts/render-svg.mjs \
  --input <input.dsl> \
  --output <output.svg>
```

必须传入完整 skill 目录中的 `scripts/runtime/renderer.bundle.cjs`；不要改为从当前项目临时导入 AntV 依赖。

## 安装后的验证

```bash
node <skill-dir>/scripts/self-test.mjs
```

成功时会输出两个临时 SVG 路径。维护 skill 时可额外运行：

```bash
python <skill-creator>/scripts/quick_validate.py <skill-dir>
```

