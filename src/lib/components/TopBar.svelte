<script lang="ts">
  import { formatClock } from '../utils/time';
  import { theme } from '../stores/theme';

  let now = $state(new Date());

  $effect(() => {
    const interval = setInterval(() => {
      now = new Date();
    }, 1000);
    return () => clearInterval(interval);
  });
</script>

<header class="topbar">
  <span class="topbar__clock">{formatClock(now)}</span>
  <span class="topbar__title">{$theme.scheme.toUpperCase()}</span>
  <nav class="topbar__actions">
    <button type="button" aria-label="clock" title="clock">⏱</button>
    <button type="button" aria-label="calendar" title="calendar">📅</button>
    <button
      type="button"
      aria-label="switch theme"
      title="switch theme"
      onclick={() => theme.cycleNext()}
    >
      🎨
    </button>
    <button type="button" aria-label="settings" title="settings">⚙</button>
  </nav>
</header>

<style>
  .topbar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0.75rem 1.25rem;
    background: var(--color-bg-alt);
    border-bottom: 1px solid var(--color-border);
  }

  .topbar__clock,
  .topbar__title {
    color: var(--color-fg-subtle);
    letter-spacing: 0.05em;
    font-size: 0.85rem;
  }

  .topbar__title {
    color: var(--color-fg);
  }

  .topbar__actions {
    display: flex;
    gap: 0.75rem;
  }

  .topbar__actions button {
    background: none;
    border: none;
    cursor: pointer;
    font-size: 1rem;
    color: var(--color-fg-subtle);
  }

  .topbar__actions button:hover {
    color: var(--color-accent);
  }
</style>
