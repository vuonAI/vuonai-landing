<script lang="ts">
  import { STRIP_TOPICS } from '$lib/data/testimonials';

  interface Props {
    heading?: string;
    items?: string[];
  }

  const MIN_ITEMS = 6;
  const SECONDS_PER_ITEM = 6;

  let { heading = 'Chủ đề có trong chương trình Hạt giống vườn AI', items = STRIP_TOPICS }: Props = $props();

  const repeats = $derived(Math.max(1, Math.ceil(MIN_ITEMS / items.length)));
  const shownItems = $derived(Array.from({ length: repeats }, () => items).flat());
</script>

<section class="logos" aria-label={heading}>
  <p class="logos-h">{heading}</p>
  <div class="marq" id="marq">
    <div class="marq-track" style:animation-duration="{shownItems.length * SECONDS_PER_ITEM}s">
      <ul class="marq-list">
        {#each shownItems as item, index (index)}
          <li>{item}</li>
        {/each}
      </ul>
    </div>
  </div>
</section>
