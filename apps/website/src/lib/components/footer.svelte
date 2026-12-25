<script lang="ts">
  import ArrowUp from '@lucide/svelte/icons/arrow-up';
  import ArrowUpRight from '@lucide/svelte/icons/arrow-up-right';
  import CalendarDays from '@lucide/svelte/icons/calendar-days';
  import Layers from '@lucide/svelte/icons/layers';
  import Route from '@lucide/svelte/icons/route';
  import { onMount } from 'svelte';
  import LogoMark from './logo-mark.svelte';

  type FooterLink = { label: string; href: string };
  type FooterGroup = { title: string; href?: string; links: FooterLink[] };

  const groups: FooterGroup[] = [
    {
      title: 'Khóa học',
      href: '/khoa-hoc',
      links: [
        { label: 'AI ứng dụng', href: '/ai-ung-dung' },
        { label: 'AI kỹ thuật', href: '/ai-ky-thuat' },
        { label: 'Workshop AI ngắn hạn', href: '/workshop' },
        { label: 'Đào tạo AI cho doanh nghiệp', href: '/doanh-nghiep' }
      ]
    },
    {
      title: 'Lộ trình',
      href: '/lo-trinh',
      links: [
        { label: 'Hạt giống vườn AI', href: '/lo-trinh' },
        { label: 'Bốn level, mỗi level một sản phẩm', href: '/lo-trinh' },
        { label: 'Học phí và chính sách', href: '/hoc-phi' },
        { label: 'Câu hỏi thường gặp', href: '/cau-hoi-thuong-gap' }
      ]
    },
    {
      title: 'VuonAI',
      links: [
        { label: 'Về VuonAI', href: '/ve-vuonai' },
        { label: 'Master và Mentor', href: '/ve-vuonai' },
        { label: 'Dành cho doanh nghiệp', href: '/doanh-nghiep' }
      ]
    }
  ];

  const wordmarkLetters = [...'VuonAI'];
  const OUTLINED_LETTER_COUNT = 4;

  let footerEl: HTMLElement;
  let revealed = $state(false);
  let animDone = $state(false);
  let letterEls = $state<HTMLElement[]>([]);

  function handlePointerMove(event: PointerEvent) {
    if (!animDone) return;

    letterEls.forEach((letter) => {
      const box = letter.getBoundingClientRect();
      const distance = Math.abs(event.clientX - (box.left + box.width / 2)) / box.width;
      letter.style.setProperty('--lift', (Math.exp((-distance * distance) / 2.2) * -0.1).toFixed(3) + 'em');
    });
  }

  function handlePointerLeave() {
    letterEls.forEach((letter) => letter.style.removeProperty('--lift'));
  }

  function scrollToTop() {
    const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
  }

  onMount(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      revealed = true;
      animDone = true;
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;

        revealed = true;
        setTimeout(() => (animDone = true), 1700);
        observer.disconnect();
      },
      { threshold: 0.12 }
    );
    observer.observe(footerEl);

    return () => observer.disconnect();
  });
</script>

