<script lang="ts">
  import WidgetCard from '../WidgetCard.svelte';
  import { formatRelative, formatCountdownClock, diffDuration } from '../../utils/time';

  interface Contest {
    name: string;
    platform: string;
    durationHours: number;
    start: Date;
  }

  // Mock 数据：真实实现应聚合各平台的比赛日历 API（见 AGENTS.md Roadmap）。
  const now = new Date();
  const contests: Contest[] = [
    {
      name: 'Codeforces Round #900 (Div. 2)',
      platform: 'Codeforces',
      durationHours: 2,
      start: new Date(now.getTime() + 2 * 3600_000 + 15 * 60_000),
    },
    {
      name: 'AtCoder Beginner Contest 321',
      platform: 'AtCoder',
      durationHours: 2,
      start: new Date(now.getTime() + (2 * 86400_000 + 14 * 3600_000)),
    },
    {
      name: 'Luogu Monthly',
      platform: 'Luogu',
      durationHours: 3,
      start: new Date(now.getTime() + (5 * 86400_000 + 10 * 3600_000)),
    },
  ];

  function isImminent(contest: Contest): boolean {
    return diffDuration(contest.start).days === 0;
  }
</script>

<WidgetCard path="~/contests.out" icon="🔔" span={2}>
  <p class="comment"># next 7 days</p>
  <ul class="contest-list">
    {#each contests as contest (contest.name)}
      <li class:imminent={isImminent(contest)}>
        <div class="contest-row">
          <span class="contest-name">{contest.name}</span>
          {#if isImminent(contest)}
            <span class="contest-badge">{formatCountdownClock(contest.start)}</span>
          {:else}
            <span class="contest-relative">{formatRelative(contest.start)}</span>
          {/if}
        </div>
        <div class="contest-meta">
          Platform: {contest.platform} &nbsp; Duration: {contest.durationHours}h
        </div>
      </li>
    {/each}
  </ul>
</WidgetCard>

<style>
  .comment {
    color: var(--color-fg-muted);
    margin: 0 0 0.5rem;
  }

  .contest-list {
    list-style: none;
    margin: 0;
    padding: 0;
  }

  .contest-list li {
    padding: 0.6rem 0;
    border-bottom: 1px solid var(--color-border);
  }

  .contest-list li:last-child {
    border-bottom: none;
  }

  .contest-list li.imminent {
    border: 1px solid var(--color-accent);
    padding: 0.6rem 0.75rem;
    margin-bottom: 0.4rem;
  }

  .contest-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.5rem;
  }

  .contest-name {
    color: var(--color-accent);
    font-weight: bold;
  }

  .imminent .contest-name {
    color: var(--color-accent);
  }

  .contest-badge {
    color: var(--color-error);
    border: 1px solid var(--color-error);
    padding: 0.1rem 0.4rem;
    font-size: 0.8rem;
    white-space: nowrap;
  }

  .contest-relative {
    color: var(--color-success);
    font-size: 0.85rem;
    white-space: nowrap;
  }

  .contest-meta {
    color: var(--color-fg-subtle);
    font-size: 0.8rem;
    margin-top: 0.2rem;
  }
</style>
