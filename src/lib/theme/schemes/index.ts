import { oneDark } from './one-dark';
import { gruvboxDark } from './gruvbox-dark';
import { nord } from './nord';
import { solarizedLight } from './solarized-light';
import type { Base16Scheme } from '../base16';

/** 内置 base16 方案列表，顺序即 palette 图标循环切换的顺序。 */
export const builtinSchemes: Base16Scheme[] = [oneDark, gruvboxDark, nord, solarizedLight];

export { oneDark, gruvboxDark, nord, solarizedLight };
