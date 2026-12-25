<script lang="ts">
  import { page } from '$app/state';
  import { onNavigate } from '$app/navigation';
  import LogoMark from './logo-mark.svelte';

  type NavLink = {
    label: string;
    href: string;
  };

  const links: NavLink[] = [
    { label: 'Khóa học', href: '/khoa-hoc' },
    { label: 'Lộ trình', href: '/lo-trinh' },
    { label: 'Học phí', href: '/hoc-phi' },
    { label: 'Doanh nghiệp', href: '/doanh-nghiep' },
    { label: 'Về VuonAI', href: '/ve-vuonai' }
  ];

  const applyLink: NavLink = { label: 'Ứng tuyển', href: '/ung-tuyen' };

  let isMenuOpen = $state(false);

  function isCurrent(href: string) {
    return page.url.pathname === href || page.url.pathname.startsWith(`${href}/`);
  }

  function handleKeydown(event: KeyboardEvent) {
    if (event.key === 'Escape') isMenuOpen = false;
  }

  onNavigate(() => {
    isMenuOpen = false;
  });
</script>

<svelte:window onkeydown={handleKeydown} />

<header
  class="nav-header border-b border-[var(--line,#ebebed)] bg-white/85 backdrop-blur-md"
  data-menu-open={isMenuOpen}
>
  <div class="mx-auto flex h-16 max-w-[1240px] items-center gap-6 px-5 lg:px-8">
    <a
      class="flex shrink-0 items-center gap-2 text-[20px] font-semibold tracking-[-0.03em] text-[var(--ink,#0e0f13)]"
      href="/"
      aria-label="VuonAI, về trang chủ"
    >
      <span class="nav-mark"><LogoMark size={26} /></span>
      VuonAI
    </a>

    <nav class="nav-desktop mx-auto items-center gap-1" aria-label="Điều hướng chính">
      {#each links as link (link.href)}
        <a
          class="rounded-full px-3 py-2 text-[14.5px] font-medium text-gray-700 transition-colors hover:bg-[var(--panel,#f5f5f4)]"
          class:is-current={isCurrent(link.href)}
          href={link.href}
          aria-current={isCurrent(link.href) ? 'page' : undefined}>{link.label}</a
        >
      {/each}
    </nav>

    <div class="nav-desktop items-center gap-2">
      <a
        class="inline-flex h-10 items-center justify-center rounded-[10px] bg-[var(--blue,#1f6b3f)] px-[18px] text-[14.5px] font-medium text-white transition-colors hover:bg-[var(--blue-h,#17552f)] active:scale-[0.97]"
        href={applyLink.href}>{applyLink.label}</a
      >
    </div>

    <button
      class="nav-burger relative ml-auto h-10 w-10 shrink-0 rounded-[10px] lg:hidden"
      type="button"
      aria-expanded={isMenuOpen}
      aria-controls="nav-sheet"
      aria-label={isMenuOpen ? 'Đóng menu' : 'Mở menu'}
      onclick={() => (isMenuOpen = !isMenuOpen)}
    >
      <span class="nav-burger-bar" style="top: 16px"></span>
      <span class="nav-burger-bar" style="top: 22px"></span>
    </button>
  </div>

  {#if isMenuOpen}
    <div id="nav-sheet" class="nav-sheet flex-col gap-1 border-t border-[var(--line,#ebebed)] bg-white px-5 pt-3 pb-6">
      {#each links as link, index (link.href)}
        <a
          class="nav-sheet-row rounded-[10px] px-3 py-3 text-[17px] font-medium text-[var(--ink,#0e0f13)] hover:bg-[var(--panel,#f5f5f4)]"
          class:is-current={isCurrent(link.href)}
          style="--i: {index}"
          href={link.href}
          aria-current={isCurrent(link.href) ? 'page' : undefined}>{link.label}</a
        >
      {/each}
      <a
        class="nav-sheet-row mt-3 inline-flex h-12 items-center justify-center rounded-[10px] bg-[var(--blue,#1f6b3f)] text-[16px] font-medium text-white"
        style="--i: {links.length}"
        href={applyLink.href}>{applyLink.label}</a
      >
    </div>
  {/if}
</header>

<style>
  .nav-desktop {
    display: none;
  }

  .nav-sheet {
    display: flex;
  }

  @media (min-width: 64rem) {
    .nav-desktop {
      display: flex;
    }

    .nav-sheet {
      display: none;
    }
  }

  .nav-mark {
    display: block;
    color: #1f3d2b;
  }

  .is-current {
    background: var(--panel, #f5f5f4);
  }

  .nav-header[data-menu-open='true'] {
    background-color: #fff;
    border-bottom-color: var(--line, #ebebed);
  }

  .nav-burger {
    background: var(--panel, #f5f5f4);
    border: 0;
    transition: background 0.2s;
  }

  .nav-burger[aria-expanded='true'] {
    background: #cfe3d2;
  }

  .nav-burger-bar {
    position: absolute;
    left: 13px;
    right: 13px;
    height: 1.5px;
    background: var(--ink, #0e0f13);
    transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1);
  }

  .nav-burger[aria-expanded='true'] .nav-burger-bar:first-child {
    transform: translateY(3px) rotate(45deg);
  }

  .nav-burger[aria-expanded='true'] .nav-burger-bar:last-child {
    transform: translateY(-3px) rotate(-45deg);
  }

  .nav-sheet-row {
    animation: nav-sheet-row-in 0.5s cubic-bezier(0.22, 1, 0.36, 1) backwards;
    animation-delay: calc(var(--i, 0) * 35ms + 60ms);
  }

  @keyframes nav-sheet-row-in {
    from {
      opacity: 0;
      transform: translateY(8px);
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .nav-sheet-row {
      animation: none;
    }

    .nav-burger-bar {
      transition: none;
    }
  }
</style>
