import { writable } from 'svelte/store';
import { storage } from '../storage';

const STORAGE_KEY = 'oi-startpage:todos';

export interface TodoItem {
  id: string;
  text: string;
  done: boolean;
  /** '!' 优先级高亮，对应设计稿 todo.txt 里的 [!] 前缀 */
  priority: boolean;
}

const defaultTodos: TodoItem[] = [
  { id: 't1', text: 'solve 3 DP problems', done: true, priority: false },
  { id: 't2', text: 'review Dijkstra', done: false, priority: true },
  { id: 't3', text: 'write editorial', done: false, priority: false },
];

function createTodoStore() {
  const { subscribe, set, update } = writable<TodoItem[]>(defaultTodos);

  async function init(): Promise<void> {
    const saved = await storage.get<TodoItem[]>(STORAGE_KEY);
    if (saved) set(saved);
  }

  function persist(items: TodoItem[]): void {
    void storage.set(STORAGE_KEY, items);
  }

  function add(text: string): void {
    update((items) => {
      const next = [...items, { id: crypto.randomUUID(), text, done: false, priority: false }];
      persist(next);
      return next;
    });
  }

  function toggle(id: string): void {
    update((items) => {
      const next = items.map((item) => (item.id === id ? { ...item, done: !item.done } : item));
      persist(next);
      return next;
    });
  }

  function remove(id: string): void {
    update((items) => {
      const next = items.filter((item) => item.id !== id);
      persist(next);
      return next;
    });
  }

  return { subscribe, init, add, toggle, remove };
}

export const todos = createTodoStore();
