<script lang="ts">
  import { onMount } from 'svelte';
  import PrototypeHead from '$lib/components/homepage/prototype-head.svelte';
  import FaqSection from '$lib/components/homepage/faq-section.svelte';
  import CtaSection from '$lib/components/homepage/cta-section.svelte';
  import StoryCarousel from '$lib/components/homepage/story-carousel.svelte';
  import { loadPrototypeScripts } from '$lib/utils/load-prototype-scripts';
  import {
    CLOUD_PLANS,
    SELF_HOSTED_PLANS,
    COMPARE_PLAN_HEADERS,
    COMPARE_TABLE,
    LEVEL_FEE_NOTE,
    WORKSHOP_PACK
  } from '$lib/data/tuition';

  let mainEl: HTMLElement;
  onMount(() => loadPrototypeScripts(['/home/pricing.js', '/home/flow.js']));
</script>

<PrototypeHead />

<main id="top" class="pr" bind:this={mainEl}>
  <section class="pr-hero" aria-labelledby="pr-title">
    <div class="pr-bg" aria-hidden="true">
      <div class="pr-bg-plane">
        <i style="--x:8;--y:12;--d:0s"></i><i style="--x:12;--y:8;--d:3s"></i><i style="--x:13;--y:10;--d:6s"></i><i
          style="--x:9;--y:13;--d:4.5s"
        ></i>
      </div>
    </div>
    <span class="ab-pill" data-in>Học phí</span>
    <h1 class="pr-title" id="pr-title" data-split>
      Học phí tính theo level, <span class="tone">không tính theo tháng</span>
    </h1>
    <p class="sub" data-in>
      Một level là một đợt học 3 tháng với một sản phẩm cuối đợt. Mức học phí sẽ công bố cùng lịch tuyển sinh.
    </p>
  </section>

  <section class="pr-callout" aria-label="Cách tính học phí">
    <aside class="pr-migrate" data-in>
      <div class="pr-migrate-num"><b>{LEVEL_FEE_NOTE.hours}</b><span>{LEVEL_FEE_NOTE.unit}</span></div>
      <div class="pr-migrate-copy">
        <h2>{LEVEL_FEE_NOTE.title}</h2>
        <p>{LEVEL_FEE_NOTE.description}</p>
      </div>
      <a class="btn btn-blue" href={LEVEL_FEE_NOTE.href}>{LEVEL_FEE_NOTE.cta}</a>
    </aside>
  </section>

  <section class="pr-plans" id="plans" aria-label="Các chương trình của VuonAI">
    {#each CLOUD_PLANS as plan}
      <article
        class="pr-plan"
        class:pr-main={plan.isMain}
        class:pr-ent={plan.isEnterprise}
        data-in
        style="--d:{plan.delay}"
      >
        <h2>
          {plan.name}
          {#if plan.tag}<span class="pr-tag">{plan.tag}</span>{/if}
        </h2>
        <p class="pr-plan-d">{plan.description}</p>
        <div class="pr-price"><b>{plan.customPrice}</b></div>
        <p class="pr-bill">{plan.customBill}</p>
        <span class="pr-chip">{plan.chip}</span>
        <a class="btn btn-{plan.cta.style}" href={plan.cta.href}>{plan.cta.text}</a>
        <ul class="pr-list">
          {#each plan.features as feature}
            <li class:pr-plus={feature.isPlus}>
              {feature.text}
              {#if feature.note}<small class="pr-note">{feature.note}</small>{/if}
            </li>
          {/each}
        </ul>
      </article>
    {/each}
  </section>

  <section class="pr-extras" aria-label="Gói buổi workshop, dự kiến">
    <article class="pr-free" data-in>
      <div class="pr-free-head">
        <h2>{WORKSHOP_PACK.name}</h2>
        <p class="pr-plan-d">{WORKSHOP_PACK.description}</p>
        <span class="pr-chip">{WORKSHOP_PACK.learnersLabel}</span>
      </div>
      <ul class="pr-list pr-free-list">
        {#each WORKSHOP_PACK.features as feature}
          <li>{feature.text}</li>
        {/each}
      </ul>
      <a class="btn btn-line" href={WORKSHOP_PACK.href}>{WORKSHOP_PACK.cta}</a>
    </article>
  </section>

  <section class="ab-sec" id="compare" aria-labelledby="cmp-title">
    <div class="ab-head">
      <span class="ab-pill" data-in>So sánh</span>
      <h2 class="h2 ab-h" id="cmp-title" data-split>Chọn chương trình hợp với bạn</h2>
      <p class="sub" data-in>Ba cách học ở VuonAI khác nhau về thời lượng, người đồng hành và kết quả cuối cùng.</p>
    </div>
    <div class="cmp-wrap" data-in>
      <table class="cmp">
        <thead>
          <tr>
            {#each COMPARE_PLAN_HEADERS as header}
              {#if header.isFeature}
                <th scope="col"><span class="cmp-k">{header.label}</span><small>{header.sub}</small></th>
              {:else}
                <th scope="col" class:cmp-main={header.isMain}
                  >{header.label}<b>{header.custom}</b><small>{header.sub}</small></th
                >
              {/if}
            {/each}
          </tr>
        </thead>
        <tbody>
          {#each COMPARE_TABLE as section}
            <tr class="cmp-group"><th scope="rowgroup" colspan={COMPARE_PLAN_HEADERS.length}>{section.title}</th></tr>
            {#each section.rows as row}
              <tr>
                <th scope="row">
                  {row.feature}
                </th>
                {#each row.values as value, index}
                  <td class:cmp-main={index === 1}>
                    {#if typeof value === 'boolean'}
                      {#if value}
                        <i class="y">Có</i>
                      {:else}
                        <i class="n">Không</i>
                      {/if}
                    {:else}
                      {value}
                    {/if}
                  </td>
                {/each}
              </tr>
            {/each}
          {/each}
        </tbody>
      </table>
    </div>
  </section>

  <section class="ab-sec" id="self-host" aria-labelledby="sh-title">
    <div class="ab-head">
      <span class="ab-pill" data-in>Chính sách</span>
      <h2 class="h2 ab-h" id="sh-title" data-split>Ba chính sách sẽ công bố</h2>
      <p class="sub" data-in>
        VuonAI chưa chốt các chính sách này. Chúng sẽ có ở trang này trước khi đơn ứng tuyển mở.
      </p>
    </div>
    <div class="sh">
      {#each SELF_HOSTED_PLANS as plan}
        <article class="pr-plan sh-plan" class:pr-main={plan.isMain} data-in style="--d:{plan.delay}">
          <h3>{plan.name}</h3>
          <p class="pr-plan-d">{plan.description}</p>
          <div class="pr-price"><b>{plan.price}</b><span>{plan.priceSuffix}</span></div>
          <a class="btn btn-{plan.cta.style}" href={plan.cta.href}>{plan.cta.text}</a>
          <ul class="pr-list">
            {#each plan.features as feature}
              <li class:pr-plus={feature.isPlus}>{feature.text}</li>
            {/each}
          </ul>
        </article>
      {/each}
    </div>
  </section>

  <FaqSection />

  <StoryCarousel toneWord="VuonAI." />

  <CtaSection />
</main>
