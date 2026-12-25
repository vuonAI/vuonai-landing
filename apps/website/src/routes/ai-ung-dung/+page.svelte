<script lang="ts">
  import PrototypeHead from '$lib/components/homepage/prototype-head.svelte';
  import UseCaseLayout from '$lib/components/use-case-layout.svelte';
  import { getProgramPage } from '$lib/data/program-pages';
  import { onMount } from 'svelte';
  import { loadPrototypeScripts } from '$lib/utils/load-prototype-scripts';

  const useCase = getProgramPage('ai-ung-dung')!;

  onMount(() => loadPrototypeScripts(['/home/kit.js', '/home/flow.js']));
</script>

<PrototypeHead />

<main id="top" class="kit">
  <UseCaseLayout {useCase} />
</main>
