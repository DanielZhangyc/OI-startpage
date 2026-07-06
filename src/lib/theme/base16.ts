/**
 * Base16 主题引擎。
 *
 * 遵循社区通用的 base16 scheme 形状（https://github.com/chriskempson/base16
 * 的 styling guidelines）：16 个色槽 base00–base0F，各有约定俗成的语义角色。
 * 任何符合该形状的 JSON（生态中有数百种现成方案）都可以直接作为 scheme 使用，
 * 无需改动本文件。
 */

export interface Base16Scheme {
  /** 方案名称，如 "One Dark" */
  scheme: string;
  /** 作者信息，可选 */
  author?: string;
  /** 16 个色槽的十六进制色值（不含 #），键名固定为 base00..base0F */
  base00: string;
  base01: string;
  base02: string;
  base03: string;
  base04: string;
  base05: string;
  base06: string;
  base07: string;
  base08: string;
  base09: string;
  base0A: string;
  base0B: string;
  base0C: string;
  base0D: string;
  base0E: string;
  base0F: string;
}

const BASE16_SLOTS = [
  'base00',
  'base01',
  'base02',
  'base03',
  'base04',
  'base05',
  'base06',
  'base07',
  'base08',
  'base09',
  'base0A',
  'base0B',
  'base0C',
  'base0D',
  'base0E',
  'base0F',
] as const;

/**
 * 把一个 base16 scheme 的 16 个色值写入 :root 的 CSS 自定义属性。
 * 组件样式只应消费 tokens.css 里派生出的语义别名（--color-bg 等），
 * 不要直接引用 --base0X —— 这样未来调整语义映射时无需改动组件代码。
 */
export function applyTheme(
  scheme: Base16Scheme,
  target: HTMLElement = document.documentElement,
): void {
  for (const slot of BASE16_SLOTS) {
    target.style.setProperty(`--${slot}`, `#${scheme[slot]}`);
  }
  target.dataset.theme = scheme.scheme;
}
