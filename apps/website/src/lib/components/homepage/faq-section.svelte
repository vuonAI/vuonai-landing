<script lang="ts">
  import { FAQ_ITEMS } from '$lib/data/tuition';
  import { JsonLd } from 'svelte-meta-tags';

  const faqSchema = {
    '@type': 'FAQPage' as const,
    mainEntity: FAQ_ITEMS.map((item) => ({
      '@type': 'Question' as const,
      name: item.question,
      acceptedAnswer: { '@type': 'Answer' as const, text: item.answer }
    }))
  };

  let openIndex = $state(
    Math.max(
      0,
      FAQ_ITEMS.findIndex((item) => item.open)
    )
  );

  function toggleItem(index: number, event: MouseEvent) {
    event.preventDefault();
    openIndex = openIndex === index ? -1 : index;
  }
</script>

<JsonLd schema={faqSchema} />

<section class="cu-faq-sec" id="faq" aria-labelledby="faq-title">
  <div class="cu-wrap">
    <h2 class="cu-h2" id="faq-title" data-split data-rv>Câu hỏi thường gặp</h2>
    <p class="cu-lead" data-in data-rv>Những điều người học hay hỏi trước khi ứng tuyển.</p>
    <div class="cu-faq" data-in data-rv>
      {#each FAQ_ITEMS as item, index}
        <details open={openIndex === index}>
          <summary onclick={(event) => toggleItem(index, event)}>{item.question}</summary>
          <p>{item.answer}</p>
        </details>
      {/each}
    </div>
  </div>
</section>
