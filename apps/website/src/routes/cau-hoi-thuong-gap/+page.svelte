<script lang="ts">
  import CtaSection from '$lib/components/homepage/cta-section.svelte';
  import FaqSection from '$lib/components/homepage/faq-section.svelte';
  import PrototypeHead from '$lib/components/homepage/prototype-head.svelte';
  import StoryCarousel from '$lib/components/homepage/story-carousel.svelte';
  import { onMount } from 'svelte';
  import { loadPrototypeScripts } from '$lib/utils/load-prototype-scripts';

  onMount(() => loadPrototypeScripts(['/home/pricing.js', '/home/flow.js']));
</script>

<PrototypeHead />

<main id="top">
  <FaqSection />
  <StoryCarousel toneWord="VuonAI." />
  <CtaSection />
</main>
