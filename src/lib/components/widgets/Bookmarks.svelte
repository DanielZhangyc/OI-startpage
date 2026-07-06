<script lang="ts">
  import WidgetCard from '../WidgetCard.svelte';

  interface Bookmark {
    key: string;
    label: string;
    url: string;
  }

  // Mock 数据：真实实现应对接 chrome.bookmarks API 或用户自定义配置（见 AGENTS.md Roadmap）。
  const bookmarks: Bookmark[] = [
    { key: 'A', label: 'AtCoder', url: 'https://atcoder.jp' },
    { key: 'C', label: 'Codeforces', url: 'https://codeforces.com' },
    { key: 'L', label: 'Luogu', url: 'https://www.luogu.com.cn' },
    { key: 'V', label: 'VJudge', url: 'https://vjudge.net' },
    { key: 'N', label: 'Notes', url: '#' },
  ];
</script>

<WidgetCard path="~/bookmarks.sh" icon="📁">
  <p class="comment"># quick links</p>
  <ul class="bookmark-list">
    {#each bookmarks as bookmark (bookmark.key)}
      <li>
        <a href={bookmark.url}>
          <span class="bookmark-key">[{bookmark.key}]</span>
          {bookmark.label}
        </a>
      </li>
    {/each}
  </ul>
</WidgetCard>

<style>
  .comment {
    color: var(--color-fg-muted);
    margin: 0 0 0.5rem;
  }

  .bookmark-list {
    list-style: none;
    margin: 0;
    padding: 0;
  }

  .bookmark-list li {
    padding: 0.4rem 0;
    border-bottom: 1px solid var(--color-border);
  }

  .bookmark-list li:last-child {
    border-bottom: none;
  }

  .bookmark-list a {
    text-decoration: none;
    color: var(--color-fg);
  }

  .bookmark-list a:hover {
    color: var(--color-accent);
  }

  .bookmark-key {
    display: inline-block;
    min-width: 1.75rem;
    color: var(--color-info);
    border: 1px solid var(--color-info);
    text-align: center;
    margin-right: 0.5rem;
    font-size: 0.8rem;
  }
</style>
