<script lang="ts">
  import { onMount } from 'svelte';

  let { size = 28, playOn = 'mount' }: { size?: number; playOn?: 'mount' | 'visible' } = $props();

  let mark: SVGSVGElement;

  onMount(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let isDisposed = false;
    let stopWatching = () => {};
    let stopHover = () => {};

    (async () => {
      const { gsap } = await import('gsap');
      if (isDisposed) return;

      const quarters = ['.stem', '.root', '.leaf', '.fruit'].map((selector) => mark.querySelector(selector));
      const fruit = quarters[3];

      const grow = gsap.timeline({ paused: true }).fromTo(
        quarters,
        { scale: 0, svgOrigin: (index) => ['51.6 51.6', '48.4 100', '0 48.4', '100 48.4'][index] },
        {
          scale: 1,
          svgOrigin: (index) => ['51.6 51.6', '48.4 100', '0 48.4', '100 48.4'][index],
          duration: 0.7,
          ease: 'back.out(1.6)',
          stagger: 0.12
        }
      );

      const pulse = gsap
        .timeline({ paused: true })
        .to(fruit, { scale: 0.78, svgOrigin: '100 48.4', duration: 0.16, ease: 'power2.in' })
        .to(fruit, { scale: 1, svgOrigin: '100 48.4', duration: 0.5, ease: 'back.out(3)' });

      const link = mark.closest('a');
      const handleEnter = () => {
        if (!grow.isActive()) pulse.restart();
      };
      link?.addEventListener('pointerenter', handleEnter);
      stopHover = () => link?.removeEventListener('pointerenter', handleEnter);

      if (playOn === 'mount') {
        grow.play();
        return;
      }

      grow.progress(0);
      const observer = new IntersectionObserver(
        (entries) => {
          if (!entries.some((entry) => entry.isIntersecting)) return;

          grow.play();
          observer.disconnect();
        },
        { threshold: 0.6 }
      );
      observer.observe(mark);
      stopWatching = () => observer.disconnect();
    })();

    return () => {
      isDisposed = true;
      stopWatching();
      stopHover();
    };
  });
</script>

<svg bind:this={mark} class="logo-mark" viewBox="0 0 100 100" width={size} height={size} aria-hidden="true">
  <path class="leaf" fill="currentColor" d="M0 0A48.4 48.4 0 0 1 48.4 48.4H0z" />
  <path class="fruit" d="M100 0A48.4 48.4 0 0 0 51.6 48.4H100z" />
  <path class="root" fill="currentColor" d="M48.4 51.6A48.4 48.4 0 0 0 0 100H48.4z" />
  <path class="stem" fill="currentColor" d="M51.6 51.6H100A48.4 48.4 0 0 1 51.6 100z" />
</svg>

<style>
  .logo-mark {
    display: block;
    overflow: visible;
  }

  .fruit {
    fill: #e3b341;
  }
</style>
