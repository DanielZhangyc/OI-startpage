<script lang="ts">
  import type { Snippet } from 'svelte';

  const { children }: { children?: Snippet } = $props();
</script>

<div class="widget-grid">
  {@render children?.()}
</div>

<style>
  .widget-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 1rem;
    padding: 0 1.25rem 1.25rem;
  }

  @media (max-width: 900px) {
    .widget-grid {
      grid-template-columns: repeat(2, 1fr);
    }
  }

  @media (max-width: 560px) {
    .widget-grid {
      grid-template-columns: 1fr;
    }
  }
</style>
