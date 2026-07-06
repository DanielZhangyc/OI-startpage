<script lang="ts">
  import { settings } from '../stores/settings';
</script>

<footer class="status-bar">
  <div class="status-bar__left">
    <span>SYSTEM: ONLINE</span>
    <span class="status-bar__sep">|</span>
    <span>{$settings.signature}</span>
  </div>
  <div class="status-bar__right">
    <a href="https://github.com/DanielZhangyc/OI-startpage" target="_blank" rel="noreferrer"
      >GH-REPO</a
    >
  </div>
</footer>

<style>
  .status-bar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0.4rem 1.25rem;
    background: var(--color-accent);
    color: var(--color-bg);
    font-size: 0.8rem;
    margin-top: auto;
  }

  .status-bar__left {
    display: flex;
    gap: 0.5rem;
  }

  .status-bar__sep {
    opacity: 0.6;
  }

  .status-bar__right a {
    color: var(--color-bg);
    text-decoration: none;
  }

  .status-bar__right a:hover {
    text-decoration: underline;
  }
</style>
