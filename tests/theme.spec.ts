import { describe, it, expect, beforeEach } from 'vitest';
import { applyTheme } from '../src/lib/theme/base16';
import { oneDark, nord } from '../src/lib/theme/schemes';

describe('applyTheme', () => {
  let target: HTMLElement;

  beforeEach(() => {
    target = document.createElement('div');
  });

  it('writes all 16 base color slots as CSS custom properties', () => {
    applyTheme(oneDark, target);

    expect(target.style.getPropertyValue('--base00')).toBe(`#${oneDark.base00}`);
    expect(target.style.getPropertyValue('--base05')).toBe(`#${oneDark.base05}`);
    expect(target.style.getPropertyValue('--base0F')).toBe(`#${oneDark.base0F}`);
  });

  it('records the scheme name on the dataset for debugging/inspection', () => {
    applyTheme(oneDark, target);
    expect(target.dataset.theme).toBe('One Dark');
  });

  it('overwrites previous values when switching schemes', () => {
    applyTheme(oneDark, target);
    expect(target.style.getPropertyValue('--base00')).toBe(`#${oneDark.base00}`);

    applyTheme(nord, target);
    expect(target.style.getPropertyValue('--base00')).toBe(`#${nord.base00}`);
    expect(target.dataset.theme).toBe('Nord');
  });
});
