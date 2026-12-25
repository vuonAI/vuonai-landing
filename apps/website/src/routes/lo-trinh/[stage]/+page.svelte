<script lang="ts">
  import { onMount } from 'svelte';
  import PrototypeHead from '$lib/components/homepage/prototype-head.svelte';
  import CompaniesStrip from '$lib/components/homepage/companies-strip.svelte';
  import CtaSection from '$lib/components/homepage/cta-section.svelte';
  import StoryCarousel from '$lib/components/homepage/story-carousel.svelte';
  import { loadPrototypeScripts } from '$lib/utils/load-prototype-scripts';
  import type { PageData } from './$types';
  import { STAGE_MEDIA, STAGE_PAGES } from '$lib/data/stage-pages';

  let { data }: { data: PageData } = $props();

  const APPLY_HREF = '/ung-tuyen';
  const ROADMAP_HREF = '/lo-trinh';

  const stagePage = $derived(data.stagePage);
  const stageIndex = $derived(STAGE_PAGES.findIndex((candidate) => candidate.slug === stagePage.slug));
  const nextStage = $derived(STAGE_PAGES[stageIndex + 1]);
  const otherStages = $derived(
    STAGE_PAGES.filter((candidate) => candidate.slug !== stagePage.slug && candidate.slug !== nextStage?.slug).slice(
      0,
      3
    )
  );

  let heroIn = $state(false);
  let imageLoaded = $state(false);

  onMount(() => {
    const unloads = loadPrototypeScripts(['/home/kit.js', '/home/industry.js', '/home/flow.js']);

    const showHero = () => {
      requestAnimationFrame(() => {
        setTimeout(() => (heroIn = true), 120);
      });
    };

    const img = document.querySelector('.ih-bg') as HTMLImageElement | null;
    if (img?.complete) {
      imageLoaded = true;
      showHero();
    } else {
      setTimeout(showHero, 900);
    }

    return unloads;
  });

  function handleImageLoad() {
    imageLoaded = true;
    if (!heroIn) {
      requestAnimationFrame(() => setTimeout(() => (heroIn = true), 80));
    }
  }
</script>

<PrototypeHead />

