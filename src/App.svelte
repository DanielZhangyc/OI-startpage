<script lang="ts">
  import { onMount } from 'svelte';
  import TopBar from './lib/components/TopBar.svelte';
  import CommandBar from './lib/components/CommandBar.svelte';
  import WidgetGrid from './lib/components/WidgetGrid.svelte';
  import StatusBar from './lib/components/StatusBar.svelte';
  import Bookmarks from './lib/components/widgets/Bookmarks.svelte';
  import Contests from './lib/components/widgets/Contests.svelte';
  import RatingTrend from './lib/components/widgets/RatingTrend.svelte';
  import LearningPlan from './lib/components/widgets/LearningPlan.svelte';
  import Todo from './lib/components/widgets/Todo.svelte';
  import Countdown from './lib/components/widgets/Countdown.svelte';
  import { theme } from './lib/stores/theme';
  import { settings } from './lib/stores/settings';

  onMount(() => {
    void theme.init();
    void settings.init();
  });
</script>

<TopBar />
<CommandBar />
<WidgetGrid>
  <Bookmarks />
  <Contests />
  <RatingTrend />
  <LearningPlan />
  <Todo />
</WidgetGrid>
<Countdown />
<StatusBar />
