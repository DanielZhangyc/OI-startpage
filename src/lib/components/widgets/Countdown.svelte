<script lang="ts">
  import { settings } from '../../stores/settings';
  import { diffDuration } from '../../utils/time';

  let now = $state(new Date());

  $effect(() => {
    const interval = setInterval(() => {
      now = new Date();
    }, 60_000);
    return () => clearInterval(interval);
  });

  const days = $derived(diffDuration(new Date($settings.countdownTarget), now).days);
</script>

<section class="countdown">
  <div class="countdown__left">
    <span class="countdown__label">TARGET LOCK</span>
    <div class="countdown__value">
      <strong>{days}</strong> days
    </div>
    <span class="countdown__target">to {$settings.countdownLabel}</span>
  </div>
  <div class="countdown__divider"></div>
  <div class="countdown__right">
    <em>{$settings.signature}</em>
  </div>
</section>

<style>
  .countdown {
    display: flex;
    align-items: center;
    background: var(--color-bg-alt);
    border-left: 4px solid var(--color-accent);
    margin: 0 1.25rem 1.25rem;
    padding: 1.5rem 2rem;
  }

  .countdown__left {
    flex: 1;
    text-align: center;
  }

  .countdown__label {
    display: block;
    color: var(--color-fg-subtle);
    font-size: 0.8rem;
    letter-spacing: 0.1em;
    margin-bottom: 0.5rem;
  }

  .countdown__value {
    font-size: 2.5rem;
  }

  .countdown__value strong {
    color: var(--color-accent);
  }

  .countdown__target {
    color: var(--color-fg-subtle);
  }

  .countdown__divider {
    width: 1px;
    align-self: stretch;
    background: var(--color-border);
    margin: 0 2rem;
  }

  .countdown__right {
    flex: 1;
    text-align: center;
    color: var(--color-fg-subtle);
  }
</style>
