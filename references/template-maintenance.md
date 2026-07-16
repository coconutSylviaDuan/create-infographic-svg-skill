# 模板维护

模板包含两个相互独立的维护层。

## 仅更新元数据

当自带渲染器已经包含模板实现时，采用此流程。

1. 在 `assets/template-registry.json` 中新增或编辑相应条目。
2. 只有在 `useFor`、`requiredItemFields` 和 `optionalItemFields` 都已写入文档后，才能把 `status` 设为 `generate`。
3. 在 `references/dsl-guide.md` 中添加简洁的 DSL 示例和字段限制。
4. 运行 `node scripts/self-test.mjs`。

此流程只修改少量文本字段，不需要重新构建渲染器包。运行 `node scripts/list-templates.mjs` 可查看实际生效的注册表。

## 更新渲染器实现

当新模板注册了新的 TypeScript/TSX 组件，或修改了布局代码、本地图标、DSL 规范化逻辑时，需要重新构建。在灵犀源代码仓库中运行：

```text
powershell -ExecutionPolicy Bypass -File tools/create-infographic-svg/rebuild-skill.ps1
```

该命令会重新构建自包含运行时、验证 skill、运行带图标检查的 SVG 测试、刷新已安装的 Codex 副本，并创建新的便携 ZIP。分发前应先更新注册表和 DSL 指南。
