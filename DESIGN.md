# DESIGN.md

设计规范文档，重点是配色方案的可自定义机制与 base16 生态适配。

## 视觉语言

仿 TUI/终端界面：等宽字体、扁平色块、路径风格的标题栏（`~/bookmarks.sh`、`~/contests.out`）、`[key]` 风格的按键提示、状态栏常驻底部。参考设计稿"ONE DARK TUI"（见项目简介中的截图）：顶部时钟 + 标题 + 图标按钮栏，命令输入框（`search / open / contest / todo`），下方多列卡片网格，底部状态栏。

## Base16 配色系统

### 为什么是 base16

Base16（https://github.com/chriskempson/base16）是一个成熟的终端/编辑器配色规范：每个主题固定提供 **16 个色槽**（`base00`–`base0F`），每个色槽有约定俗成的语义角色。生态里已有数百种现成方案（Gruvbox、Nord、Solarized、Dracula、One Dark 等的 base16 移植版），只要遵循这个形状，用户就可以直接把任意 base16 scheme JSON 粘贴进来使用，不需要为每个主题写专门的适配代码。

### 16 个色槽的角色约定

| 色槽   | 角色                                        |
| ------ | ------------------------------------------- |
| base00 | 默认背景                                    |
| base01 | 次级背景（状态栏、行号栏等）                |
| base02 | 选中/高亮背景                               |
| base03 | 注释、弱化文字                              |
| base04 | 次级前景（暗色文字）                        |
| base05 | 默认前景（正文）                            |
| base06 | 更亮的前景                                  |
| base07 | 最亮的前景/次级背景（浅色主题下常反转使用） |
| base08 | 红：变量/错误/删除                          |
| base09 | 橙：整数/常量                               |
| base0A | 黄：类名/警告/搜索高亮背景                  |
| base0B | 绿：字符串/成功                             |
| base0C | 青：转义符/正则/信息提示                    |
| base0D | 蓝：函数名/链接/强调色                      |
| base0E | 紫：关键字/焦点态                           |
| base0F | 棕：已弃用/特殊场景                         |

### 三层映射：色槽 → 语义别名 → 组件样式

```
base00..base0F (原始色值)
        │  applyTheme() 写入 :root 的 CSS 自定义属性
        ▼
--color-bg / --color-fg / --color-accent / --color-success / ... (语义别名，定义在 src/styles/tokens.css)
        │  组件样式只消费这一层
        ▼
WidgetCard / TopBar / ... 的 <style> 块
```

**规则：组件样式禁止直接使用 `var(--base0X)` 或硬编码十六进制颜色。** 必须通过 `tokens.css` 里定义的语义别名。这样做的好处：

1. 未来想调整"哪个色槽对应错误色"这类映射关系时，只改 `tokens.css` 一处，不用逐个改组件。
2. 组件代码本身与具体配色方案解耦，天然支持任意 base16 scheme。

当前语义别名映射（`src/styles/tokens.css`）：

| 语义别名               | 色槽   | 用途                                     |
| ---------------------- | ------ | ---------------------------------------- |
| `--color-bg`           | base00 | 主背景                                   |
| `--color-bg-alt`       | base01 | 卡片标题栏、状态栏等次级背景             |
| `--color-bg-selection` | base02 | 文本选中背景                             |
| `--color-border`       | base02 | 分隔线/边框                              |
| `--color-fg`           | base05 | 正文文字                                 |
| `--color-fg-muted`     | base03 | 注释风格的弱化文字                       |
| `--color-fg-subtle`    | base04 | 次级文字（标题栏路径、meta 信息）        |
| `--color-fg-strong`    | base06 | 强调文字（如命令输入框背景反色时的文字） |
| `--color-error`        | base08 | 错误/紧急倒计时                          |
| `--color-warning`      | base0A | 警告/未完成状态                          |
| `--color-success`      | base0B | 成功/已完成状态                          |
| `--color-info`         | base0C | 信息提示                                 |
| `--color-accent`       | base0D | 主强调色（链接、当前主题名、图表主色）   |
| `--color-keyword`      | base0E | 次强调色（焦点态）                       |
| `--color-deprecated`   | base0F | 弃用/低优先级                            |
| `--color-constant`     | base09 | 常量类展示                               |

### 运行时换肤机制

`src/lib/theme/base16.ts` 的 `applyTheme(scheme, target)`：把 scheme 里的 16 个色值逐一写入目标元素（默认 `document.documentElement`）的 `style`，即 `--base00` ... `--base0F` 这 16 个 CSS 自定义属性。因为 `tokens.css` 里的语义别名都是 `var(--baseXX)` 的引用，浏览器会自动级联更新，**无需重新渲染组件树、无需重新构建**，切换主题就是替换这 16 个变量。

`src/lib/stores/theme.ts` 是这套机制的 Svelte 封装：

- 维护当前 scheme 的 store，`init()` 时从 `storage`（见 AGENTS.md 的存储层）读取上次选择并应用。
- `setScheme(scheme)` / `cycleNext()` 切换并持久化。
- `TopBar.svelte` 的 palette 图标当前绑定 `cycleNext()`，在内置方案间循环，作为"运行时可换肤"能力的最小验证。

### 内置方案

`src/lib/theme/schemes/`：`one-dark`（对应设计稿默认主题）、`gruvbox-dark`、`nord`、`solarized-light`。覆盖深色/浅色各至少一种，用于验证语义映射在不同明暗基调下都不出现对比度问题。

### 新增/自定义方案

按 `Base16Scheme` 接口（`scheme`、可选 `author`、`base00`–`base0F` 十六进制字符串，不含 `#`）新建一个 `.ts` 文件放入 `schemes/`，在 `schemes/index.ts` 的 `builtinSchemes` 里注册即可。由于形状与社区 base16 scheme 规范一致，理论上可以直接搬运任意现成的 base16 主题 YAML/JSON（手动转换字段名）。

### 未来扩展点（不在当前实现范围，见 AGENTS.md Roadmap）

- 设置页里的实时调色板编辑器：对应设计稿右上角 palette 图标点开后的完整交互（16 个色块可点击取色，实时预览）。
- 导入/导出自定义 scheme（粘贴 base16 YAML 直接解析）。
- 对比度自检：新增/编辑 scheme 时提示 `--color-fg` 与 `--color-bg` 的对比度是否达到可读性阈值。

## 字体

默认系统等宽字体栈：`ui-monospace, "JetBrains Mono", "Fira Code", "Cascadia Code", Menlo, Consolas, monospace`（`--font-mono`，定义在 `tokens.css`）。不内置字体文件，保证首屏无需等待字体下载。字体族/字号作为未来设置项的预留扩展点。

## 模块（Widget）设计规范

- 统一外壳 `WidgetCard.svelte`：标题栏为 `~/xxx.ext` 风格路径 + 右上角单个功能图标，内容区可滚动。
- 模块尺寸：通过 `WidgetCard` 的 `span` prop 控制在 `WidgetGrid` 的 4 列网格中横跨的列数（如 `Contests` 用 `span={2}`），对应"可自定义各模块大小"的静态实现；未来的用户可调整版本见 Roadmap。
- 点击展开：`WidgetCard` 预留 `onExpand` 回调（标题栏图标点击触发），当前模块以图标本身承载主要交互（如 palette 循环主题），后续需要"点击展开详情"的模块可接入该回调弹出详情视图。
- 性能约束：模块内部的高频更新（时钟、倒计时）节流到秒级或更低频率的 `setInterval`，避免逐帧重排；组件卸载时清理定时器（`$effect` 返回清理函数）。
