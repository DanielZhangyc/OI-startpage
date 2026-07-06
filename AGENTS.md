# AGENTS.md

面向在本仓库工作的 AI 编码助手（以及人类协作者）的速览文档。

## 项目定位

`OI-startpage` 是一个仿 TUI/终端风格的 Chrome 新标签页扩展，面向 OI/竞赛编程练习者：搜索栏、书签导航、近期比赛倒计时、rating 曲线、学习计划进度、TODO、自定义签名与倒数日。核心诉求：**高度可自定义**（尤其是配色，需适配 base16 生态）、**低内存占用**（新标签页每天打开几十次，常驻内存和首屏速度比功能丰富度更重要）。

## 技术栈

| 层          | 选择                                                                                                 | 备注                                          |
| ----------- | ---------------------------------------------------------------------------------------------------- | --------------------------------------------- |
| UI 框架     | Svelte 5（runes：`$state`/`$derived`/`$effect`/`$props`）                                            | 编译期消除框架开销，无虚拟 DOM                |
| 语言        | TypeScript（`strict: true`）                                                                         |                                               |
| 构建        | Vite                                                                                                 | 多入口纯静态站点，无 CRXJS 等扩展专用打包插件 |
| 扩展打包    | `public/manifest.json` 原样拷贝到 `dist/`，`chrome_url_overrides.newtab` 指向构建后的 `index.html`   |                                               |
| 状态持久化  | `src/lib/storage/index.ts`：`chrome.storage.local`，非扩展环境（`npm run dev`）降级到 `localStorage` |                                               |
| 样式        | 原生 CSS + CSS 自定义属性，无 CSS 框架/UI 库                                                         | 见 `DESIGN.md` 的主题分层                     |
| 图表        | 手写内联 SVG（`RatingTrend.svelte`），不引入图表库                                                   | 数据点少，第三方图表库开销不成比例            |
| 测试        | Vitest + jsdom                                                                                       |                                               |
| Lint/Format | ESLint(`typescript-eslint` + `eslint-plugin-svelte`) + Prettier(`prettier-plugin-svelte`)            |                                               |

**引入新依赖前**：先评估 bundle 体积和运行时内存影响；能用几十行手写代码解决的，不引入库。

## 目录结构

```
├── public/manifest.json           # MV3 manifest
├── index.html                     # newtab 入口
├── src/
│   ├── main.ts                    # Svelte 挂载点
│   ├── App.svelte                 # 顶层布局装配
│   ├── lib/
│   │   ├── components/            # TopBar / CommandBar / WidgetGrid / WidgetCard / StatusBar
│   │   │   └── widgets/           # 各功能模块（Bookmarks/Contests/RatingTrend/LearningPlan/Todo/Countdown）
│   │   ├── stores/                # Svelte store：theme.ts / settings.ts / widgets.ts
│   │   ├── theme/                 # base16.ts（引擎）+ schemes/（内置方案）
│   │   ├── storage/               # chrome.storage.local / localStorage 适配层
│   │   └── utils/time.ts          # 倒计时/相对时间格式化
│   └── styles/                    # tokens.css（变量层）+ global.css（reset/排版）
└── tests/                         # Vitest 单测
```

## 开发命令

```bash
npm install
npm run dev         # 本地预览（普通浏览器标签，storage 自动降级到 localStorage）
npm run build        # vite build + svelte-check，产物在 dist/
npm run preview      # 预览构建产物
npm run test         # vitest run
npm run lint          # eslint .
npm run format        # prettier --write .
npm run typecheck     # svelte-check
```

**验证扩展效果**：`npm run build` 后，Chrome 打开 `chrome://extensions`，开启开发者模式，"加载已解压的扩展程序" 选择 `dist/`，新开标签页确认效果。

## 编码约定

- **颜色**：组件样式只使用 `src/styles/tokens.css` 里定义的语义别名（`--color-bg`、`--color-accent` 等），**禁止**在组件里直接写十六进制颜色或直接引用 `--base0X`。原因见 `DESIGN.md`。
- **新增一个 widget**：在 `src/lib/components/widgets/` 下新建 `.svelte` 文件，用 `WidgetCard` 包裹，`path` prop 用 `~/xxx` 风格命名，在 `App.svelte` 的 `WidgetGrid` 里注册。需要持久化状态的，在 `src/lib/stores/` 加一个 store，走 `storage` 适配层。
- **新增一套 base16 scheme**：在 `src/lib/theme/schemes/` 下新建文件，实现 `Base16Scheme` 接口（16 个 base00–base0F 色值），在 `schemes/index.ts` 的 `builtinSchemes` 数组里注册。
- **Svelte 5 语法**：使用 runes（`$state`、`$derived`、`$effect`、`$props`），不使用 Svelte 4 的 `export let`/`$:` 语法。
- **时间相关计算**统一走 `src/lib/utils/time.ts`，不要在组件里重复实现日期差值逻辑。
- 遵循仓库根目录约定：无用的抽象/参数不要提前引入，mock 数据要在注释里标注"真实实现应对接 XXX"，方便后续替换。

## 性能预算

- 目标：`dist/` 总产物（不含 manifest）压缩前 < 300KB，运行时常驻内存明显低于同类 React/Vue 实现。
- 任何新增依赖必须能说明其对上述预算的影响。
- 避免非可视区域的高频定时器/重排；`setInterval` 类的更新节流到秒级或更低频率（见 `Countdown.svelte`/`TopBar.svelte` 的实现）。

## Roadmap（当前不在实现范围内）

- 真实的 Codeforces / AtCoder / Luogu 等平台 API 接入（比赛日历、rating history）
- 网格布局的拖拽调整（当前模块尺寸通过 `WidgetCard` 的 `span` prop 静态配置）
- 完整设置页，含实时调色板编辑器（对应设计稿右上角 palette 图标的完整交互、导入/导出自定义 base16 scheme）
- 真实浏览器 `chrome.bookmarks` API 集成（当前 `Bookmarks.svelte` 为 mock 数据）
- Service worker / 后台任务（如比赛提醒通知）
