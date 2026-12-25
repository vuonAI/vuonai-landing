<script>
  import { onMount } from 'svelte';
  import { browser } from '$app/environment';
  import CompaniesStrip from '$lib/components/homepage/companies-strip.svelte';
  import CtaSection from '$lib/components/homepage/cta-section.svelte';
  import StoryCarousel from '$lib/components/homepage/story-carousel.svelte';
  import RecordingCourseReel from '$lib/components/homepage/recording-course-reel.svelte';
  import OnboardingLead from '$lib/components/homepage/onboarding-lead.svelte';
  import TrainingInTheTicket from '$lib/components/homepage/training-in-the-ticket.svelte';
  import Academies from '$lib/components/homepage/academies.svelte';
  import ChristmasHero from '$lib/components/homepage/christmas-hero.svelte';
  import ChristmasHeroMobile from '$lib/components/homepage/christmas-hero-mobile.svelte';
  import { CHRISTMAS_HERO_HEAD_SCRIPT, watchChristmasLayout } from '$lib/components/homepage/christmas-season';

  const HERO_SCRIPT = '/home/app.js';
  const HERO_FALLBACK_MS = 4000;
  const DASHBOARD_WIDTH = 1180;
  const DASHBOARD_HEIGHT = 760;

  let christmasLayout = '';

  /** Starts downloading the script without running it. Resolves to whether the download succeeded. */
  function preloadScript(src) {
    const link = document.createElement('link');
    link.rel = 'preload';
    link.as = 'script';
    link.href = src;

    const preloaded = new Promise((resolve) => {
      link.onload = () => resolve(true);
      link.onerror = () => resolve(false);
    });
    document.head.appendChild(link);

    return { src, link, preloaded };
  }

  /** Appends the script and resolves to whether it ran. */
  function runScript(src) {
    return new Promise((resolve) => {
      const script = document.createElement('script');
      script.src = src;
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  }

  /** Sizes the hero dashboard for the pinned scroll stage or the static layout, whichever the hero is in. */
  function fitDashboard(hero, wrap, tilt, scaleBox) {
    if (hero.classList.contains('hs-pin')) {
      const heroWidth = hero.clientWidth;
      const availableHeight = window.innerHeight - 128 - 112;
      const scale = Math.min((heroWidth - 56) / DASHBOARD_WIDTH, availableHeight / DASHBOARD_HEIGHT);
      const inset = (heroWidth - DASHBOARD_WIDTH * scale) / 2;
      wrap.style.left = `${inset}px`;
      wrap.style.right = `${inset}px`;
      scaleBox.style.transform = `scale(${scale})`;
      tilt.style.height = `${DASHBOARD_HEIGHT * scale}px`;
      return;
    }

    wrap.style.removeProperty('left');
    wrap.style.removeProperty('right');
    const scale = tilt.clientWidth / DASHBOARD_WIDTH;
    scaleBox.style.transform = `scale(${scale})`;
    tilt.style.height = `${DASHBOARD_HEIGHT * scale * 0.9}px`;
  }

  onMount(() => {
    const dashboardHero = document.getElementById('hs');
    const dashboardWrap = document.getElementById('db-wrap');
    const dashboardTilt = document.getElementById('db-tilt');
    const dashboardScale = document.getElementById('db-scale');
    const shouldPinDashboard =
      window.innerWidth > 860 && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    dashboardHero.classList.toggle('hs-pin', shouldPinDashboard);
    fitDashboard(dashboardHero, dashboardWrap, dashboardTilt, dashboardScale);
    dashboardHero.classList.add('hs-fit');

    const showStaticHero = () => {
      if (dashboardHero.classList.contains('hs-ready')) return;

      dashboardHero.classList.remove('hs-pin');
      dashboardHero.classList.add('hs-static', 'hs-ready');
      fitDashboard(dashboardHero, dashboardWrap, dashboardTilt, dashboardScale);
    };

    const stopChristmasLayout = watchChristmasLayout((layout) => {
      christmasLayout = layout ?? '';
    });

    document.documentElement.classList.add('js');

    const scripts = ['/home/vendor/lenis.min.js', HERO_SCRIPT, '/home/iso.js', '/home/flow.js', '/home/dev.js'];
    const preloads = scripts.map(preloadScript);
    const heroFallback = window.setTimeout(showStaticHero, HERO_FALLBACK_MS);
    let mounted = true;

    (async () => {
      for (const { src, preloaded } of preloads) {
        const downloaded = await preloaded;
        if (!mounted) return;

        const ran = downloaded && (await runScript(src));
        if (!mounted) return;

        if (src === HERO_SCRIPT && !ran) showStaticHero();
      }
    })();

    return () => {
      mounted = false;
      window.clearTimeout(heroFallback);
      stopChristmasLayout();
      preloads.forEach(({ link }) => link.remove());
      document.documentElement.classList.remove('js');

      if (window.__lenisRafId) {
        cancelAnimationFrame(window.__lenisRafId);
        window.__lenisRafId = null;
      }
      if (window.__lenis) {
        window.__lenis.destroy();
        window.__lenis = null;
      }

      scripts.forEach((src) => {
        const el = document.querySelector(`script[src="${src}"]`);
        if (el) el.remove();
      });
    };
  });
</script>

<svelte:head>
  {@html CHRISTMAS_HERO_HEAD_SCRIPT}
  <style>
    .nav-header .block {
      padding: 0;
      border-top: 0;
    }

    .nav-header {
      line-height: 1.5;
    }

    .nav-header button,
    .nav-header a {
      all: revert-layer;
    }

    footer {
      line-height: 1.5;
    }

    footer button,
    footer a {
      all: revert-layer;
    }

    main#top {
      --muted: #6b6e76;
      --card: #f4f4f3;
    }
  </style>
</svelte:head>

<main id="top">
  <!-- HERO -->
  <section class="hs" id="hs">
    <div class="hs-stick" id="hs-stick">
      <div class="hs-copy" id="hs-copy">
        <h1 class="h1" data-split>Nơi gieo hạt <span class="tone">kỹ năng&nbsp;AI.</span></h1>
        <div class="hs-lead">
          <p class="lede" data-in>
            VuonAI dạy kỹ năng AI cho sinh viên, người đi làm và doanh nghiệp. Học đến đâu, làm được đến đó: mỗi chặng
            kết thúc bằng một sản phẩm thật bạn tự làm ra.
          </p>
          <div class="ctas" data-in>
            <a class="btn btn-line btn-lg" href="/khoa-hoc">Xem khóa học</a>
            <a class="btn btn-blue btn-lg" href="/ung-tuyen">Ứng tuyển</a>
          </div>
        </div>
      </div>

      <div class="db-wrap" id="db-wrap" aria-label="Màn hình theo dõi tiến độ lớp của VuonAI">
        <div class="db-tilt" id="db-tilt">
          <div class="db-scale" id="db-scale">
            <div class="db">
              <span class="tcur" id="tcur" aria-hidden="true"
                ><svg viewBox="0 0 16 20" width="20" height="25"
                  ><path
                    d="M1.5 1.5l12 7.6-5.4 1.2-2.6 5.2z"
                    fill="#0e0f13"
                    stroke="#fff"
                    stroke-width="1.3"
                    stroke-linejoin="round"
                  /></svg
                ><b>Mentor</b></span
              >
              <aside class="db-side">
                <div class="db-course"><span class="db-ini">L1</span>Gieo hạt · AI ứng dụng</div>
                <span class="db-exit">← Thoát khóa học</span>
                <span class="db-nav"
                  ><svg viewBox="0 0 16 16"
                    ><path d="M3 4.5h10v6.5H7l-3 2.5V11H3z" fill="none" stroke="currentColor" stroke-width="1.3" /></svg
                  >Bảng tin</span
                >
                <span class="db-nav"
                  ><svg viewBox="0 0 16 16"
                    ><rect
                      x="3"
                      y="2.5"
                      width="10"
                      height="11"
                      rx="1.5"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.3"
                    /><path d="M5.5 6h5M5.5 8.5h5" stroke="currentColor" stroke-width="1.3" /></svg
                  >Nội dung <em class="db-badges"><b class="bb">3</b><b class="bg">3</b></em><span class="db-car"
                    >⌄</span
                  ></span
                >
                <span class="db-grp">⌄ Nền tảng AI <em>3</em></span>
                <span class="db-sub l">AI là gì</span>
                <span class="db-sub e">Bài tập prompt</span>
                <span class="db-sub l">Mentor chữa bài</span>
                <span class="db-grp">⌄ AI cho học tập <em>2</em></span>
                <span class="db-sub e">Tóm tắt tài liệu</span>
                <span class="db-sub l">Kiểm chứng nguồn</span>
                <span class="db-sub e top">Bộ prompt cá nhân</span>
                <span class="db-nav"
                  ><svg viewBox="0 0 16 16"
                    ><circle cx="8" cy="6" r="3.5" fill="none" stroke="currentColor" stroke-width="1.3" /><path
                      d="M6 9.2L5 14l3-1.5 3 1.5-1-4.8"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.3"
                    /></svg
                  >Huy hiệu</span
                >
                <span class="db-nav on"
                  ><svg viewBox="0 0 16 16"
                    ><path
                      d="M2.5 2.5v11h11M5 10l3-3 2 2 3.5-4"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.3"
                    /></svg
                  >Tiến độ lớp</span
                >
                <span class="db-nav"
                  ><svg viewBox="0 0 16 16"
                    ><rect
                      x="2.5"
                      y="2.5"
                      width="11"
                      height="11"
                      rx="1.5"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.3"
                    /><path d="M5.5 5v4M8 5v4M10.5 5v4" stroke="currentColor" stroke-width="1.3" /></svg
                  >Bài nộp</span
                >
                <span class="db-nav"
                  ><svg viewBox="0 0 16 16"
                    ><rect
                      x="3"
                      y="2.5"
                      width="10"
                      height="11"
                      rx="1.5"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.3"
                    /><path d="M5.5 8l1.8 1.8L10.5 6" fill="none" stroke="currentColor" stroke-width="1.3" /></svg
                  >Điểm</span
                >
                <span class="db-nav"
                  ><svg viewBox="0 0 16 16"
                    ><rect
                      x="2.5"
                      y="2.5"
                      width="11"
                      height="5"
                      rx="1"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.3"
                    /><rect
                      x="2.5"
                      y="9.5"
                      width="5"
                      height="4"
                      rx="1"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.3"
                    /><rect
                      x="9.5"
                      y="9.5"
                      width="4"
                      height="4"
                      rx="1"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.3"
                    /></svg
                  >Trang khóa học</span
                >
                <span class="db-nav"
                  ><svg viewBox="0 0 16 16"
                    ><circle cx="6" cy="6" r="2.5" fill="none" stroke="currentColor" stroke-width="1.3" /><path
                      d="M1.8 13.5c.6-2.4 2.2-3.6 4.2-3.6s3.6 1.2 4.2 3.6M10.5 3.6a2.5 2.5 0 010 4.8M12 10c1.2.4 2 1.6 2.3 3.5"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.3"
                    /></svg
                  >Học viên</span
                >
                <span class="db-nav"
                  ><svg viewBox="0 0 16 16"
                    ><rect
                      x="3"
                      y="5"
                      width="10"
                      height="8"
                      rx="2"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.3"
                    /><path
                      d="M8 2.5V5M6 9h.01M10 9h.01"
                      stroke="currentColor"
                      stroke-width="1.6"
                      stroke-linecap="round"
                    /></svg
                  >Trợ lý AI</span
                >
                <span class="db-nav"
                  ><svg viewBox="0 0 16 16"
                    ><circle cx="8" cy="8" r="2.2" fill="none" stroke="currentColor" stroke-width="1.3" /><path
                      d="M8 1.8v2M8 12.2v2M1.8 8h2M12.2 8h2M3.6 3.6l1.4 1.4M11 11l1.4 1.4M3.6 12.4L5 11M11 5l1.4-1.4"
                      stroke="currentColor"
                      stroke-width="1.3"
                    /></svg
                  >Cài đặt</span
                >
                <span class="db-pow"
                  ><img src="/vuonai/logo-mark.svg" width="12" height="12" alt="" />Khu vườn <u>VuonAI</u></span
                >
              </aside>
              <div class="db-main">
                <div class="db-top">
                  <span class="db-toggle"></span><b>Tiến độ lớp</b><span class="db-pub">Đang học</span>
                  <span class="db-right"
                    ><span class="db-ai"
                      ><svg viewBox="0 0 16 16"
                        ><path
                          d="M6 1.5l1.2 3.6L11 6.3 7.2 7.5 6 11.1 4.8 7.5 1 6.3l3.8-1.2zM12 9l.6 1.8 1.9.6-1.9.6L12 14l-.6-2-1.9-.6 1.9-.6z"
                          fill="currentColor"
                        /></svg
                      >Trợ lý</span
                    ><span class="db-site">↗ Xem trang khóa</span><span class="db-kebab">⋮</span></span
                  >
                </div>
                <div class="db-body">
                  <div class="db-h">
                    <b>Tiến độ lớp</b><i class="live"></i>
                    <span class="db-range"
                      ><b>Cả đợt</b><span>7 ngày</span><span>30 ngày</span><span>90 ngày</span></span
                    ><span class="db-ref">↻</span>
                  </div>
                  <div class="db-kpis">
                    <div class="kpi">
                      <span>Học viên</span><b data-count="28">28</b><em class="up">4 nhóm Mentor</em>
                    </div>
                    <div class="kpi">
                      <span>Tiến độ Level 1</span><b data-count="62" data-suffix="%">62%</b><em class="up"
                        >+13 điểm so với tuần trước</em
                      >
                    </div>
                    <div class="kpi">
                      <span>Điểm trung bình</span><b data-count="80" data-suffix="%">80%</b><em>trên các bài đã nộp</em>
                    </div>
                    <div class="kpi">
                      <span>Bài được duyệt</span><b data-count="82" data-suffix="%">82%</b><em
                        >23 trên 28 bài nộp tuần này, Mentor đã chữa</em
                      >
                    </div>
                    <div class="kpi">
                      <span>Giọt nước</span><b data-count="412">412</b><em>điểm thưởng cả lớp, tuần này</em>
                    </div>
                  </div>
                  <div class="db-seg"><span>Cả lớp</span><b>Theo nhóm (4)</b></div>
                  <div class="db-charts">
                    <div class="chart">
                      <span class="pc-badge" aria-hidden="true"
                        ><i>MT</i><svg viewBox="0 0 16 20" width="16" height="20"
                          ><path
                            d="M1.5 1.5l12 7.6-5.4 1.2-2.6 5.2z"
                            fill="#0e0f13"
                            stroke="#fff"
                            stroke-width="1.3"
                            stroke-linejoin="round"
                          /></svg
                        ></span
                      >
                      <div class="chart-h">
                        <b>Điểm theo bài, theo nhóm</b><span class="sel">Nhóm: 4 trên 4 ⇕</span>
                      </div>
                      <div class="line-wrap">
                        <div class="yax">
                          <span>100</span><span>80</span><span>60</span><span>40</span><span>20</span><span>0</span>
                        </div>
                        <svg class="lines" viewBox="0 0 520 200" preserveAspectRatio="none" aria-hidden="true">
                          <g class="grid"><path d="M0 0H520M0 40H520M0 80H520M0 120H520M0 160H520M0 200H520" /></g>
                          <path class="ln ln-amber" d="M0 18 C 130 20, 200 24, 260 26 S 420 30, 520 30" />
                          <path class="ln ln-green" d="M0 30 C 120 28, 200 24, 260 22 S 420 16, 520 14" />
                          <path class="ln ln-grey" d="M0 38 C 120 34, 200 28, 260 30 S 420 34, 520 38" />
                          <path class="ln ln-blue" d="M0 58 C 120 52, 200 46, 260 44 S 420 52, 520 58" />
                          <line class="hover-line" id="hover-line" x1="260" x2="260" y1="0" y2="200" />
                        </svg>
                        <div class="tip" id="chart-tip">
                          <b id="tip-title">Tóm tắt tài liệu</b>
                          <span><i class="d-amber"></i>Nhóm 1<em id="tv1">87</em></span>
                          <span><i class="d-green"></i>Nhóm 2<em id="tv2">89</em></span>
                          <span><i class="d-grey"></i>Nhóm 3<em id="tv3">85</em></span>
                          <span><i class="d-blue"></i>Nhóm 4<em id="tv4">78</em></span>
                        </div>
                        <div class="xax">
                          <span>Bài tập prompt</span><span>Tóm tắt tài liệu</span><span>Bộ prompt cá nhân</span>
                        </div>
                      </div>
                    </div>
                    <div class="chart">
                      <div class="chart-h"><b>Phân bố điểm, Tóm tắt tài liệu</b></div>
                      <span class="sel wide">Tóm tắt tài liệu <i>⌄</i></span>
                      <div class="bars">
                        <div style="--h:9%"><i></i><span>&lt;50</span></div>
                        <div style="--h:22%"><i></i><span>60–79</span></div>
                        <div style="--h:100%"><i></i><span>80–89</span></div>
                        <div style="--h:54%"><i></i><span>90+</span></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="ask" aria-hidden="true">
        <span class="ask-ic"
          ><svg viewBox="0 0 16 16"
            ><path d="M8 1.5l1.6 4.9L14.5 8l-4.9 1.6L8 14.5l-1.6-4.9L1.5 8l4.9-1.6z" fill="currentColor" /></svg
          ></span
        >
        <span class="ask-text"><span id="ask-typed"></span><i class="caret"></i></span>
        <span class="ask-go">↑</span>
      </div>
      <div class="hs-fade" aria-hidden="true"></div>
      <div class="hs-shade" aria-hidden="true"></div>
      {#if christmasLayout === 'scene'}
        <ChristmasHero />
      {:else if christmasLayout === 'mobile'}
        <ChristmasHeroMobile />
      {/if}
    </div>
  </section>

  <CompaniesStrip />

  <section class="float" id="float" aria-label="Vì sao có VuonAI">
    <div class="float-stick">
      <div class="float-center">
        <span class="float-mark">VuonAI · Vì sao có khu vườn này</span>
        <div class="float-lines">
          <p class="float-line" data-step="0">Kiến thức AI có ở khắp nơi, <em>lộ trình</em> thì ít.</p>
          <p class="float-line" data-step="1">Xem hướng dẫn nhiều, vẫn <em>chưa làm được</em>.</p>
          <p class="float-line" data-step="2">Ở VuonAI, học đến đâu <em>làm được đến đó</em>.</p>
        </div>
        <div class="float-progress"><i></i><i></i><i></i></div>
      </div>
      <div class="orbit" id="orbit" aria-hidden="true">
        <div class="ob" data-a="0" data-r="1" data-z="40">
          <div class="ob-course">
            <span class="ob-cover"
              ><svg viewBox="0 0 120 132" aria-hidden="true"
                ><path
                  d="M16 124h88M60 124V96M60 100C48 100 41 93 41 81c12 0 19 7 19 19zM60 96c0-10 6-16 17-16 0 10-6 16-17 16z"
                /></svg
              ><b>Bộ prompt cá&nbsp;nhân</b></span
            ><span class="ob-cap">Sản phẩm Level 1 · Gieo hạt</span>
          </div>
        </div>
        <div class="ob" data-a="52" data-r="0.9" data-z="-60">
          <div class="ob-photo">
            <img src="/vuonai/gen/master-talk.jpg" alt="" /><span class="ob-tag"><i></i>Master Talk hằng tháng</span>
          </div>
        </div>
        <div class="ob" data-a="104" data-r="1.05" data-z="10">
          <div class="ob-cert">
            <span>Huy hiệu kỹ năng</span><b>Viết prompt</b><i></i><em>Mentor xác nhận</em>
          </div>
        </div>
        <div class="ob" data-a="156" data-r="0.95" data-z="70">
          <div class="ob-quiz">
            <span>Khi AI trả lời sai, bạn làm gì?</span><b class="on">Kiểm chứng nguồn <i>✓</i></b><b>Tin luôn</b>
          </div>
        </div>
        <div class="ob" data-a="208" data-r="1" data-z="-30">
          <div class="ob-tutor">
            <span class="q">Chưa biết code, học được không?</span><span class="a"
              >Được. AI ứng dụng không cần code.</span
            >
          </div>
        </div>
        <div class="ob" data-a="260" data-r="0.92" data-z="30">
          <div class="ob-ring">
            <svg viewBox="0 0 40 40"
              ><circle cx="20" cy="20" r="16" class="tr" /><circle cx="20" cy="20" r="16" class="pr" /></svg
            ><b>72%</b><span>Nhóm 2 · Level 1</span>
          </div>
        </div>
        <div class="ob" data-a="312" data-r="1.02" data-z="-70">
          <div class="ob-photo sq">
            <img src="/vuonai/gen/nhom-hoc.jpg" alt="" /><span class="ob-tag"><i></i>Nhóm học 6 đến 8 người</span>
          </div>
        </div>
      </div>
    </div>
  </section>

  <OnboardingLead />
  <TrainingInTheTicket />
  <RecordingCourseReel />

  <!-- FEATURES · bento -->
  <section class="rails bx-sec block" id="distribute" aria-label="Đồng hành trong suốt lộ trình">
    <div class="bx-head">
      <h2 class="h2" data-split>Bạn không học<br /> <span class="tone">một mình.</span></h2>
      <p class="sub" data-in>
        Mentor chữa bài theo nhóm, Master Talk mỗi tháng, phỏng vấn để xếp đúng hướng học, và một khu vườn ghi lại mọi
        thứ bạn làm được.
      </p>
    </div>
    <div class="bx-grid">
      <article class="bx bx-5" id="bx-plugins" data-in data-bx="plug">
        <div class="bx-vis">
          <div class="bx-stage" data-w="400" data-h="300">
            <div class="pi-plane">
              <svg class="bx-lines" viewBox="0 0 300 300" width="300" height="300" aria-hidden="true">
                <g class="bx-base"
                  ><path d="M48 82 V138 Q48 150 60 150 H106" /><path d="M218 48 H162 Q150 48 150 60 V106" /><path
                    d="M82 252 H138 Q150 252 150 240 V194"
                  /><path d="M252 218 V162 Q252 150 240 150 H194" /></g
                >
                <g class="bx-flow"
                  ><path pathLength="100" d="M48 82 V138 Q48 150 60 150 H106" /><path
                    pathLength="100"
                    d="M218 48 H162 Q150 48 150 60 V106"
                  /><path pathLength="100" d="M82 252 H138 Q150 252 150 240 V194" /><path
                    pathLength="100"
                    d="M252 218 V162 Q252 150 240 150 H194"
                  /></g
                >
                <g class="bx-hot"
                  ><path pathLength="100" d="M48 82 V138 Q48 150 60 150 H106" /><path
                    pathLength="100"
                    d="M218 48 H162 Q150 48 150 60 V106"
                  /><path pathLength="100" d="M82 252 H138 Q150 252 150 240 V194" /><path
                    pathLength="100"
                    d="M252 218 V162 Q252 150 240 150 H194"
                  /></g
                >
              </svg>
              <button
                type="button"
                class="pi-t"
                style="left:16px;top:16px"
                data-name="Giọt nước"
                aria-label="Thêm giọt nước vào khu vườn"
                ><svg
                  width="26"
                  height="26"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.8"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"><path d="M12 3.5s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z" /></svg
                ></button
              >
              <button
                type="button"
                class="pi-t"
                style="left:220px;top:16px"
                data-name="Một trái"
                aria-label="Thêm một trái vào khu vườn"
                ><svg
                  width="26"
                  height="26"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.8"
                  stroke-linecap="round"
                  aria-hidden="true"><path d="M12 8.5a6 6 0 1 0 0 12a6 6 0 0 0 0-12zM12 8.5c0-2.5 1.2-4 3.5-4.5" /></svg
                ></button
              >
              <button
                type="button"
                class="pi-t"
                style="left:16px;top:220px"
                data-name="Huy hiệu"
                aria-label="Thêm huy hiệu vào khu vườn"
                ><svg
                  width="26"
                  height="26"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.8"
                  stroke-linejoin="round"
                  aria-hidden="true"><circle cx="12" cy="9" r="5" /><path d="M9 13.5 8 21l4-2 4 2-1-7.5" /></svg
                ></button
              >
              <button
                type="button"
                class="pi-t"
                style="left:220px;top:220px"
                data-name="Điểm cho nhóm"
                aria-label="Thêm điểm cho nhóm"
                ><svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.8"
                  stroke-linejoin="round"
                  aria-hidden="true"><path d="M4 8h16M4 12h16M4 16h16M8 5v14M16 5v14" /></svg
                ></button
              >
              <span class="pi-core bx-ring"><img src="/home/images/logo.svg" width="40" height="29" alt="" /></span>
            </div>
            <span class="pi-chip"><i class="bx-tick"></i><b class="pi-name">Giọt nước</b>&nbsp;đã vào vườn</span>
          </div>
        </div>
        <div class="bx-txt">
          <span class="bx-lbl">Khu vườn của người học</span>
          <h3>Học thật thì cây lớn.</h3>
          <p>
            Học bài, nộp bài, giúp bạn thì nhận giọt nước. Mỗi sản phẩm được Mentor duyệt thành một trái trong vườn của
            bạn.
          </p>
        </div>
      </article>

      <article class="bx bx-7" data-in data-bx="scorm">
        <div class="bx-vis">
          <div class="bx-stage" data-w="560" data-h="300">
            <span class="sp-halo"></span>
            <svg class="bx-lines" viewBox="0 0 560 300" width="560" height="300" aria-hidden="true">
              <path class="sp-band" d="M22 166 L52 134 H508 L538 166 L508 198 H52 Z" />
              <g class="bx-base"
                ><path d="M280 100 V116 Q280 128 268 128 H122 Q110 128 110 140 V149" /><path d="M280 100 V149" /><path
                  d="M280 100 V116 Q280 128 292 128 H438 Q450 128 450 140 V149"
                /><path d="M110 183 V204 Q110 216 122 216 H268 Q280 216 280 228 V246" /><path d="M280 183 V246" /><path
                  d="M450 183 V204 Q450 216 438 216 H292 Q280 216 280 228 V246"
                /></g
              >
              <g class="bx-flow"
                ><path pathLength="100" d="M280 100 V116 Q280 128 268 128 H122 Q110 128 110 140 V149" /><path
                  pathLength="100"
                  d="M280 100 V149"
                /><path pathLength="100" d="M280 100 V116 Q280 128 292 128 H438 Q450 128 450 140 V149" /><path
                  pathLength="100"
                  d="M110 183 V204 Q110 216 122 216 H268 Q280 216 280 228 V246"
                /><path pathLength="100" d="M280 183 V246" /><path
                  pathLength="100"
                  d="M450 183 V204 Q450 216 438 216 H292 Q280 216 280 228 V246"
                /></g
              >
              <g class="bx-hot"
                ><path pathLength="100" d="M280 100 V116 Q280 128 268 128 H122 Q110 128 110 140 V149" /><path
                  pathLength="100"
                  d="M280 100 V149"
                /><path pathLength="100" d="M280 100 V116 Q280 128 292 128 H438 Q450 128 450 140 V149" /><path
                  pathLength="100"
                  d="M110 183 V204 Q110 216 122 216 H268 Q280 216 280 228 V246"
                /><path pathLength="100" d="M280 183 V246" /><path
                  pathLength="100"
                  d="M450 183 V204 Q450 216 438 216 H292 Q280 216 280 228 V246"
                /></g
              >
            </svg>
            <button type="button" class="sp-node bx-ring" aria-label="Nộp lại sản phẩm mẫu"
              ><svg
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#fff"
                stroke-width="1.7"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
                ><path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z" /><path d="M4 7.5l8 4.5 8-4.5M12 12v9" /></svg
              ></button
            >
            <span class="sp-file"
              ><span class="sp-zip">PDF</span><span
                ><b>bo-prompt-ca-nhan.pdf</b><em class="sp-src">Bài nộp của Level 1</em></span
              ></span
            >
            <span class="sp-pill" style="left:110px"
              ><svg
                width="13"
                height="13"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                aria-hidden="true"><path d="M4 18l5-5 4 3 7-8" /></svg
              >Tiến độ level<b class="sp-val" data-to="78" data-unit="%">0%</b></span
            >
            <span class="sp-pill" style="left:280px"
              ><svg
                width="13"
                height="13"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                aria-hidden="true"><circle cx="12" cy="12" r="8" /><path d="M12 8v4l3 2" /></svg
              >Điểm bài nộp<b class="sp-val" data-to="92" data-unit="%">0%</b></span
            >
            <span class="sp-pill" style="left:450px"
              ><svg
                width="13"
                height="13"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linejoin="round"
                aria-hidden="true"><circle cx="12" cy="9" r="5" /><path d="M9 13.5L8 21l4-2 4 2-1-7.5" /></svg
              >Huy hiệu<b class="sp-val" data-text="Đã cấp">&mdash;</b></span
            >
            <span class="sp-done"><i class="bx-tick"></i>Sản phẩm được duyệt</span>
          </div>
        </div>
        <div class="bx-txt">
          <span class="bx-lbl">Mentor chữa bài</span>
          <h3>Bài nộp nào cũng có người nhận xét.</h3>
          <p>
            Mentor chữa bài và hỏi đáp theo nhóm trong suốt từng đợt. Sản phẩm cuối level được duyệt thì bạn lên level.
          </p>
        </div>
      </article>

      <article class="bx bx-6" id="bx-academy" data-in data-bx="sso">
        <div class="bx-vis">
          <div class="bx-stage" data-w="520" data-h="300">
            <span class="ss-ghost ss-ghost-l"></span>
            <span class="ss-ghost ss-ghost-r"></span>
            <div class="ss-win">
              <div class="ss-bar">
                <i></i><i></i><i></i><span class="ss-url"
                  ><svg
                    width="10"
                    height="10"
                    viewBox="0 0 12 12"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.4"
                    aria-hidden="true"
                    ><rect x="2.5" y="5.5" width="7" height="5" rx="1.2" /><path d="M4 5.5V4a2 2 0 0 1 4 0v1.5" /></svg
                  ><b class="ss-domain"></b><em class="ss-caret"></em></span
                ><b class="ss-ver">&#10003; Đã phỏng vấn</b>
              </div>
              <div class="ss-body">
                <div class="ss-form">
                  <span class="ss-logo">V</span>
                  <strong>Ứng tuyển Hạt giống vườn AI</strong>
                  <span class="ss-btn"
                    ><span class="ss-btn-t">Phỏng vấn với Mentor</span><span class="ss-spin"></span></span
                  >
                  <span class="ss-sk">Xem trước lộ trình</span>
                </div>
                <div class="ss-ok">
                  <span class="ss-check"
                    ><svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#fff"
                      stroke-width="2.4"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg
                    ></span
                  >
                  <strong>Đã xếp hướng học và nhóm</strong>
                  <span class="ss-courses"><i></i><i></i><i></i></span>
                </div>
              </div>
            </div>
            <div class="ss-tool">
              <span class="ss-lbl">Hướng học</span>
              <span class="ss-sw" role="group" aria-label="Thử một màu cho khu vườn">
                <button type="button" style="--c:#2d985b" aria-label="Xanh lá đậm" class="on"></button><button
                  type="button"
                  style="--c:#73d69e"
                  aria-label="Xanh lá nhạt"
                ></button><button type="button" style="--c:#0f9d63" aria-label="Xanh ngọc"></button><button
                  type="button"
                  style="--c:#ee5a24"
                  aria-label="Cam"
                ></button>
              </span>
              <span class="ss-div"></span>
              <span class="ss-lbl">Đã xếp nhóm</span>
              <b class="ss-tog"><i></i></b>
            </div>
            <span class="bx-cur" aria-hidden="true"
              ><svg width="18" height="18" viewBox="0 0 18 18"
                ><path
                  d="M3 2l11 6.2-4.8 1.3L7 14z"
                  fill="#0e0f13"
                  stroke="#fff"
                  stroke-width="1.3"
                  stroke-linejoin="round"
                /></svg
              ></span
            >
          </div>
        </div>
        <div class="bx-txt">
          <span class="bx-lbl">Phỏng vấn đầu vào</span>
          <h3>Vào chương trình qua phỏng vấn.</h3>
          <p>Bạn trò chuyện với Mentor hoặc Master trước khi nhập học, rồi được xếp vào hướng học và nhóm phù hợp.</p>
        </div>
      </article>

      <article class="bx bx-6" id="bx-integrations" data-in data-bx="zap">
        <div class="bx-vis">
          <div class="bx-stage" data-w="440" data-h="300">
            <svg class="bx-lines" viewBox="0 0 440 300" width="440" height="300" aria-hidden="true">
              <g class="bx-base"
                ><path d="M204 122 V66 Q204 54 192 54 H156" /><path d="M236 122 V56 Q236 44 248 44 H316" /><path
                  d="M250 150 H330"
                /><path d="M190 168 H120" /><path d="M206 180 V236" /><path
                  d="M236 180 V222 Q236 234 248 234 H310"
                /></g
              >
              <g class="bx-flow"
                ><path pathLength="100" d="M204 122 V66 Q204 54 192 54 H156" /><path
                  pathLength="100"
                  d="M236 122 V56 Q236 44 248 44 H316"
                /><path pathLength="100" d="M250 150 H330" /><path pathLength="100" d="M190 168 H120" /><path
                  pathLength="100"
                  d="M206 180 V236"
                /><path pathLength="100" d="M236 180 V222 Q236 234 248 234 H310" /></g
              >
              <g class="bx-hot"
                ><path pathLength="100" d="M204 122 V66 Q204 54 192 54 H156" /><path
                  pathLength="100"
                  d="M236 122 V56 Q236 44 248 44 H316"
                /><path pathLength="100" d="M250 150 H330" /><path pathLength="100" d="M190 168 H120" /><path
                  pathLength="100"
                  d="M206 180 V236"
                /><path pathLength="100" d="M236 180 V222 Q236 234 248 234 H310" /></g
              >
              <g class="zh-ends"
                ><circle cx="156" cy="54" r="3" /><circle cx="316" cy="44" r="3" /><circle
                  cx="330"
                  cy="150"
                  r="3"
                /><circle cx="120" cy="168" r="3" /><circle cx="206" cy="236" r="3" /><circle
                  cx="310"
                  cy="234"
                  r="3"
                /></g
              >
            </svg>
            <button type="button" class="zh-core bx-ring" aria-label="Phát lại ví dụ"
              ><img src="/home/images/logo.svg" width="30" height="22" alt="" /></button
            >
            <span class="zh-evt">Master Talk tháng này</span>
            <button type="button" class="zh-chip zh-zap" style="left:62px;top:40px;width:94px"
              ><span class="zh-ic"
                ><svg width="12" height="12" viewBox="0 0 24 24" fill="#ff4f00" aria-hidden="true"
                  ><path d="M13.5 2L5 13.5h6L10 22l9-12h-6.2z" /></svg
                ></span
              >Master</button
            >
            <button type="button" class="zh-chip" style="left:316px;top:30px;width:80px"
              ><span class="zh-ic">C</span>Chuyên môn</button
            >
            <button type="button" class="zh-chip" style="left:330px;top:136px;width:86px"
              ><span class="zh-ic">?</span>Hỏi đáp</button
            >
            <button type="button" class="zh-chip" style="left:8px;top:154px;width:112px"
              ><span class="zh-ic">&#9638;</span>Khen thưởng</button
            >
            <button type="button" class="zh-chip" style="left:158px;top:236px;width:104px"
              ><span class="zh-ic">#</span>Nhóm học</button
            >
            <button type="button" class="zh-chip" style="left:310px;top:220px;width:98px"
              ><span class="zh-ic">&#9635;</span>Lịch tháng</button
            >
          </div>
        </div>
        <div class="bx-txt">
          <span class="bx-lbl">Master Talk hằng tháng</span>
          <h3>Mỗi tháng gặp Master một lần.</h3>
          <p>
            Master chia sẻ chuyên môn và kinh nghiệm thực tế. Người học và nhóm học nổi bật được vinh danh ngay tại buổi
            này.
          </p>
        </div>
      </article>
    </div>
  </section>

  <!-- 03 INTELLIGENCE · numbered cards -->
  <section class="rails grid-bg block" id="intelligence">
    <div class="intel-head">
      <div>
        <span class="tag-sm">Học bằng cách làm</span>
        <h2 class="h2 big" data-split>Học AI<br /> <span class="tone">bằng cách dùng AI.</span></h2>
      </div>
      <div class="intel-side" data-in>
        <p>Mỗi bài học là một việc thật bạn làm bằng AI. Đây là bốn việc bạn sẽ tự tay làm trong lộ trình.</p>
        <a class="btn btn-line" href="/khoa-hoc">Xem khóa học</a>
      </div>
    </div>
    <div class="ncards" id="ncards">
      <article class="nc nc-t1 on" data-demo="course" data-dur="12500">
        <span class="nc-bar"><i></i></span>
        <span class="nc-art" aria-hidden="true"
          ><svg viewBox="0 0 120 120" preserveAspectRatio="xMidYMid meet"
            ><circle
              class="ring-in"
              style="--d:.3s"
              cx="60"
              cy="60"
              r="46"
              fill="none"
              stroke="#2d985b"
              stroke-opacity=".28"
              stroke-width="5"
              stroke-linecap="round"
              pathLength="160"
              stroke-dasharray="6 4"
            /><circle
              class="ring-in"
              style="--d:.18s"
              cx="60"
              cy="60"
              r="33"
              fill="none"
              stroke="#2d985b"
              stroke-opacity=".6"
              stroke-width="6"
              stroke-linecap="round"
              pathLength="100"
              stroke-dasharray="6 4"
            /><circle
              class="ring-in"
              style="--d:.06s"
              cx="60"
              cy="60"
              r="20"
              fill="none"
              stroke="#2d985b"
              stroke-width="7"
              stroke-linecap="round"
              pathLength="60"
              stroke-dasharray="6 4"
            /><circle class="pop" cx="60" cy="60" r="8" fill="#2d985b" /></svg
          ></span
        >
        <span class="nc-num" aria-hidden="true">01.</span>
        <div class="nc-demo" aria-hidden="true">
          <div class="nd-stage" data-w="600" data-h="300">
            <div class="cw">
              <div class="cw-bar"><i></i><i></i><i></i><span>bài tập Level 1</span></div>
              <div class="cw-body">
                <aside class="cw-side">
                  <img src="/home/images/logo.svg" alt="" />
                  <b class="on">Bài tập</b><b>Bài học</b><b>Nhóm</b><b>Khu vườn</b>
                </aside>
                <div class="cw-main">
                  <div class="cg-prompt">
                    <span class="cg-q">Bạn cần AI giúp việc gì?</span>
                    <div class="cg-box"><span class="cg-text"></span><i class="caret"></i></div>
                    <div class="cg-row">
                      <span class="cg-chip">Môn · Marketing</span><span class="cg-go">✦ Tạo</span>
                    </div>
                  </div>
                  <div class="cg-plan">
                    <div class="cg-plan-h"><span>✦ Kế hoạch ôn thi</span><em class="cg-status">Đang soạn…</em></div>
                    <ol class="cg-list">
                      <li><span class="cg-n">1</span><b>Tóm tắt chương 1 đến 3</b><em>3 buổi</em><i class="ck"></i></li>
                      <li><span class="cg-n">2</span><b>Làm đề tự luyện</b><em>2 buổi</em><i class="ck"></i></li>
                      <li>
                        <span class="cg-n">3</span><b>Ôn lại phần hay sai</b><em>3 buổi</em><i class="ck"></i>
                      </li>
                      <li><span class="cg-n">✓</span><b>Tự kiểm tra</b><em>Có đáp án</em><i class="ck"></i></li>
                    </ol>
                    <div class="cg-foot">
                      <span class="cg-impl">Dùng kế hoạch này</span><span class="cg-prog"><i></i></span><em
                        class="cg-count"
                      ></em>
                    </div>
                  </div>
                  <div class="cg-course">
                    <div class="cg-cover"><span>Ôn thi cuối kỳ</span><i></i><i></i><i></i></div>
                    <b>Ôn thi cuối kỳ</b>
                    <em>8 buổi · 1 bài tự kiểm tra</em>
                    <span class="cg-ready"><i></i>Đã lưu vào bộ prompt</span>
                  </div>
                  <div class="cg-spark"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <span class="nc-idx">01 / 04</span>
        <h3>Viết prompt dùng được</h3>
        <p>Level 1: bạn mô tả đúng việc cần làm, AI soạn bản nháp, bạn kiểm tra rồi giữ lại thành bộ prompt cá nhân.</p>
      </article>

      <article class="nc nc-t2" data-demo="transcribe" data-dur="13000">
        <span class="nc-bar"><i></i></span>
        <span class="nc-art" aria-hidden="true"
          ><svg viewBox="0 0 120 120" preserveAspectRatio="xMidYMid meet"
            ><line
              class="pop"
              style="--d:0.000s"
              x1="60.00"
              y1="30.00"
              x2="60.00"
              y2="25.00"
              stroke="#fff"
              stroke-width="3"
              stroke-linecap="round"
            /><line
              class="pop"
              style="--d:0.025s"
              x1="64.69"
              y1="30.37"
              x2="67.22"
              y2="14.44"
              stroke="#fff"
              stroke-width="3"
              stroke-linecap="round"
            /><line
              class="pop"
              style="--d:0.050s"
              x1="69.27"
              y1="31.47"
              x2="71.74"
              y2="23.86"
              stroke="#fff"
              stroke-width="3"
              stroke-linecap="round"
            /><line
              class="pop"
              style="--d:0.075s"
              x1="73.62"
              y1="33.27"
              x2="76.22"
              y2="28.17"
              stroke="#fff"
              stroke-width="3"
              stroke-linecap="round"
            /><line
              class="pop"
              style="--d:0.100s"
              x1="77.63"
              y1="35.73"
              x2="83.03"
              y2="28.30"
              stroke="#fff"
              stroke-width="3"
              stroke-linecap="round"
            /><line
              class="pop"
              style="--d:0.125s"
              x1="81.21"
              y1="38.79"
              x2="88.06"
              y2="31.94"
              stroke="#fff"
              stroke-width="3"
              stroke-linecap="round"
            /><line
              class="pop"
              style="--d:0.150s"
              x1="84.27"
              y1="42.37"
              x2="98.41"
              y2="32.09"
              stroke="#fff"
              stroke-width="3"
              stroke-linecap="round"
            /><line
              class="pop"
              style="--d:0.175s"
              x1="86.73"
              y1="46.38"
              x2="91.46"
              y2="43.97"
              stroke="#fff"
              stroke-width="3"
              stroke-linecap="round"
            /><line
              class="pop"
              style="--d:0.200s"
              x1="88.53"
              y1="50.73"
              x2="101.21"
              y2="46.61"
              stroke="#fff"
              stroke-width="3"
              stroke-linecap="round"
            /><line
              class="pop"
              style="--d:0.225s"
              x1="89.63"
              y1="55.31"
              x2="95.66"
              y2="54.35"
              stroke="#fff"
              stroke-width="3"
              stroke-linecap="round"
            /><line
              class="pop"
              style="--d:0.250s"
              x1="90.00"
              y1="60.00"
              x2="97.96"
              y2="60.00"
              stroke="#fff"
              stroke-width="3"
              stroke-linecap="round"
            /><line
              class="pop"
              style="--d:0.275s"
              x1="89.63"
              y1="64.69"
              x2="101.45"
              y2="66.57"
              stroke="#fff"
              stroke-width="3"
              stroke-linecap="round"
            /><line
              class="pop"
              style="--d:0.300s"
              x1="88.53"
              y1="69.27"
              x2="98.90"
              y2="72.64"
              stroke="#fff"
              stroke-width="3"
              stroke-linecap="round"
            /><line
              class="pop"
              style="--d:0.325s"
              x1="86.73"
              y1="73.62"
              x2="102.08"
              y2="81.44"
              stroke="#fff"
              stroke-width="3"
              stroke-linecap="round"
            /><line
              class="pop"
              style="--d:0.350s"
              x1="84.27"
              y1="77.63"
              x2="88.72"
              y2="80.86"
              stroke="#fff"
              stroke-width="3"
              stroke-linecap="round"
            /><line
              class="pop"
              style="--d:0.375s"
              x1="81.21"
              y1="81.21"
              x2="87.89"
              y2="87.89"
              stroke="#fff"
              stroke-width="3"
              stroke-linecap="round"
            /><line
              class="pop"
              style="--d:0.400s"
              x1="77.63"
              y1="84.27"
              x2="81.00"
              y2="88.90"
              stroke="#fff"
              stroke-width="3"
              stroke-linecap="round"
            /><line
              class="pop"
              style="--d:0.425s"
              x1="73.62"
              y1="86.73"
              x2="78.80"
              y2="96.89"
              stroke="#fff"
              stroke-width="3"
              stroke-linecap="round"
            /><line
              class="pop"
              style="--d:0.450s"
              x1="69.27"
              y1="88.53"
              x2="73.52"
              y2="101.62"
              stroke="#fff"
              stroke-width="3"
              stroke-linecap="round"
            /><line
              class="pop"
              style="--d:0.475s"
              x1="64.69"
              y1="89.63"
              x2="66.48"
              y2="100.90"
              stroke="#fff"
              stroke-width="3"
              stroke-linecap="round"
            /><circle
              class="pop"
              style="--d:0.500s"
              cx="60.00"
              cy="96.00"
              r="2"
              fill="#fff"
              fill-opacity=".65"
            /><circle
              class="pop"
              style="--d:0.525s"
              cx="54.37"
              cy="95.56"
              r="2"
              fill="#fff"
              fill-opacity=".65"
            /><circle
              class="pop"
              style="--d:0.550s"
              cx="48.88"
              cy="94.24"
              r="2"
              fill="#fff"
              fill-opacity=".65"
            /><circle
              class="pop"
              style="--d:0.575s"
              cx="43.66"
              cy="92.08"
              r="2"
              fill="#fff"
              fill-opacity=".65"
            /><circle
              class="pop"
              style="--d:0.600s"
              cx="38.84"
              cy="89.12"
              r="2"
              fill="#fff"
              fill-opacity=".65"
            /><circle
              class="pop"
              style="--d:0.625s"
              cx="34.54"
              cy="85.46"
              r="2"
              fill="#fff"
              fill-opacity=".65"
            /><circle
              class="pop"
              style="--d:0.650s"
              cx="30.88"
              cy="81.16"
              r="2"
              fill="#fff"
              fill-opacity=".65"
            /><circle
              class="pop"
              style="--d:0.675s"
              cx="27.92"
              cy="76.34"
              r="2"
              fill="#fff"
              fill-opacity=".65"
            /><circle
              class="pop"
              style="--d:0.700s"
              cx="25.76"
              cy="71.12"
              r="2"
              fill="#fff"
              fill-opacity=".65"
            /><circle
              class="pop"
              style="--d:0.725s"
              cx="24.44"
              cy="65.63"
              r="2"
              fill="#fff"
              fill-opacity=".65"
            /><circle
              class="pop"
              style="--d:0.750s"
              cx="24.00"
              cy="60.00"
              r="2"
              fill="#fff"
              fill-opacity=".65"
            /><circle
              class="pop"
              style="--d:0.775s"
              cx="24.44"
              cy="54.37"
              r="2"
              fill="#fff"
              fill-opacity=".65"
            /><circle
              class="pop"
              style="--d:0.800s"
              cx="25.76"
              cy="48.88"
              r="2"
              fill="#fff"
              fill-opacity=".65"
            /><circle
              class="pop"
              style="--d:0.825s"
              cx="27.92"
              cy="43.66"
              r="2"
              fill="#fff"
              fill-opacity=".65"
            /><circle
              class="pop"
              style="--d:0.850s"
              cx="30.88"
              cy="38.84"
              r="2"
              fill="#fff"
              fill-opacity=".65"
            /><circle
              class="pop"
              style="--d:0.875s"
              cx="34.54"
              cy="34.54"
              r="2"
              fill="#fff"
              fill-opacity=".65"
            /><circle
              class="pop"
              style="--d:0.900s"
              cx="38.84"
              cy="30.88"
              r="2"
              fill="#fff"
              fill-opacity=".65"
            /><circle
              class="pop"
              style="--d:0.925s"
              cx="43.66"
              cy="27.92"
              r="2"
              fill="#fff"
              fill-opacity=".65"
            /><circle
              class="pop"
              style="--d:0.950s"
              cx="48.88"
              cy="25.76"
              r="2"
              fill="#fff"
              fill-opacity=".65"
            /><circle
              class="pop"
              style="--d:0.975s"
              cx="54.37"
              cy="24.44"
              r="2"
              fill="#fff"
              fill-opacity=".65"
            /><circle class="pop" cx="60" cy="60" r="15" fill="#fff" /><path
              class="pop"
              style="--d:.15s"
              d="M56 53.5v13l11-6.5z"
              fill="#2d985b"
            /></svg
          ></span
        >
        <span class="nc-num" aria-hidden="true">02.</span>
        <div class="nc-demo" aria-hidden="true">
          <div class="nd-stage" data-w="600" data-h="300">
            <div class="tv-player">
              <img src="/home/images/workshop.jpg" alt="" />
              <span class="tv-play"></span>
              <div class="tv-wave"></div>
              <div class="tv-ctrl"><span class="tv-track"><i></i></span><em class="tv-time">0:00</em></div>
              <span class="tv-dots">⋯</span>
            </div>
            <div class="tv-menu">
              <span>Sửa</span><span>Ảnh bìa</span><span class="tv-gen-item">✦ Tạo phụ đề</span>
            </div>
            <div class="tv-panel">
              <div class="tv-h"><b>Phụ đề</b><span class="tv-lang"><i>Tiếng Việt</i></span></div>
              <div class="tv-busy"><i class="spin"></i>Đang tạo phụ đề…</div>
              <ol class="tv-segs">
                <li>
                  <time>0:00</time>
                  <p></p>
                </li>
                <li>
                  <time>0:06</time>
                  <p></p>
                </li>
                <li>
                  <time>0:12</time>
                  <p></p>
                </li>
                <li>
                  <time>0:18</time>
                  <p></p>
                </li>
              </ol>
            </div>
          </div>
        </div>
        <!-- <span class="nc-ic"
          ><svg viewBox="0 0 16 16"
            ><path
              d="M2 5.5h7.5v5H2zM9.5 7.2L14 5v6l-4.5-2.2"
              fill="none"
              stroke="currentColor"
              stroke-width="1.4"
              stroke-linejoin="round"
            /></svg
          ></span
        > -->
        <span class="nc-idx">02 / 04</span>
        <h3>AI cho văn bản, hình ảnh, video</h3>
        <p>
          Level 2: bạn dùng AI làm báo cáo, bảng tính, hình ảnh và video. Ví dụ: tạo phụ đề cho một video rồi dịch sang
          ngôn ngữ khác.
        </p>
      </article>

      <article class="nc nc-t3" id="ncard-agents" data-demo="mcp" data-dur="13500">
        <span class="nc-bar"><i></i></span>
        <span class="nc-art" aria-hidden="true"
          ><svg viewBox="0 0 120 120" preserveAspectRatio="xMidYMid meet"
            ><circle cx="60" cy="60" r="44" fill="none" stroke="#fff" stroke-opacity=".12" stroke-width="1" /><line
              class="draw"
              style="--d:0.25s"
              x1="73.60"
              y1="18.15"
              x2="60"
              y2="60"
              stroke="#80daa7"
              stroke-opacity=".6"
              stroke-width="1.6"
              stroke-linecap="round"
              pathLength="100"
            /><line
              class="zap"
              style="--z:0.33s"
              x1="73.60"
              y1="18.15"
              x2="60"
              y2="60"
              stroke="#fff"
              stroke-width="2.4"
              stroke-linecap="round"
              pathLength="100"
            /><circle class="pop" style="--d:0.00s" cx="73.60" cy="18.15" r="5" fill="#80daa7" /><line
              class="draw"
              style="--d:0.35s"
              x1="104.00"
              y1="60.00"
              x2="60"
              y2="60"
              stroke="#80daa7"
              stroke-opacity=".6"
              stroke-width="1.6"
              stroke-linecap="round"
              pathLength="100"
            /><line
              class="zap"
              style="--z:0.45s"
              x1="104.00"
              y1="60.00"
              x2="60"
              y2="60"
              stroke="#fff"
              stroke-width="2.4"
              stroke-linecap="round"
              pathLength="100"
            /><circle class="pop" style="--d:0.10s" cx="104.00" cy="60.00" r="4" fill="#80daa7" /><line
              class="draw"
              style="--d:0.45s"
              x1="73.60"
              y1="101.85"
              x2="60"
              y2="60"
              stroke="#80daa7"
              stroke-opacity=".6"
              stroke-width="1.6"
              stroke-linecap="round"
              pathLength="100"
            /><line
              class="zap"
              style="--z:0.59s"
              x1="73.60"
              y1="101.85"
              x2="60"
              y2="60"
              stroke="#fff"
              stroke-width="2.4"
              stroke-linecap="round"
              pathLength="100"
            /><circle class="pop" style="--d:0.20s" cx="73.60" cy="101.85" r="6" fill="#80daa7" /><line
              class="draw"
              style="--d:0.55s"
              x1="24.40"
              y1="85.86"
              x2="60"
              y2="60"
              stroke="#80daa7"
              stroke-opacity=".6"
              stroke-width="1.6"
              stroke-linecap="round"
              pathLength="100"
            /><line
              class="zap"
              style="--z:0.72s"
              x1="24.40"
              y1="85.86"
              x2="60"
              y2="60"
              stroke="#fff"
              stroke-width="2.4"
              stroke-linecap="round"
              pathLength="100"
            /><circle class="pop" style="--d:0.30s" cx="24.40" cy="85.86" r="4" fill="#80daa7" /><line
              class="draw"
              style="--d:0.65s"
              x1="24.40"
              y1="34.14"
              x2="60"
              y2="60"
              stroke="#80daa7"
              stroke-opacity=".6"
              stroke-width="1.6"
              stroke-linecap="round"
              pathLength="100"
            /><line
              class="zap"
              style="--z:0.85s"
              x1="24.40"
              y1="34.14"
              x2="60"
              y2="60"
              stroke="#fff"
              stroke-width="2.4"
              stroke-linecap="round"
              pathLength="100"
            /><circle class="pop" style="--d:0.40s" cx="24.40" cy="34.14" r="5" fill="#80daa7" /><circle
              class="ring"
              cx="60"
              cy="60"
              r="16"
              fill="none"
              stroke="#fff"
              stroke-opacity=".35"
              stroke-width="1.5"
            /><circle class="pop" style="--d:.7s" cx="60" cy="60" r="11" fill="#fff" /></svg
          ></span
        >
        <span class="nc-num" aria-hidden="true">03.</span>
        <div class="nc-demo" aria-hidden="true">
          <div class="nd-stage" data-w="600" data-h="300">
            <div class="mc-term">
              <div class="mc-tbar"><i></i><i></i><i></i><span>agent.py</span></div>
              <div class="mc-lines"></div>
            </div>
            <div class="mc-link">
              <span class="mc-node mc-claude"><img src="/home/images/logo.svg" alt="" /></span>
              <span class="mc-beam"><i class="mc-flow"></i></span>
              <span class="mc-node mc-cio"><img src="/home/images/logo.svg" alt="" /></span>
              <em class="mc-cap">Agent</em><em class="mc-cap r">Công cụ</em>
            </div>
            <div class="mc-auth">
              <img src="/home/images/logo.svg" alt="" />
              <b>Agent muốn dùng công cụ tìm tài liệu</b>
              <span>Đọc 3 tệp trong kho tài liệu của nhóm bạn.</span>
              <div><em>Hủy</em><em class="mc-ok">Cho phép</em></div>
            </div>
            <div class="mc-course">
              <div class="mc-ch"><b>Bảng so sánh 3 tài liệu</b><span class="mc-pub">Đã kiểm thử</span></div>
              <ul>
                <li>Tìm đúng tài liệu</li>
                <li>Trích đúng ý chính</li>
                <li>Ghi rõ nguồn</li>
              </ul>
              <span class="mc-by"><img src="/home/images/logo.svg" alt="" />Agent của bạn tạo</span>
            </div>
          </div>
        </div>
        <span class="nc-idx">03 / 04</span>
        <h3>Agent và cách AI dùng công cụ</h3>
        <p>Hướng AI kỹ thuật: bạn tự xây agent biết gọi công cụ, rồi viết bộ kiểm thử để biết nó làm đúng.</p>
      </article>

      <article class="nc nc-t4" data-demo="tutor" data-dur="14000">
        <span class="nc-bar"><i></i></span>
        <span class="nc-art" aria-hidden="true"
          ><svg viewBox="0 0 120 120" preserveAspectRatio="xMidYMid meet"
            ><defs
              ><mask id="tutorDone"
                ><path
                  class="sweep"
                  d="M60 26a34 34 0 1 1-.01 0"
                  fill="none"
                  stroke="#fff"
                  stroke-width="14"
                  pathLength="100"
                /></mask
              ></defs
            ><circle
              cx="60"
              cy="60"
              r="34"
              fill="none"
              stroke="#0d2d1b"
              stroke-opacity=".18"
              stroke-width="9"
              pathLength="120"
              stroke-dasharray="1.3 1.7"
            /><circle
              cx="60"
              cy="60"
              r="34"
              fill="none"
              stroke="#0d2d1b"
              stroke-width="9"
              pathLength="120"
              stroke-dasharray="1.3 1.7"
              mask="url(#tutorDone)"
              class="done"
            /><circle class="pop" cx="60" cy="60" r="10" fill="#0d2d1b" /><g class="follow"
              ><circle class="ring" cx="60" cy="26" r="9" fill="none" stroke="#2d985b" stroke-width="1.5" /><circle
                cx="60"
                cy="26"
                r="8"
                fill="#fff"
              /><circle cx="60" cy="26" r="5" fill="#2d985b" /></g
            ></svg
          ></span
        >
        <span class="nc-num" aria-hidden="true">04.</span>
        <div class="nc-demo" aria-hidden="true">
          <div class="nd-stage" data-w="600" data-h="300">
            <div class="tu-win">
              <div class="cw-bar"><i></i><i></i><i></i><span>trợ lý của tôi</span></div>
              <div class="tu-page">
                <span class="tu-crumb">Tài liệu 3 trên 8</span>
                <b class="tu-title">Đề cương môn Marketing căn bản</b>
                <p>Mở <b>Chương 2</b> để xem phần phân khúc khách hàng.</p>
                <p class="tu-hl">Bài giữa kỳ gồm chương 1 đến 3. Lịch thi nằm ở <b>Thông báo → Lịch thi</b>.</p>
                <span class="tu-sk"></span><span class="tu-sk s"></span>
                <div class="tu-vid"><span></span><em>PDF · 12 trang</em></div>
              </div>
            </div>
            <span class="tu-fab">✦ Hỏi trợ lý</span>
            <div class="tu-panel">
              <div class="tu-ph"><b>✦ Trợ lý của tôi</b><span>Kho tài liệu</span></div>
              <div class="tu-msgs"></div>
              <div class="tu-input"><span class="tu-typed"></span><i class="caret"></i><em>↑</em></div>
            </div>
          </div>
        </div>
        <span class="nc-idx">04 / 04</span>
        <h3>Trợ lý AI riêng với kho tài liệu</h3>
        <p>
          Level 3, hướng AI ứng dụng: bạn dựng một trợ lý trả lời từ tài liệu của chính bạn và ghi rõ nó lấy từ đâu.
        </p>
      </article>
    </div>
  </section>

  <!-- 04 JOURNEY · carousel -->
  <section class="journey-sec block" id="journey">
    <div class="carousel-card">
      <div class="sec-head center">
        <h2 class="h2" data-split>Hành trình của một người học.</h2>
        <p class="sub" data-in>Từ lúc biết đến VuonAI đến ngày trình bày sản phẩm ở Demo Day, bạn đi qua năm chặng.</p>
      </div>
      <div class="car" id="car">
        <div class="car-track" id="car-track">
          <article class="slide">
            <figure class="sl-img">
              <img src="/vuonai/gen/journey-1.jpg" alt="Một bạn sinh viên xem thông tin workshop trên laptop" />
              <span class="jf jf-pill" style="--x:6%;--y:9%;--d:.15s"
                ><i class="jf-play"></i>Workshop: làm quen với AI<em>Mở</em></span
              >
              <span class="jf jf-card" style="--x:5%;--y:auto;--b:8%;--d:.3s"
                ><small>Đơn ứng tuyển</small><b>Hạt giống vườn AI</b><span class="jf-btn">Chọn hướng học</span></span
              >
              <span class="jf jf-dot" style="--x:auto;--r:8%;--y:42%;--d:.45s"
                ><svg viewBox="0 0 24 24"
                  ><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></svg
                ></span
              >
            </figure>
            <div class="sl-body">
              <span class="sl-k"
                ><img src="/home/images/logo.svg" width="18" height="13" alt="" />01 · Ứng tuyển<i>→</i></span
              >
              <h3>Biết đến VuonAI. <mark>Rồi tự ứng tuyển.</mark></h3>
              <p>
                Bạn gặp VuonAI qua một workshop, một buổi Master Talk mở hoặc lời giới thiệu. Thấy hợp thì ứng tuyển
                online và chọn hướng muốn học.
              </p>
              <div class="sl-facts">
                <span><b>Workshop</b>mở</span><span><b>Master Talk</b>mở</span><span><b>Ứng tuyển</b>online</span>
              </div>
              <a class="sl-more" href="/lo-trinh">Xem lộ trình <i>→</i></a>
            </div>
          </article>
          <article class="slide">
            <figure class="sl-img">
              <img src="/vuonai/gen/journey-2.jpg" alt="Một buổi phỏng vấn trực tuyến giữa Mentor và ứng viên" />
              <span class="jf jf-card" style="--x:6%;--y:9%;--d:.15s"
                ><small>Lịch phỏng vấn</small><b>Với Mentor hoặc Master</b><span class="jf-sent">Đã hẹn</span></span
              >
              <span class="jf jf-card jf-who" style="--x:auto;--r:6%;--y:auto;--b:9%;--d:.3s"
                ><small>Nhóm học của bạn</small><span class="jf-av"><i></i><i></i><i></i><i class="off"></i></span><span
                  class="jf-bar"><i style="--w:60%"></i></span
                ></span
              >
              <span class="jf jf-dot" style="--x:8%;--y:auto;--b:14%;--d:.45s"
                ><svg viewBox="0 0 24 24"
                  ><path d="M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1" /><path
                    d="M14 10a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1"
                  /></svg
                ></span
              >
            </figure>
            <div class="sl-body">
              <span class="sl-k"
                ><img src="/home/images/logo.svg" width="18" height="13" alt="" />02 · Phỏng vấn<i>→</i></span
              >
              <h3>Phỏng vấn đầu vào, <mark>xếp nhóm học</mark></h3>
              <p>
                Bạn trò chuyện với Mentor hoặc Master. Sau buổi này bạn được xếp vào hướng học phù hợp và một nhóm học
                có Mentor riêng.
              </p>
              <div class="sl-facts">
                <span><b>Mentor</b>hoặc Master</span><span><b>Xếp</b>hướng học</span><span><b>Xếp</b>nhóm học</span>
              </div>
              <a class="sl-more" href="/lo-trinh">Xem lộ trình <i>→</i></a>
            </div>
          </article>
          <article class="slide">
            <figure class="sl-img">
              <img src="/vuonai/gen/journey-3.jpg" alt="Một bạn học viên làm bài trên laptop" />
              <span class="jf jf-card jf-steps" style="--x:6%;--y:9%;--d:.15s"
                ><small>Tuần này</small><span class="done">Học bài online</span><span class="done">Nộp bài tập</span
                ><span class="now">Mentor chữa bài</span></span
              >
              <span class="jf jf-pill" style="--x:auto;--r:6%;--y:auto;--b:10%;--d:.3s"
                ><i class="jf-code">&lt;/&gt;</i>Học online, theo đợt 3 tháng</span
              >
            </figure>
            <div class="sl-body">
              <span class="sl-k"
                ><img src="/home/images/logo.svg" width="18" height="13" alt="" />03 · Học theo đợt<i>→</i></span
              >
              <h3>Học online, <mark>nộp bài, được chữa bài</mark></h3>
              <p>
                Mỗi đợt kéo dài 3 tháng. Bạn học bài online, nộp bài tập, và Mentor nhận xét bài của cả nhóm trong suốt
                đợt.
              </p>
              <div class="sl-facts">
                <span><b>Học</b>online</span><span><b>Mentor</b>chữa bài</span><span><b>Nhóm</b>6–8 người</span>
              </div>
              <a class="sl-more" href="/lo-trinh">Xem lộ trình <i>→</i></a>
            </div>
          </article>
          <article class="slide">
            <figure class="sl-img">
              <img src="/vuonai/gen/journey-4.jpg" alt="Một nhóm học cùng xem sản phẩm trên laptop" />
              <span class="jf jf-pill" style="--x:6%;--y:9%;--d:.15s"
                ><i class="jf-new">Duyệt</i>Sản phẩm cuối Level 1</span
              >
              <span class="jf jf-card jf-chat" style="--x:auto;--r:6%;--y:auto;--b:9%;--d:.3s"
                ><small>Mentor nhận xét</small><span class="q">Bộ prompt của em đã đạt chưa ạ?</span><span class="a"
                  >Đạt. Em lên Level 2 nhé.</span
                ></span
              >
            </figure>
            <div class="sl-body">
              <span class="sl-k"
                ><img src="/home/images/logo.svg" width="18" height="13" alt="" />04 · Lên level<i>→</i></span
              >
              <h3>Sản phẩm được duyệt, <mark>bạn lên level</mark></h3>
              <p>
                Cuối mỗi level bạn nộp một sản phẩm tự làm. Mentor duyệt thì bạn lên level tiếp theo, và sản phẩm thành
                một trái trong vườn.
              </p>
              <div class="sl-facts">
                <span><b>4</b>level</span><span><b>4</b>sản phẩm cá nhân</span><span><b>Huy hiệu</b>kỹ năng</span>
              </div>
              <a class="sl-more" href="/lo-trinh">Xem lộ trình <i>→</i></a>
            </div>
          </article>
          <article class="slide">
            <figure class="sl-img">
              <img src="/vuonai/gen/journey-5.jpg" alt="Một đội trình bày dự án tại Demo Day" />
              <span class="jf jf-card jf-cert" style="--x:6%;--y:9%;--d:.15s"
                ><span class="jf-seal"><img src="/home/images/logo.svg" alt="" /></span><span
                  ><small>Demo Day</small><b>Dự án nhóm đã trình bày</b></span
                ></span
              >
              <span class="jf jf-card jf-chart" style="--x:auto;--r:6%;--y:auto;--b:9%;--d:.3s"
                ><small>Tiến độ các đội</small><span class="jf-cols"
                  ><i style="--h:90%"></i><i style="--h:70%"></i><i class="low" style="--h:22%"></i><i style="--h:80%"
                  ></i><i class="low" style="--h:30%"></i><i style="--h:100%"></i></span
                ><span class="jf-sent">Master và Mentor kèm</span></span
              >
            </figure>
            <div class="sl-body">
              <span class="sl-k"
                ><img src="/home/images/logo.svg" width="18" height="13" alt="" />05 · Kết trái<i>→</i></span
              >
              <h3>Vườn chung, <mark>rồi Demo Day</mark></h3>
              <p>
                Hai hướng ghép đội làm dự án từ bài toán thực tế, có Master và Mentor kèm. Người học nổi bật được mời
                làm Mentor tập sự.
              </p>
              <div class="sl-facts">
                <span><b>Dự án</b>theo đội</span><span><b>Demo</b>Day</span><span><b>Mentor</b>tập sự</span>
              </div>
              <a class="sl-more" href="/lo-trinh">Xem lộ trình <i>→</i></a>
            </div>
          </article>
        </div>
        <button class="car-btn prev" type="button" aria-label="Chặng trước" id="car-prev">‹</button>
        <button class="car-btn next" type="button" aria-label="Chặng sau" id="car-next">›</button>
      </div>
      <div class="car-dots" id="car-dots" aria-hidden="true"></div>
      <a class="btn btn-blue" href="/ung-tuyen">Ứng tuyển</a>
    </div>
  </section>
  <!-- 07 DEVELOPERS -->
  <section class="rails block" id="developers">
    <div class="dev">
      <div class="dev-copy">
        <span class="tag-sm">Doanh nghiệp</span>
        <h2 class="h2" data-split>Đào tạo AI<br /> <span class="tone">theo việc thật.</span></h2>
        <p class="sub" data-in>
          VuonAI thiết kế chương trình theo công việc của từng phòng ban và đào tạo tại doanh nghiệp hoặc online. VuonAI
          chỉ đào tạo, không nhận xây phần mềm.
        </p>
        <ul class="dev-list" data-in>
          <li>
            <b>Tìm hiểu nhu cầu</b>Công việc của từng phòng ban và mức độ quen thuộc với AI.
          </li>
          <li>
            <b>Thiết kế nội dung</b>AI cho từng phòng ban, tự động hóa việc lặp lại, quy tắc dùng AI và bảo mật dữ liệu.
          </li>
          <li>
            <b>Đào tạo</b>Tại doanh nghiệp hoặc online, theo buổi hoặc theo khóa.
          </li>
          <li><b>Kết quả</b>Mỗi người áp dụng AI vào ít nhất một việc cụ thể của mình.</li>
        </ul>
      </div>
      <div class="dx" id="dx" data-in aria-label="Bốn bước đào tạo AI cho doanh nghiệp">
        <div class="dx-steps">
          <span class="dx-line"><i></i></span><button type="button" class="dx-step on" data-step="0"
            ><span class="dx-dot"
              ><b>1</b><svg viewBox="0 0 16 16" aria-hidden="true"
                ><path
                  d="M4 8.4l2.6 2.6L12 5.4"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2.2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                /></svg
              ></span
            ><span class="dx-lb">Nhu cầu</span></button
          ><button type="button" class="dx-step" data-step="1"
            ><span class="dx-dot"
              ><b>2</b><svg viewBox="0 0 16 16" aria-hidden="true"
                ><path
                  d="M4 8.4l2.6 2.6L12 5.4"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2.2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                /></svg
              ></span
            ><span class="dx-lb">Nội dung</span></button
          ><button type="button" class="dx-step" data-step="2"
            ><span class="dx-dot"
              ><b>3</b><svg viewBox="0 0 16 16" aria-hidden="true"
                ><path
                  d="M4 8.4l2.6 2.6L12 5.4"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2.2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                /></svg
              ></span
            ><span class="dx-lb">Đào tạo</span></button
          ><button type="button" class="dx-step" data-step="3"
            ><span class="dx-dot"
              ><b>4</b><svg viewBox="0 0 16 16" aria-hidden="true"
                ><path
                  d="M4 8.4l2.6 2.6L12 5.4"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2.2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                /></svg
              ></span
            ><span class="dx-lb">Kết quả</span></button
          >
        </div>
        <div class="dx-card">
          <span class="dx-notch" aria-hidden="true"></span>
          <div class="dx-pane on" data-pane="0">
            <span class="dx-h">Phòng ban</span>
            <span class="dx-field"><span class="dx-type" style="--n:17">Kế toán, 12 người</span><em>Sửa</em></span>
            <span class="dx-h">Mức quen với AI</span>
            <div class="dx-toggles">
              <span class="dx-tg" style="--t:.5s"><i></i>Đã dùng chatbot</span><span class="dx-tg" style="--t:.9s"
                ><i></i>Chưa tự động hóa</span
              >
            </div>
            <span class="dx-btn">Ghi nhận nhu cầu</span>
          </div>
          <div class="dx-pane" data-pane="1">
            <span class="dx-h">Nội dung buổi đầu</span>
            <span class="dx-field"
              ><b class="dx-verb">Buổi 1</b><span class="dx-type" style="--n:20">AI cho báo cáo tháng</span></span
            >
            <span class="dx-field"><b class="dx-verb">Buổi 2</b>Đối soát số liệu bằng AI</span>
            <div class="dx-pair">
              <span class="dx-field sm"><em>Bài tập</em>Việc thật</span><span class="dx-field sm"
                ><em>Kèm theo</em>Bảo mật</span
              >
            </div>
            <span class="dx-btn">Chốt nội dung</span>
            <span class="dx-ok"
              ><svg viewBox="0 0 16 16" aria-hidden="true"
                ><path
                  d="M4 8.4l2.6 2.6L12 5.4"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2.2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                /></svg
              >Nội dung đã chốt</span
            >
          </div>
          <div class="dx-pane" data-pane="2">
            <span class="dx-h">Hình thức</span>
            <div class="dx-toggles">
              <span class="dx-tg" style="--t:.3s"><i></i>Tại doanh nghiệp</span><span class="dx-tg" style="--t:.65s"
                ><i></i>Online</span
              ><span class="dx-tg" style="--t:1s"><i></i>Theo khóa</span>
            </div>
            <span class="dx-h">Lịch</span>
            <span class="dx-field"
              ><span class="dx-type" style="--n:21">Thứ Sáu, ba buổi liền</span><em>Dự kiến</em></span
            >
            <span class="dx-btn">Lên lịch đào tạo</span>
          </div>
          <div class="dx-pane" data-pane="3">
            <span class="dx-h">Việc đã áp dụng AI</span>
            <div class="dx-agents">
              <span style="--t:.2s">Báo cáo tháng</span><span style="--t:.45s">Trả lời email</span><span style="--t:.7s"
                >Đối soát số liệu</span
              ><span style="--t:.95s">Tóm tắt cuộc họp</span>
            </div>
            <span class="dx-h">Sau khóa</span>
            <span class="dx-field"
              ><span class="dx-type" style="--n:24">12 trên 12 người áp dụng</span><em>Đạt</em></span
            >
            <span class="dx-btn">Xem kết quả</span>
          </div>
        </div>
      </div>
    </div>
  </section>

  <Academies />

  <StoryCarousel toneWord="VuonAI." sectionClass="rails block" />

  <CtaSection />
</main>
