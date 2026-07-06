<script lang="ts">
  import WidgetCard from '../WidgetCard.svelte';
  import { todos } from '../../stores/widgets';
  import { onMount } from 'svelte';

  let draft = $state('');

  onMount(() => {
    void todos.init();
  });

  function handleSubmit(event: SubmitEvent): void {
    event.preventDefault();
    const text = draft.trim();
    if (!text) return;
    todos.add(text);
    draft = '';
  }
</script>

<WidgetCard path="~/todo.txt" icon="📝">
  <ul class="todo-list">
    {#each $todos as todo (todo.id)}
      <li class:done={todo.done}>
        <button type="button" class="todo-toggle" onclick={() => todos.toggle(todo.id)}>
          [{todo.priority ? '!' : todo.done ? '#' : ' '}]
        </button>
        <span class="todo-text">{todo.text}</span>
        <button
          type="button"
          class="todo-remove"
          aria-label="remove"
          onclick={() => todos.remove(todo.id)}>×</button
        >
      </li>
    {/each}
  </ul>
  <form class="todo-form" onsubmit={handleSubmit}>
    <span>+</span>
    <input type="text" placeholder="add a task..." bind:value={draft} autocomplete="off" />
  </form>
</WidgetCard>

<style>
  .todo-list {
    list-style: none;
    margin: 0 0 0.5rem;
    padding: 0;
  }

  .todo-list li {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.3rem 0;
  }

  .todo-toggle {
    background: none;
    border: none;
    color: var(--color-warning);
    cursor: pointer;
    font-family: inherit;
    padding: 0;
  }

  .todo-text {
    flex: 1;
  }

  .todo-list li.done .todo-text {
    text-decoration: line-through;
    color: var(--color-fg-muted);
  }

  .todo-list li.done .todo-toggle {
    color: var(--color-success);
  }

  .todo-remove {
    background: none;
    border: none;
    color: var(--color-fg-muted);
    cursor: pointer;
    visibility: hidden;
  }

  .todo-list li:hover .todo-remove {
    visibility: visible;
  }

  .todo-remove:hover {
    color: var(--color-error);
  }

  .todo-form {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    border-top: 1px solid var(--color-border);
    padding-top: 0.5rem;
  }

  .todo-form input {
    flex: 1;
    background: none;
    border: none;
    outline: none;
    color: var(--color-fg);
  }
</style>
