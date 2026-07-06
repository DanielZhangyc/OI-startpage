# OI Startpage

仿 TUI/终端风格的 Chrome 新标签页扩展，面向 OI/竞赛编程练习者。

搜索栏 · 书签导航 · 比赛倒计时 · rating 曲线 · 学习计划 · TODO · 自定义签名 · 倒数日，支持 base16 主题自定义、低内存占用。

## 快速开始

```bash
npm install
npm run dev
```

浏览器打开开发服务器地址即可预览（本地开发环境下数据持久化自动降级到 `localStorage`）。

## 构建为 Chrome 扩展

```bash
npm run build
```

Chrome 打开 `chrome://extensions` → 开启开发者模式 → 加载已解压的扩展程序 → 选择 `dist/` 目录 → 新开标签页查看效果。

## 文档

- [AGENTS.md](./AGENTS.md)：技术栈、目录结构、开发命令、编码约定、Roadmap
- [DESIGN.md](./DESIGN.md)：视觉设计规范，重点是 base16 配色系统的分层与可自定义机制

## 技术栈

Svelte 5 + TypeScript + Vite，无 UI 框架/图表库依赖，手写 CSS 变量驱动主题。详见 `AGENTS.md`。
