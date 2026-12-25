<script lang="ts">
  import { onMount } from 'svelte';
  import PrototypeHead from '$lib/components/homepage/prototype-head.svelte';
  import { loadPrototypeScripts } from '$lib/utils/load-prototype-scripts';
  import { JsonLd } from 'svelte-meta-tags';
  import CtaSection from '$lib/components/homepage/cta-section.svelte';
  import StoryCarousel from '$lib/components/homepage/story-carousel.svelte';
  import { SITE_NAME, SITE_ORIGIN } from '$lib/data/site-origin';
  import { LINES } from '$lib/data/vuonai';
  import FaqSection from '$lib/components/homepage/faq-section.svelte';

  const courseSchema = LINES.map((line) => ({
    '@type': 'Course' as const,
    name: `Hạt giống vườn AI: ${line.name}`,
    description: line.promise,
    inLanguage: 'vi',
    provider: { '@type': 'EducationalOrganization' as const, name: SITE_NAME, url: SITE_ORIGIN }
  }));

  onMount(() => loadPrototypeScripts(['/home/ai-agents.js', '/home/flow.js']));
</script>

<PrototypeHead />

<JsonLd schema={courseSchema} />

<main id="top" class="ag">
  <section class="ag-hero" id="hero" aria-labelledby="ag-title">
    <div class="ag-floats" aria-hidden="true">
      <span class="ag-app a1" style="--r:-10deg;--depth:1.3;--d:0s"
        ><svg viewBox="0 0 24 24"
          ><path
            d="M4.5 5.5h15v10.5H10l-4 3.5V16H4.5z"
            fill="none"
            stroke="currentColor"
            stroke-width="1.7"
            stroke-linejoin="round"
          /><path
            d="M8 9.5h8M8 12.5h5"
            fill="none"
            stroke="currentColor"
            stroke-width="1.7"
            stroke-linecap="round"
          /></svg
        ><em>Viết prompt</em></span
      >
      <span class="ag-app a2" style="--r:8deg;--depth:1;--d:-2s"
        ><svg viewBox="0 0 24 24"
          ><path
            d="M12 2.5l8.5 4.9v9.2L12 21.5l-8.5-4.9V7.4z"
            fill="none"
            stroke="currentColor"
            stroke-width="1.7"
            stroke-linejoin="round"
          /><path
            d="M3.8 7.4L12 12l8.2-4.6M12 12v9.3"
            fill="none"
            stroke="currentColor"
            stroke-width="1.7"
            stroke-linejoin="round"
          /></svg
        ><em>Ứng dụng AI</em></span
      >
      <span class="ag-app a3" style="--r:7deg;--depth:0.8;--d:-4s"
        ><svg viewBox="0 0 24 24"
          ><path
            d="M8.5 6.5L3 12l5.5 5.5M15.5 6.5L21 12l-5.5 5.5M13.6 4.5l-3.2 15"
            fill="none"
            stroke="currentColor"
            stroke-width="1.8"
            stroke-linecap="round"
            stroke-linejoin="round"
          /></svg
        ><em>Python</em></span
      >
      <span class="ag-app a4" style="--r:-6deg;--depth:1.15;--d:-1s"
        ><svg viewBox="0 0 24 24"
          ><rect
            x="2.5"
            y="4"
            width="19"
            height="16"
            rx="3.5"
            fill="none"
            stroke="currentColor"
            stroke-width="1.8"
          /><path
            d="M7 10l3 2.5L7 15M12.5 15.5H17"
            fill="none"
            stroke="currentColor"
            stroke-width="1.8"
            stroke-linecap="round"
            stroke-linejoin="round"
          /></svg
        ><em>Chatbot</em></span
      >
    </div>

    <div class="ag-hero-copy">
      <h1 class="ag-title" id="ag-title" data-words>
        <span class="ag-switch-line"
          >Bật <button
            class="ag-switch"
            type="button"
            role="switch"
            aria-checked="false"
            aria-label="Bật câu hỏi mẫu về khóa học"><i></i></button
          ></span
        >
        <span class="">kỹ năng AI</span><br /> <span class="tone"> từng level một</span>
      </h1>
      <p class="ag-sub" data-rv>
        Hai hướng học, bốn level. Mỗi level kéo dài ba tháng và kết thúc bằng một sản phẩm bạn tự tay làm, được Mentor
        duyệt.
      </p>
      <div class="ag-hero-ctas" data-rv style="--rv:1">
        <a class="btn btn-blue btn-lg" href="#can">Xem các khóa học</a>
      </div>
    </div>

    <div class="ag-rings">
      <i class="ag-ring r1" aria-hidden="true"></i><i class="ag-ring r2" aria-hidden="true"></i><i
        class="ag-ring r3"
        aria-hidden="true"
      ></i>
      <span class="ag-ripple" aria-hidden="true"></span>
      <div class="ag-q" aria-live="polite">
        <img src="/vuonai/logo-mark-green.svg" alt="" />
        <span class="ag-q-text">Hỏi bất cứ điều gì về khóa học</span><i class="ag-q-caret" aria-hidden="true"></i>
        <span class="ag-q-send" aria-hidden="true"
          ><svg viewBox="0 0 16 16"
            ><path
              d="M8 13V3M3.5 7.5L8 3l4.5 4.5"
              fill="none"
              stroke="currentColor"
              stroke-width="1.8"
              stroke-linecap="round"
              stroke-linejoin="round"
            /></svg
          ></span
        >
      </div>
      <p class="ag-done" aria-live="polite"><b></b><span></span></p>
    </div>
  </section>

  <section class="ag-ask" id="ask" aria-labelledby="ask-title">
    <div class="ag-hub" data-rv>
      <svg class="hub-lines" viewBox="0 0 1000 1500" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="hubg" x1="0" y1="0" x2="0" y2="1"
            ><stop offset="0" stop-color="#1f6b3f" stop-opacity=".55" /><stop
              offset="1"
              stop-color="#9fd0b0"
              stop-opacity=".25"
            /></linearGradient
          >
        </defs>
        <path pathLength="1" class="hub-ln" style="--i:0" d="M128 446 C128 606 372 506 398 565" /><path
          pathLength="1"
          class="hub-ln"
          style="--i:1"
          d="M283 360 C283 520 420 420 436 565"
        /><path pathLength="1" class="hub-ln" style="--i:2" d="M445 312 C445 472 470 372 476 565" /><path
          pathLength="1"
          class="hub-ln"
          style="--i:3"
          d="M597 358 C597 518 530 418 524 565"
        /><path pathLength="1" class="hub-ln" style="--i:4" d="M745 412 C745 572 580 472 564 565" /><path
          pathLength="1"
          class="hub-ln"
          style="--i:5"
          d="M894 474 C894 634 628 534 602 565"
        /><path pathLength="1" class="hub-ln b" style="--i:0" d="M398 840 C372 930 500 980 500 1090" /><path
          pathLength="1"
          class="hub-ln b"
          style="--i:1"
          d="M436 840 C420 930 500 980 500 1090"
        /><path pathLength="1" class="hub-ln b" style="--i:2" d="M476 840 C470 930 500 980 500 1090" /><path
          pathLength="1"
          class="hub-ln b"
          style="--i:3"
          d="M524 840 C530 930 500 980 500 1090"
        /><path pathLength="1" class="hub-ln b" style="--i:4" d="M564 840 C580 930 500 980 500 1090" /><path
          pathLength="1"
          class="hub-ln b"
          style="--i:5"
          d="M602 840 C628 930 500 980 500 1090"
        />
      </svg>
      <div class="hub-tiles" aria-hidden="true">
        <span class="hub-tile" style="--x:12.8%;--y:25.7%;--i:0"
          ><img src="/vuonai/icons/ky-nang-prompt.svg" alt="" /><em>Viết prompt</em></span
        >
        <span class="hub-tile" style="--x:28.3%;--y:20%;--i:1"
          ><img src="/vuonai/icons/ky-nang-du-lieu.svg" alt="" /><em>Dữ liệu</em></span
        >
        <span class="hub-tile" style="--x:44.5%;--y:16.4%;--i:2"
          ><img src="/vuonai/icons/ky-nang-hinh-anh.svg" alt="" /><em>Hình ảnh, video</em></span
        >
        <span class="hub-tile" style="--x:59.7%;--y:19.9%;--i:3"
          ><img src="/vuonai/icons/ky-nang-tu-dong-hoa.svg" alt="" /><em>Tự động hóa</em></span
        >
        <span class="hub-tile" style="--x:74.5%;--y:23.5%;--i:4"
          ><img src="/vuonai/icons/ky-nang-chatbot.svg" alt="" /><em>Chatbot, RAG</em></span
        >
        <span class="hub-tile" style="--x:89.4%;--y:27.4%;--i:5"
          ><img src="/vuonai/icons/ky-nang-agent.svg" alt="" /><em>Agent</em></span
        >
      </div>
      <div class="hub-copy">
        <h2 class="ag-h2" id="ask-title">Sáu nhóm kỹ năng,<br /> <span class="tone">mỗi level một sản phẩm.</span></h2>
        <p class="ag-sub">
          Bạn học từ viết prompt đến tự động hóa, chatbot và agent. Cuối mỗi level, những gì đã học gộp lại thành một
          sản phẩm bạn tự làm.
        </p>
      </div>
      <div class="hub-core">
        <span class="hub-core-ic"><img src="/home/images/logo.svg" alt="" /></span>
        <b>VuonAI</b>
        <em>Học đến đâu, làm được đến đó</em>
      </div>
    </div>
  </section>

  <section class="ag-posters" id="can" aria-labelledby="pos-title">
    <div class="ag-head">
      <h2 class="ag-h2" id="pos-title" data-rv>Chọn cách học <span class="tone">hợp với bạn.</span></h2>
      <p class="ag-sub" data-rv style="--rv:1">
        Hai hướng dài hạn thuộc chương trình Hạt giống vườn AI, và workshop ngắn cho người muốn thử trước một chủ đề.
      </p>
    </div>

    <div class="pos-row">
      <article class="pos pos-a" data-rv style="--rv:0">
        <svg class="pos-art" viewBox="0 0 300 375" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id="pos-sky-a" x1="0" y1="0" x2="0" y2="1"
              ><stop offset="0" stop-color="#1f6b3f" /><stop offset=".6" stop-color="#2f8553" /><stop
                offset="1"
                stop-color="#9fd0b0"
              /></linearGradient
            >
            <linearGradient id="pos-fold-a" x1="0" y1="0" x2="1" y2="1"
              ><stop offset="0" stop-color="#fff" /><stop offset=".55" stop-color="#dcefe2" /><stop
                offset="1"
                stop-color="#9fd0b0"
              /></linearGradient
            >
          </defs>
          <rect width="300" height="375" fill="url(#pos-sky-a)" />
          <polygon class="pos-fold" fill="url(#pos-fold-a)" points="0,250 104,176 104,268 300,160 300,375 0,375" />
        </svg>
        <div class="pos-top">
          <h3>AI ứng dụng. Dùng AI thành thạo trong học tập và công việc, không cần biết lập trình.</h3>
          <span class="pos-tag">Hướng AI ứng dụng</span>
        </div>
        <div class="pos-foot"><span>Bốn level, 12 tháng</span><span>Vào qua phỏng vấn</span></div>
      </article>

      <article class="pos pos-b" data-rv style="--rv:1">
        <svg class="pos-art" viewBox="0 0 300 375" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id="pos-col" x1="0" y1="0" x2="0" y2="1"
              ><stop offset="0" stop-color="#1f6b3f" /><stop offset="1" stop-color="#6fb58a" /></linearGradient
            >
          </defs>
          <rect width="300" height="375" fill="#f1f8f3" />
          <g class="pos-cols">
            <rect x="0" y="0" width="100" height="215" fill="url(#pos-col)" />
            <rect x="100" y="0" width="100" height="215" fill="url(#pos-col)" opacity=".86" />
            <rect x="200" y="0" width="100" height="215" fill="url(#pos-col)" opacity=".72" />
          </g>
          <polygon
            class="pos-fold"
            fill="#f1f8f3"
            points="0,195 100,135 100,190 200,130 200,185 300,125 300,375 0,375"
          />
        </svg>
        <div class="pos-bottom">
          <h3>AI kỹ thuật. Tự tay xây chatbot, agent và ứng dụng AI. Python có ngay ở Level 1.</h3>
          <span class="pos-tag solid">Hướng AI kỹ thuật</span>
        </div>
        <div class="pos-foot dark"><span>Bốn level, 12 tháng</span><span>Vào qua phỏng vấn</span></div>
      </article>

      <article class="pos pos-c" data-rv style="--rv:2">
        <svg class="pos-art" viewBox="0 0 300 375" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id="pos-sky-c" x1="0" y1="0" x2="0" y2="1"
              ><stop offset="0" stop-color="#1f6b3f" /><stop offset=".65" stop-color="#267848" /><stop
                offset="1"
                stop-color="#9fd0b0"
              /></linearGradient
            >
            <linearGradient id="pos-fold-c" x1="0" y1="0" x2="1" y2="1"
              ><stop offset="0" stop-color="#fff" /><stop offset=".6" stop-color="#e3f1e7" /><stop
                offset="1"
                stop-color="#9fd0b0"
              /></linearGradient
            >
          </defs>
          <rect width="300" height="375" fill="url(#pos-sky-c)" />
          <polygon class="pos-fold" fill="url(#pos-fold-c)" points="0,330 122,222 122,300 300,196 300,375 0,375" />
        </svg>
        <div class="pos-top">
          <h3>Workshop AI ngắn hạn. Mỗi chủ đề 1 đến 3 buổi, mở cho cả người ngoài chương trình.</h3>
          <span class="pos-tag">Workshop</span>
        </div>
        <div class="pos-foot"><span>1 đến 3 buổi mỗi chủ đề</span><span>Lịch sẽ công bố</span></div>
      </article>
    </div>

    <div class="pos-cta" data-rv style="--rv:3">
      <a class="btn btn-blue btn-lg" href="/lo-trinh">Xem lộ trình bốn level</a>
    </div>
  </section>

  <section class="ag-ops" id="ops" aria-labelledby="ops-title">
    <div class="ag-head">
      <h2 class="ag-h2" id="ops-title" data-rv>Mỗi level <span class="tone">có người theo sát.</span></h2>
      <p class="ag-sub" data-rv style="--rv:1">
        Một Mentor kèm cố định một nhóm 6 đến 8 người suốt đợt học, xem tiến độ từng người và nhắc khi bạn chậm lại. Màn
        hình bên dưới là minh họa.
      </p>
    </div>

    <div class="ops-board" id="ops-board">
      <div class="ops-col">
        <div class="ops-w ops-hi" style="--i:0;--fx:-60px;--fy:-40px;--fr:-6deg;--depth:-26">
          <img src="/home/images/faces/tidewell.jpg" alt="" />
          <div class="ops-hi-pill">
            <b>Nhóm 2, Level 1</b>
            <span><em id="ops-done">0</em> bài nộp Mentor đã chữa hôm nay</span>
            <i class="ops-kebab" aria-hidden="true"><i></i><i></i><i></i></i>
          </div>
        </div>

        <div class="ops-w ops-list" style="--i:1;--fx:-80px;--fy:60px;--fr:4deg;--depth:14">
          <div class="ops-w-head">
            <span class="ops-ic" aria-hidden="true"
              ><svg viewBox="0 0 24 24"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2" /></svg></span
            >
            <div>
              <b>Ai chưa nộp bài tuần 2?</b><span class="ops-mono">nhóm 8 người</span>
            </div>
            <button class="ops-go" type="button" id="ops-refresh" aria-label="Xem lại danh sách"
              ><svg viewBox="0 0 24 24"><path d="M7 17L17 7M9 7h8v8" /></svg></button
            >
          </div>
          <ul class="ops-rows" id="ops-rows">
            <li style="--r:0">
              <button type="button" aria-pressed="false"
                ><img src="/home/images/av-e.jpg" alt="" /><span class="ops-who"
                  ><b>An</b><span class="ops-prog"><i style="--p:60%"></i><em>60%</em></span></span
                ><span class="ops-pill ok">Đúng tiến độ</span></button
              >
            </li>
            <li class="late" style="--r:1">
              <button type="button" aria-pressed="false"
                ><img src="/home/images/av-b.jpg" alt="" /><span class="ops-who"
                  ><b>Bình</b><span class="ops-prog"><i style="--p:45%"></i><em>45%</em></span></span
                ><span class="ops-pill risk">Trễ hạn</span><span class="ops-act">Nhắc</span></button
              >
            </li>
            <li style="--r:2">
              <button type="button" aria-pressed="false"
                ><img src="/home/images/av-d.jpg" alt="" /><span class="ops-who"
                  ><b>Chi</b><span class="ops-prog"><i style="--p:0%"></i><em>0%</em></span></span
                ><span class="ops-pill idle">Chưa bắt đầu</span><span class="ops-act">Nhắc</span></button
              >
            </li>
            <li style="--r:3">
              <button type="button" aria-pressed="false"
                ><img src="/home/images/av-c.jpg" alt="" /><span class="ops-who"
                  ><b>Dũng</b><span class="ops-prog"><i style="--p:85%"></i><em>85%</em></span></span
                ><span class="ops-pill ok">Đúng tiến độ</span></button
              >
            </li>
          </ul>
          <p class="ops-foot">
            <span class="ops-lbl">Tiến độ nhóm</span> Mentor thấy ai đang chậm trong một màn hình. Bấm vào người trễ hạn
            hoặc chưa bắt đầu để gửi lời nhắc.
          </p>
        </div>
      </div>

      <div class="ops-col">
        <div class="ops-w ops-gauge" style="--i:2;--fx:70px;--fy:-50px;--fr:5deg;--depth:-14">
          <div class="ops-w-head">
            <span class="ops-ic" aria-hidden="true"
              ><svg viewBox="0 0 24 24"
                ><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1.2" /></svg
              ></span
            >
            <div>
              <b id="ops-g-name">Level 1, Gieo hạt</b>
            </div>
            <button class="ops-toggle" type="button" id="ops-auto" role="switch" aria-checked="true"
              ><span>Tự nhắc hạn</span><i aria-hidden="true"
                ><svg viewBox="0 0 24 24"><path d="M12 3v8M6.4 6.6a8 8 0 1 0 11.2 0" /></svg></i
              ></button
            >
          </div>
          <span class="ops-due"
            ><svg viewBox="0 0 24 24" aria-hidden="true"
              ><circle cx="12" cy="13" r="8" /><path d="M12 9v4l2.5 2M9 2h6" /></svg
            ><b id="ops-g-due">Còn 12 ngày</b></span
          >
          <div class="ops-dial">
            <svg class="ops-ticks" id="ops-ticks" viewBox="0 0 320 180" aria-hidden="true"></svg>
            <div class="ops-read"><b id="ops-g-pct">0%</b><span id="ops-g-sub">đúng tiến độ, mục tiêu 80%</span></div>
            <span class="ops-min" aria-hidden="true">0%</span><span class="ops-max" aria-hidden="true">100%</span>
            <p class="ops-toast" id="ops-toast" role="status"></p>
          </div>
          <div class="ops-tabs" role="tablist" aria-label="Level">
            <button type="button" role="tab" aria-selected="true" data-g="0">Level 1</button>
            <button type="button" role="tab" aria-selected="false" data-g="1">Level 2</button>
            <button type="button" role="tab" aria-selected="false" data-g="2">Level 3</button>
          </div>
          <p class="ops-foot">
            <span class="ops-lbl">Tiến độ level</span> Mỗi tuần có bài học, bài nộp và hạn nộp rõ ràng. Ai chậm sẽ được nhắc
            trước hạn.
          </p>
        </div>

        <div class="ops-w ops-scenes" style="--i:3;--fx:80px;--fy:70px;--fr:-4deg;--depth:24">
          <div class="ops-tiles">
            <button class="ops-tile on" type="button" aria-pressed="true" data-t="0">
              <span class="ops-tile-ic" aria-hidden="true"
                ><svg viewBox="0 0 24 24"><path d="M3 17l6-6 4 4 8-8M15 7h6v6" /></svg></span
              >
              <i class="ops-dots2" aria-hidden="true"><i></i><i></i></i>
              <b>Bài được duyệt</b>
              <span class="ops-type" data-text="Tăng 8% trong tháng">Tăng 8% trong tháng</span>
              <em class="ops-mono">sản phẩm cuối level</em>
            </button>
            <button class="ops-tile" type="button" aria-pressed="false" data-t="1">
              <span class="ops-tile-ic" aria-hidden="true"
                ><svg viewBox="0 0 24 24"
                  ><circle cx="9" cy="8" r="3.5" /><path
                    d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6M16 5.2a3.3 3.3 0 0 1 0 6M18 14.4c2 .8 3.5 2.6 3.5 5.6"
                  /></svg
                ></span
              >
              <i class="ops-dots2" aria-hidden="true"><i></i><i></i></i>
              <b>Giọt nước</b>
              <span class="ops-swatch"><i></i>412 giọt tuần này</span>
              <em class="ops-mono">học bài, nộp bài, giúp bạn</em>
            </button>
          </div>
          <div class="ops-more">
            <span class="ops-plus" aria-hidden="true"
              ><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" /><path d="M12 8v8M8 12h8" /></svg></span
            >
            <span class="ops-more-txt"
              ><b>Trong một level có gì</b><em>Bài học, bài nộp, nhận xét và nhiều hơn</em></span
            >
            <button class="ops-see" type="button" id="ops-see" aria-expanded="false" aria-controls="ops-extra"
              >Xem hết</button
            >
          </div>
          <ul class="ops-extra" id="ops-extra" hidden>
            <li style="--c:0">Bài học hằng tuần</li>
            <li style="--c:1">Bài tập có hạn nộp</li>
            <li style="--c:2">Mentor chữa bài</li>
            <li style="--c:3">Hỏi đáp theo nhóm</li>
            <li style="--c:4">Master Talk hằng tháng</li>
            <li style="--c:5">Sản phẩm cuối level</li>
            <li style="--c:6">Huy hiệu kỹ năng</li>
            <li style="--c:7">Khu vườn của bạn</li>
            <li style="--c:8">Demo Day</li>
          </ul>
        </div>
      </div>
    </div>
  </section>

  <section class="hw" id="connect" aria-labelledby="steps-title">
    <div class="hw-card">
      <div class="hw-head">
        <span class="hw-eyebrow" data-rv>Trong ba tháng</span>
        <h2 class="hw-h2" id="steps-title" data-rv style="--rv:1">Một level diễn ra thế nào</h2>
        <p class="hw-sub" data-rv style="--rv:2">
          Ba việc lặp lại suốt một level: học bài, sửa bài theo nhận xét của Mentor, làm sản phẩm.
        </p>
      </div>

      <div class="hw-grid" id="hw">
        <div class="hw-visual" data-rv style="--rv:1">
          <div class="hw-photo"><img src="/vuonai/gen/khoa-hoc-hoc-vien.jpg" alt="" /></div>
          <span class="hw-pill" id="hw-pill">Học bài và làm bài tập</span>
          <div class="hw-float">
            <div class="hw-panel on" data-p="0">
              <b class="hw-pt">Bài tập tuần 2, Level 1</b>
              <div class="ag-code">
                <div class="ag-code-tabs" role="tablist" aria-label="Hướng học">
                  <button type="button" role="tab" aria-selected="true" data-k="ung-dung">AI ứng dụng</button>
                  <button type="button" role="tab" aria-selected="false" data-k="ky-thuat">AI kỹ thuật</button>
                </div>
                <pre id="ag-code-pre"></pre>
                <button class="ag-copy" type="button" id="ag-copy">Chép đề</button>
              </div>
            </div>
            <div class="hw-panel" data-p="1">
              <img class="hw-logo" src="/home/images/logo.svg" alt="" />
              <b class="hw-pt">Mentor đã nhận xét bài nộp của bạn</b>
              <span class="hw-ps">Thêm ví dụ mẫu vào prompt rồi nộp lại.</span>
              <div class="hw-btns"><em>Để sau</em><em class="ok">Sửa bài</em></div>
            </div>
            <div class="hw-panel" data-p="2">
              <b class="hw-pt">Sản phẩm cuối Level 1</b>
              <div class="hw-ask">
                <span>Bộ prompt cá nhân cho việc học</span><svg viewBox="0 0 16 16" aria-hidden="true"
                  ><path
                    d="M2 8l12-5-5 12-2-5z"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.3"
                    stroke-linejoin="round"
                  /></svg
                >
              </div>
              <span class="hw-ps">Mentor duyệt sản phẩm thì bạn lên Level 2.</span>
            </div>
          </div>
        </div>

        <ol class="hw-steps" data-rv style="--rv:2">
          <li class="on" tabindex="0" data-s="0">
            <span class="hw-ic"
              ><svg viewBox="0 0 24 24" aria-hidden="true"
                ><path
                  d="M4 7h16M4 12h16M4 17h10"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.7"
                  stroke-linecap="round"
                /></svg
              ></span
            >
            <div>
              <h3><span class="hw-num">01.</span> Học bài và làm bài tập</h3>
              <p>
                Mỗi tuần có bài học, bài tập và hạn nộp rõ ràng. Bạn học cùng một nhóm 6 đến 8 người, không phải tự mò
                một mình.
              </p>
            </div>
          </li>
          <li tabindex="0" data-s="1">
            <span class="hw-ic"
              ><svg viewBox="0 0 24 24" aria-hidden="true"
                ><path
                  d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6z M9 12l2.2 2.2L15.5 10"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.7"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                /></svg
              ></span
            >
            <div>
              <h3><span class="hw-num">02.</span> Mentor chữa bài</h3>
              <p>
                Mentor nhận xét bài nộp và trả lời câu hỏi của nhóm trong suốt đợt học. Bạn sửa theo nhận xét rồi nộp
                lại.
              </p>
            </div>
          </li>
          <li tabindex="0" data-s="2">
            <span class="hw-ic"
              ><svg viewBox="0 0 24 24" aria-hidden="true"
                ><path
                  d="M5 6h14v10H9l-4 3z"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.7"
                  stroke-linejoin="round"
                /></svg
              ></span
            >
            <div>
              <h3><span class="hw-num">03.</span> Nộp sản phẩm cuối level</h3>
              <p>
                Cuối level bạn nộp một sản phẩm tự làm. Mentor duyệt thì bạn lên level tiếp theo. Đóng thêm tiền không
                giúp lên level.
              </p>
            </div>
          </li>
        </ol>
      </div>

      <div class="ag-ctas center" data-rv>
        <a class="btn btn-blue btn-lg" href="/ung-tuyen">Ứng tuyển</a>
      </div>
    </div>
  </section>

  <FaqSection />
  <StoryCarousel toneWord="VuonAI." sectionClass="rails block" />
  <CtaSection />
</main>
