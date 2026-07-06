<script lang="ts">
  import WidgetCard from '../WidgetCard.svelte';

  interface RatingPoint {
    label: string;
    value: number;
  }

  interface Props {
    /** 显示多少个数据点/多少个平台的 trend，对应"模块大小可配置" */
    platform?: string;
    rating?: number;
    rank?: string;
    points?: RatingPoint[];
  }

  // Mock 数据：真实实现应对接对应平台的 rating history API（见 AGENTS.md Roadmap）。
  const {
    platform = 'CF',
    rating = 1845,
    rank = 'Expert',
    points = [
      { label: 'r1', value: 1420 },
      { label: 'r2', value: 1455 },
      { label: 'r3', value: 1610 },
      { label: 'r4', value: 1780 },
      { label: 'r5', value: 1845 },
    ],
  }: Props = $props();

  const width = 260;
  const height = 90;
  const padding = 8;

  function scalePoints(data: RatingPoint[]): { x: number; y: number }[] {
    const values = data.map((p) => p.value);
    const min = Math.min(...values);
    const max = Math.max(...values);
    const range = max - min || 1;
    const step = (width - padding * 2) / (data.length - 1 || 1);

    return data.map((p, i) => ({
      x: padding + i * step,
      y: height - padding - ((p.value - min) / range) * (height - padding * 2),
    }));
  }

  const scaledPoints = $derived(scalePoints(points));
  const polylinePoints = $derived(scaledPoints.map((p) => `${p.x},${p.y}`).join(' '));
</script>

<WidgetCard path="~/stats/rating.dat" icon="📈">
  <p class="rating-line">
    {platform}: <strong>{rating}</strong>
    <span class="rating-rank">{rank}</span>
  </p>
  <svg viewBox={`0 0 ${width} ${height}`} class="rating-chart" role="img" aria-label="rating trend">
    <polyline points={polylinePoints} fill="none" stroke="var(--color-accent)" stroke-width="2" />
    {#each scaledPoints as p, i (points[i].label)}
      <circle
        cx={p.x}
        cy={p.y}
        r={i === scaledPoints.length - 1 ? 4 : 2.5}
        fill="var(--color-accent)"
      />
    {/each}
  </svg>
</WidgetCard>

<style>
  .rating-line {
    margin: 0 0 0.5rem;
    color: var(--color-fg);
  }

  .rating-rank {
    color: var(--color-info);
    margin-left: 0.4rem;
  }

  .rating-chart {
    width: 100%;
    height: auto;
    display: block;
  }
</style>
