<script>
  import { goto } from '$app/navigation';
  import CtaButton from './ui/cta-button.svelte';
</script>

<div
  class="relative mt-10 flex min-h-[300px] w-full flex-col items-center justify-center space-y-3 overflow-hidden rounded-xl border border-[#dbf3e5] bg-[#f6fdf9] p-4 text-center"
>
  <div class="absolute -top-14 -left-9 h-20 w-20 rotate-[50deg] bg-[#298b53]"></div>
  <h1 class="text-h3 text-balance">Your message has been sent 🎉</h1>
  <p class="w-[70%] text-[15px] leading-relaxed">
    We'll get back to you as soon as possible. In the meantime, Explore and enjoy features on our website
  </p>
  <CtaButton class="px-10 md:px-20" onclick={() => goto('/')}>Go to Home</CtaButton>
</div>
