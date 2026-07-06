<script lang="ts">
  let query = $state('');

  function handleSubmit(event: SubmitEvent): void {
    event.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) return;

    // 简单的命令识别：`open <url>` 直接跳转，否则当作搜索词交给搜索引擎。
    if (trimmed.startsWith('open ')) {
      const target = trimmed.slice(5).trim();
      const url = /^https?:\/\//.test(target) ? target : `https://${target}`;
      window.location.href = url;
      return;
    }

    window.location.href = `https://www.google.com/search?q=${encodeURIComponent(trimmed)}`;
  }
</script>

<form class="command-bar" onsubmit={handleSubmit}>
  <span class="command-bar__prompt">&gt;</span>
  <input
    class="command-bar__input"
    type="text"
    placeholder="search / open / contest / todo"
    bind:value={query}
    autocomplete="off"
    spellcheck="false"
  />
</form>

<style>
  .command-bar {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    margin: 1.25rem;
    padding: 0.65rem 1rem;
    background: var(--color-fg-strong);
  }

  .command-bar__prompt {
    color: var(--color-bg);
    font-weight: bold;
  }

  .command-bar__input {
    flex: 1;
    border: none;
    outline: none;
    background: transparent;
    color: var(--color-bg);
    font-family: var(--font-mono);
    font-size: 0.95rem;
  }

  .command-bar__input::placeholder {
    color: var(--color-bg-alt);
  }
</style>
