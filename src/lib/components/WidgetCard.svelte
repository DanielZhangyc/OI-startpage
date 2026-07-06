<script lang="ts">
  import type { Snippet } from 'svelte';

  interface Props {
    /** 标题栏路径风格文案，如 "~/bookmarks.sh" */
    path: string;
    /** 标题栏右侧图标（简单文本/emoji 占位，避免引入图标库） */
    icon?: string;
    /** grid 横向跨列数，配合 WidgetGrid 的 grid-template-columns 使用 */
    span?: number;
    onExpand?: () => void;
    children?: Snippet;
  }

  const { path, icon, span = 1, onExpand, children }: Props = $props();
</script>

<section class="widget-card" style:grid-column={`span ${span}`}>
  <header class="widget-card__titlebar">
    <span class="widget-card__path">{path}</span>
    {#if icon}
      <button type="button" class="widget-card__icon" aria-label="expand" onclick={onExpand}
        >{icon}</button
      >
    {/if}
  </header>
  <div class="widget-card__body">
    {@render children?.()}
  </div>
</section>

<style>
  .widget-card {
    display: flex;
    flex-direction: column;
    background: var(--color-bg);
    border: 1px solid var(--color-border);
  }

  .widget-card__titlebar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0.5rem 0.75rem;
    background: var(--color-bg-alt);
    border-bottom: 1px solid var(--color-border);
  }

  .widget-card__path {
    color: var(--color-fg-subtle);
    font-size: 0.85rem;
  }

  .widget-card__icon {
    background: none;
    border: none;
    cursor: pointer;
    color: var(--color-fg-subtle);
    padding: 0;
    line-height: 1;
  }

  .widget-card__icon:hover {
    color: var(--color-accent);
  }

  .widget-card__body {
    padding: 0.75rem;
    flex: 1;
    overflow: auto;
  }
</style>
