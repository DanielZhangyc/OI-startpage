import { describe, it, expect, afterEach } from 'vitest';
import { mount, unmount } from 'svelte';
import App from '../src/App.svelte';

describe('App', () => {
  let target: HTMLElement;

  afterEach(() => {
    document.body.innerHTML = '';
  });

  it('mounts without throwing and renders the command bar and widgets', () => {
    target = document.createElement('div');
    document.body.appendChild(target);

    const app = mount(App, { target });

    expect(target.querySelector('.command-bar__input')).toBeTruthy();
    expect(target.textContent).toContain('bookmarks.sh');
    expect(target.textContent).toContain('contests.out');
    expect(target.textContent).toContain('todo.txt');

    unmount(app);
  });
});