<main id="top" class="kit">
  {#key stagePage.slug}
    <section class="ih-wrap" class:in={heroIn} data-hero aria-labelledby="hero-title">
      <div class="ih" class:loaded={imageLoaded}>
        <img
          class="ih-bg"
          src={stagePage.backgroundImage}
          alt=""
          onload={handleImageLoad}
          loading="eager"
          decoding="async"
          fetchpriority="high"
        />
        <div class="ih-top">
          <div class="ih-stats k-fade" style="--d:1">
            {#each stagePage.stats as stat, i}
              <div style="--d:{1 + i * 0.12}"><b>{stat.value}</b><span>{stat.label}</span></div>
            {/each}
          </div>
          <p class="ih-note k-fade" style="--d:2.2">{stagePage.note}</p>
        </div>
        <div class="ih-bottom">
          <h1 class="ih-title" id="hero-title" aria-label={stagePage.title}>
            {#each stagePage.heroLines as line, i}
              <span class="ln" style="--i:{i}"><span>{line}</span></span>
            {/each}
          </h1>
          <div class="ih-side k-fade" style="--d:3.2">
            <a class="ih-btn" href={APPLY_HREF}
              >Ứng tuyển <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg></a
            >
            <p class="ih-rule">
              <svg viewBox="0 0 24 24" aria-hidden="true"
                ><circle cx="12" cy="12" r="9" /><path
                  d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z"
                /></svg
              ><span>{stagePage.side}</span>
            </p>
          </div>
        </div>
      </div>
    </section>

    <CompaniesStrip heading={stagePage.strip.heading} items={stagePage.strip.items} />

    <section class="ia" aria-label={stagePage.title}>
      <div class="ia-left" data-rv>
        <span class="i-eyebrow">Người đồng hành</span>
        <img src="/home/images/av-a.jpg" alt="" />
        <p>{stagePage.mentorNote}</p>
      </div>
      <div class="ia-mid" data-rv style="--rv:1">
        <p class="ia-statement">{stagePage.statement}</p>
        <div class="ia-line">
          <i></i><a class="ia-btn" href={APPLY_HREF}
            >Xem cách ứng tuyển <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg></a
          >
        </div>
      </div>
      <div class="ia-right" data-rv style="--rv:2">
        <span>{stagePage.groupLabel}</span>
        <img src={stagePage.groupImage} alt="" />
      </div>
    </section>

    <section class="in-sec" aria-labelledby="list-title">
      <div class="in-head-row" data-rv>
        <span class="i-eyebrow">Nội dung</span>
        <h2 class="in-h" id="list-title">{stagePage.listHead}</h2>
        <a class="in-arrow" href={ROADMAP_HREF} aria-label="Xem cả lộ trình"
          ><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17L17 7M8 7h9v9" /></svg></a
        >
      </div>
      <div class="in-grid">
        <div class="in-media" data-rv aria-hidden="true">
          {#each STAGE_MEDIA as image, index (image)}
            <img class:on={index === 0} src={image} alt="" data-i={index} />
          {/each}
        </div>
        <ol class="in-list" data-numbered>
          {#each stagePage.rows as row, index (row.title)}
            <li class="in-row" class:open={index === 0} data-i={index}>
              <button type="button" class="in-head" aria-expanded={index === 0}>
                <span class="in-num">0{index + 1}.</span><span class="in-title">{row.title}</span><i
                  class="in-plus"
                  aria-hidden="true"
                ></i>
              </button>
              <div class="in-body">
                <div class="in-body-in">
                  <div class="in-uses">
                    <small>Gồm có</small>
                    <ul>
                      {#each row.uses as use (use)}<li>{use}</li>{/each}
                    </ul>
                  </div>
                  <div class="in-text">
                    <p>{row.text}</p>
                    <a class="in-btn" href={row.href}
                      >Xem thêm <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg></a
                    >
                  </div>
                </div>
              </div>
            </li>
          {/each}
        </ol>
      </div>
    </section>

    <section class="ic-sec" aria-labelledby="cards-title">
      <h2 class="ic-h" id="cards-title" data-rv>Các chặng khác<span>Bốn level, rồi đến Kết trái</span></h2>
      <div class="ic-grid">
        <a class="ic-feature" href={nextStage ? `/lo-trinh/${nextStage.slug}` : ROADMAP_HREF} data-rv>
          <div class="ic-feature-copy">
            <b>{nextStage ? nextStage.title : 'Cả lộ trình'}</b>
            <p>{nextStage ? nextStage.cardText : 'Xem bốn level và đợt dự án Kết trái trên một trang.'}</p>
            <span class="ic-btn light">{nextStage ? 'Xem chặng kế tiếp' : 'Xem lộ trình'}</span>
          </div>
          <div class="ic-feature-img">
            <img src={nextStage ? nextStage.backgroundImage : '/vuonai/gen/lo-trinh-hero.jpg'} alt="" />
          </div>
        </a>
        {#each otherStages as otherStage, index (otherStage.slug)}
          <a class="ic-card" href={`/lo-trinh/${otherStage.slug}`} data-rv style="--rv:{index}">
            <b>{otherStage.title}</b>
            <p>{otherStage.cardText}</p>
            <span class="ic-btn">Xem chặng này</span>
          </a>
        {/each}
        <a class="ic-card" href="/khu-vuon" data-rv style="--rv:3">
          <b>Khu vườn của người học</b>
          <p>Giọt nước, trái và huy hiệu ghi lại những gì bạn làm được.</p>
          <span class="ic-btn">Xem khu vườn</span>
        </a>
      </div>
    </section>
  {/key}

  <StoryCarousel toneWord="VuonAI." />

  <CtaSection />
</main>
