<script lang="ts">
  import WidgetCard from '../WidgetCard.svelte';

  interface PlanItem {
    topic: string;
    progress: number;
    colorVar: string;
  }

  // Mock 数据：真实实现应来自用户自定义的学习计划配置（见 AGENTS.md Roadmap）。
  const items: PlanItem[] = [
    { topic: 'DP', progress: 75, colorVar: '--color-accent' },
    { topic: 'Graph Theory', progress: 40, colorVar: '--color-keyword' },
    { topic: 'Data Structures', progress: 90, colorVar: '--color-success' },
  ];
</script>

<WidgetCard path="~/plan/progress.sys" icon="🎓">
  <ul class="plan-list">
    {#each items as item (item.topic)}
      <li>
        <div class="plan-row">
          <span>{item.topic}</span>
          <span>{item.progress}%</span>
        </div>
        <div class="plan-bar">
          <div
            class="plan-bar__fill"
            style:width={`${item.progress}%`}
            style:background={`var(${item.colorVar})`}
          ></div>
        </div>
      </li>
    {/each}
  </ul>
</WidgetCard>

<style>
  .plan-list {
    list-style: none;
    margin: 0;
    padding: 0;
  }

  .plan-list li {
    margin-bottom: 0.85rem;
  }

  .plan-list li:last-child {
    margin-bottom: 0;
  }

  .plan-row {
    display: flex;
    justify-content: space-between;
    margin-bottom: 0.3rem;
  }

  .plan-bar {
    height: 6px;
    background: var(--color-bg-alt);
  }

  .plan-bar__fill {
    height: 100%;
  }
</style>