<footer bind:this={footerEl} class="ft" class:ft-revealed={revealed} class:ft-done={animDone}>
  <div class="ft-wrap">
    <div class="ft-grid">
      <div class="ft-brand ft-col" style="--i: 0;">
        <a class="ft-home" href="/" aria-label="VuonAI, về trang chủ">
          <LogoMark size={28} playOn="visible" />
          <span>VuonAI</span>
        </a>
        <p>
          Nơi gieo hạt kỹ năng AI. Bạn học theo nhóm nhỏ, có Mentor chữa bài, và cuối mỗi level nộp một sản phẩm tự tay
          làm.
        </p>
        <dl class="ft-facts">
          <div>
            <Route size={15} strokeWidth={1.9} aria-hidden="true" />
            <dd>2</dd>
            <dt>hướng học</dt>
          </div>
          <div>
            <Layers size={15} strokeWidth={1.9} aria-hidden="true" />
            <dd>4</dd>
            <dt>level</dt>
          </div>
          <div>
            <CalendarDays size={15} strokeWidth={1.9} aria-hidden="true" />
            <dd>3</dd>
            <dt>tháng mỗi level</dt>
          </div>
        </dl>
      </div>

      {#each groups as group, index (group.title)}
        <nav class="ft-col ft-links" aria-label={group.title} style="--i: {index + 1};">
          {#if group.href}
            <a class="ft-h" href={group.href}>{group.title}</a>
          {:else}
            <p class="ft-h">{group.title}</p>
          {/if}
          {#each group.links as link (link.label)}
            <a class="ft-link" href={link.href}><span>{link.label}</span></a>
          {/each}
          {#if index === groups.length - 1}
            <a class="ft-card" href="/ung-tuyen">
              <span class="ft-card-text"><small>Tuyển sinh</small><b>Xem cách ứng tuyển</b></span>
              <span class="ft-card-go"><ArrowUpRight size={17} strokeWidth={2} aria-hidden="true" /></span>
            </a>
          {/if}
        </nav>
      {/each}
    </div>

    <div class="ft-bar">
      <span>&copy; {new Date().getFullYear()} VuonAI. Học đến đâu, làm được đến đó.</span>
      <button type="button" onclick={scrollToTop}>
        Lên đầu trang <ArrowUp size={15} strokeWidth={2} aria-hidden="true" />
      </button>
    </div>
  </div>

  <p class="ft-word" aria-hidden="true" onpointermove={handlePointerMove} onpointerleave={handlePointerLeave}>
    {#each wordmarkLetters as letter, index (index)}
      <i bind:this={letterEls[index]} class:solid={index >= OUTLINED_LETTER_COUNT} style="--i: {index};">{letter}</i>
    {/each}
  </p>
</footer>

<style>
  .ft {
    --paper: #1f3d2b;
    --paper-2: #2a5139;
    --cream: #f5f2ea;
    --cream-2: rgba(245, 242, 234, 0.7);
    --cream-3: rgba(245, 242, 234, 0.48);
    --rule: rgba(245, 242, 234, 0.13);
    --gold: #e3b341;
    --leaf-lit: #86c79c;
    --ease: cubic-bezier(0.22, 1, 0.36, 1);
    --spring: cubic-bezier(0.34, 1.56, 0.64, 1);
    position: relative;
    overflow: hidden;
    color: var(--cream);
    background: radial-gradient(900px 380px at 50% 0, rgba(134, 199, 156, 0.13), transparent 70%), var(--paper);
  }

  .ft-wrap {
    max-width: 1240px;
    margin: 0 auto;
    padding: 64px 48px 0;
  }

  .ft-grid {
    display: grid;
    grid-template-columns: minmax(0, 1.35fr) repeat(3, minmax(0, 1fr));
    gap: 40px;
    padding: 0 0 40px;
  }

  .ft-col {
    opacity: 0;
    transform: translateY(16px);
    transition:
      opacity 0.6s var(--ease) calc(var(--i) * 70ms),
      transform 0.7s var(--ease) calc(var(--i) * 70ms);
  }

  .ft-revealed .ft-col {
    opacity: 1;
    transform: none;
  }

  .ft-brand {
    display: grid;
    align-content: start;
    gap: 18px;
  }

  .ft-home {
    display: flex;
    align-items: center;
    gap: 10px;
    width: fit-content;
    font-size: 21px;
    font-weight: 600;
    letter-spacing: -0.03em;
  }

  .ft-brand p {
    max-width: 38ch;
    font-size: 15px;
    line-height: 1.6;
    color: var(--cream-2);
  }

  .ft-facts {
    display: flex;
    flex-wrap: wrap;
    gap: 8px 20px;
    font-size: 13.5px;
    color: var(--cream-2);
  }

  .ft-facts div {
    display: flex;
    align-items: center;
    gap: 6px;
  }

  .ft-facts :global(svg) {
    color: var(--leaf-lit);
  }

  .ft-facts dd {
    font-weight: 700;
    font-variant-numeric: tabular-nums;
    color: var(--cream);
  }

  .ft-links {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 12px;
  }

  .ft-h {
    margin-bottom: 6px;
    font-size: 13.5px;
    color: var(--cream-3);
    transition: color 0.2s;
  }

  a.ft-h:hover {
    color: var(--cream);
  }

  .ft-link {
    font-size: 15px;
    color: var(--cream);
    transition: color 0.2s;
  }

  .ft-link span {
    background: linear-gradient(currentColor, currentColor) 0 100% / 0 1px no-repeat;
    transition: background-size 0.3s var(--ease);
  }

  .ft-link:hover {
    color: var(--gold);
  }

  .ft-link:hover span {
    background-size: 100% 1px;
  }

  .ft-card {
    display: flex;
    align-items: center;
    gap: 12px;
    align-self: stretch;
    margin-top: 12px;
    padding: 12px 12px 12px 16px;
    border: 1px solid var(--rule);
    border-radius: 14px;
    background: rgba(245, 242, 234, 0.04);
    transition:
      border-color 0.25s,
      background-color 0.25s;
  }

  .ft-card:hover {
    border-color: rgba(227, 179, 65, 0.55);
    background: rgba(227, 179, 65, 0.08);
  }

  .ft-card-text {
    display: grid;
    flex: 1;
    gap: 2px;
    min-width: 0;
    line-height: 1.25;
  }

  .ft-card small {
    font-size: 12.5px;
    color: var(--cream-3);
  }

  .ft-card b {
    font-size: 15px;
    font-weight: 600;
  }

  .ft-card-go {
    display: grid;
    place-items: center;
    width: 34px;
    height: 34px;
    border-radius: 10px;
    color: var(--paper);
    background: var(--gold);
    transition: transform 0.35s var(--spring);
  }

  .ft-card:hover .ft-card-go {
    transform: translate(2px, -2px);
  }

  .ft-bar {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding: 20px 0;
    border-top: 1px solid var(--rule);
    font-size: 13.5px;
    color: var(--cream-3);
  }

  .ft-bar button {
    display: flex;
    align-items: center;
    gap: 6px;
    font-weight: 600;
    color: var(--cream-2);
    cursor: pointer;
    transition: color 0.2s;
  }

  .ft-bar button:hover {
    color: var(--cream);
  }

  .ft-bar button :global(svg) {
    transition: transform 0.35s var(--spring);
  }

  .ft-bar button:hover :global(svg) {
    transform: translateY(-3px);
  }

  .ft :is(a, button):focus-visible {
    outline: 2px solid var(--gold);
    outline-offset: 4px;
    border-radius: 6px;
  }

  .ft-word {
    display: flex;
    justify-content: center;
    height: 0.6em;
    margin-top: 28px;
    font-size: clamp(110px, 23vw, 330px);
    font-weight: 700;
    line-height: 0.8;
    letter-spacing: -0.05em;
    white-space: nowrap;
    user-select: none;
  }

  .ft-word i {
    display: inline-block;
    font-style: normal;
    color: transparent;
    -webkit-text-stroke: 1.5px rgba(134, 199, 156, 0.42);
    transform: translateY(70%) translateY(var(--lift, 0));
    transition: transform 1s var(--ease) calc(250ms + var(--i) * 55ms);
  }

  .ft-word i.solid {
    color: var(--paper-2);
  }

  .ft-revealed .ft-word i {
    transform: translateY(0) translateY(var(--lift, 0));
  }

  .ft-done .ft-word i {
    transition: transform 0.45s var(--spring);
  }

  @media (max-width: 980px) {
    .ft-wrap {
      padding: 44px 20px 0;
    }

    .ft-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 32px 20px;
      padding: 0 0 28px;
    }

    .ft-brand {
      grid-column: 1 / -1;
    }

    .ft-links:last-child {
      grid-column: 1 / -1;
    }

    .ft-word {
      margin-top: 16px;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .ft-col,
    .ft-word i {
      transition: none;
    }
  }
</style>
