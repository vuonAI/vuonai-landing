<script lang="ts">
  import { onNavigate } from '$app/navigation';
  import { page } from '$app/state';
  import { Footer, Navigation, NotFound } from '$lib/components';
  import extend from 'just-extend';
  import { getSitePageMetaTags } from '$lib/utils/page-meta';
  import { getPageStylesheets, PAGE_STYLESHEETS } from '$lib/utils/page-stylesheets';
  import { tick } from 'svelte';
  import { JsonLd, MetaTags } from 'svelte-meta-tags';
  import { SITE_PAGES } from '$lib/data/site';
  import { SITE_NAME, SITE_ORIGIN } from '$lib/data/site-origin';
  import { SvelteSet } from 'svelte/reactivity';

  import '../app.css';

  let { children, data } = $props();

  const STYLESHEET_WAIT_LIMIT_MS = 4000;

  const mountedStylesheets = new SvelteSet(getPageStylesheets(page.route.id));
  const stylesheetLoads = new Map<string, Promise<void>>();
  const failedStylesheets = new Set<string>();

  let activeStylesheets = $derived(getPageStylesheets(page.route.id));
  let renderedStylesheets = $derived(PAGE_STYLESHEETS.filter((href) => mountedStylesheets.has(href)));

  function trackStylesheet(link: HTMLLinkElement) {
    const href = link.getAttribute('href') ?? '';
    const loaded = link.sheet
      ? Promise.resolve()
      : new Promise<void>((resolve) => {
          link.addEventListener('load', () => resolve(), { once: true });
          link.addEventListener(
            'error',
            () => {
              failedStylesheets.add(href);
              resolve();
            },
            { once: true }
          );
        });

    failedStylesheets.delete(href);
    stylesheetLoads.set(href, loaded);
  }

  /** Unmounts stylesheets that failed to load, so mounting them again requests them afresh. */
  async function dropFailedStylesheets(hrefs: string[]) {
    const failed = hrefs.filter((href) => failedStylesheets.has(href));
    if (failed.length === 0) return;

    failed.forEach((href) => mountedStylesheets.delete(href));
    await tick();
  }

  /** Mounts the stylesheets switched off and resolves once they have loaded, or after the wait limit. */
  async function loadStylesheets(hrefs: string[]) {
    await dropFailedStylesheets(hrefs);
    hrefs.forEach((href) => mountedStylesheets.add(href));
    await tick();

    const loads = hrefs.map((href) => stylesheetLoads.get(href) ?? Promise.resolve());
    const waitLimit = new Promise<void>((resolve) => setTimeout(resolve, STYLESHEET_WAIT_LIMIT_MS));
    await Promise.race([Promise.all(loads), waitLimit]);
  }

  onNavigate((navigation) => loadStylesheets(getPageStylesheets(navigation.to?.route.id)));

  let siteSchema = $derived([
    {
      '@type': 'EducationalOrganization' as const,
      name: SITE_NAME,
      alternateName: 'Vườn AI',
      url: SITE_ORIGIN,
      logo: `${SITE_ORIGIN}/logo-512.png`,
      description: data.baseMetaTags.description
    },
    { '@type': 'WebSite' as const, name: SITE_NAME, url: SITE_ORIGIN, inLanguage: 'vi' }
  ]);

  let breadcrumbSchema = $derived.by(() => {
    const sitePage = SITE_PAGES.find((candidate) => candidate.path === page.url.pathname);
    if (!sitePage) return null;

    return {
      '@type': 'BreadcrumbList' as const,
      itemListElement: [
        { '@type': 'ListItem' as const, position: 1, name: 'Trang chủ', item: SITE_ORIGIN },
        {
          '@type': 'ListItem' as const,
          position: 2,
          name: sitePage.title,
          item: new URL(sitePage.path, SITE_ORIGIN).href
        }
      ]
    };
  });

  let sitePageMetaTags = $derived(getSitePageMetaTags(page.url.pathname));
  let metaTags = $derived(extend(true, {}, data.baseMetaTags, sitePageMetaTags, page.data.pageMetaTags));
</script>

<MetaTags {...metaTags} />

<JsonLd schema={siteSchema} />
{#if breadcrumbSchema}
  <JsonLd schema={breadcrumbSchema} />
{/if}

<svelte:head>
  {#each renderedStylesheets as href (href)}
    <link
      rel="stylesheet"
      {href}
      media={activeStylesheets.includes(href) ? undefined : 'not all'}
      use:trackStylesheet
    />
  {/each}
</svelte:head>

<div class="bg-white">
  <div class="sticky top-0 z-50">
    <Navigation />
  </div>

  {#if page.status === 404}
    <NotFound className="mt-5" />
  {:else}
    {@render children?.()}
  {/if}

  <Footer />
</div>
