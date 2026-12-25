<script lang="ts">
  import { onMount } from 'svelte';
  import PrototypeHead from '$lib/components/homepage/prototype-head.svelte';
  import CompaniesStrip from '$lib/components/homepage/companies-strip.svelte';
  import CtaSection from '$lib/components/homepage/cta-section.svelte';
  import StoryCarousel from '$lib/components/homepage/story-carousel.svelte';
  import { loadPrototypeScripts } from '$lib/utils/load-prototype-scripts';
  import { Button } from '@cio/ui/base/button';

  const HERO_IMAGES = [
    '/vuonai/stock/workshop-1.jpg',
    '/vuonai/stock/workshop-2.jpg',
    '/vuonai/stock/workshop-3.jpg',
    '/vuonai/stock/workshop-4.jpg',
    '/vuonai/stock/workshop-5.jpg',
    '/vuonai/stock/workshop-6.jpg'
  ];

  const WORKSHOP_TOPICS = [
    'AI cho học tập và đồ án',
    'AI cho email, báo cáo, bảng tính',
    'Nội dung và hình ảnh sản phẩm',
    'Làm quen với AI trong một buổi'
  ];

  onMount(() => loadPrototypeScripts(['/home/branded-academies.js', '/home/flow.js']));
</script>

<PrototypeHead />

<svg width="0" height="0" style="position:absolute" aria-hidden="true">
  <symbol id="m-nw" viewBox="0 0 24 24"
    ><path d="M12 1.5l2.7 7.8L22.5 12l-7.8 2.7L12 22.5l-2.7-7.8L1.5 12l7.8-2.7z" /></symbol
  >
  <symbol id="m-fl" viewBox="0 0 24 24"><path d="M3 4h18v4H3zM3 10h12v4H3zM3 16h7v4H3z" /></symbol>
  <symbol id="m-pk" viewBox="0 0 24 24"><path d="M1.5 20L9 6.5l4.2 7.3 2.6-4.3L22.5 20z" /></symbol>
  <symbol id="m-bl" viewBox="0 0 24 24"
    ><circle cx="12" cy="6.6" r="5" /><circle cx="12" cy="17.4" r="5" /><circle cx="6.6" cy="12" r="5" /><circle
      cx="17.4"
      cy="12"
      r="5"
    /></symbol
  >
  <symbol id="m-ko" viewBox="0 0 24 24"><path d="M9 2h6v7h7v6h-7v7H9v-7H2V9h7z" /></symbol>
  <symbol id="m-lu" viewBox="0 0 24 24"><path d="M12 2a10 10 0 1 0 0 20zM12 5.5a6.5 6.5 0 0 1 0 13z" /></symbol>
</svg>

<main id="top" class="ba">
  <section class="ba-hero" id="hero" aria-labelledby="ba-title">
    <div class="ba-panel">
      <div class="ba-top">
        <h1 class="ba-title" id="ba-title">
          <span class="ln"><span>Một chủ đề, 1 đến 3 buổi,</span></span>
          <span class="ln"
            ><span class="tone">dùng được ngay.</span><span class="ba-badge" aria-hidden="true" hidden
              ><svg viewBox="0 0 24 24"><use href="#m-nw" /></svg></span
            ></span
          >
        </h1>
        <div class="ba-side">
          <p>
            Workshop AI ngắn hạn mở cho mọi người quan tâm đến AI, kể cả người ngoài chương trình Hạt giống. Mỗi
            workshop kết thúc bằng một kết quả bạn mang về dùng.
          </p>
          <span class="ba-tag">Lịch sẽ công bố</span>
          <div class="ba-ctas">
            <Button href="#customise" variant="default" size="lg" style="color: white;">Xem chủ đề dự kiến</Button>
            <Button href="/hoc-phi" variant="outline" size="lg">Xem học phí</Button>
          </div>
          <p class="ba-note">Học phí tính theo từng workshop và sẽ công bố cùng lịch.</p>
        </div>
      </div>

      <div class="ba-stage" id="stage">
        <div class="ba-image-strip" aria-label="Hình ảnh lớp học">
          <div class="ba-image-track">
            {#each [...HERO_IMAGES, ...HERO_IMAGES] as image, index (index)}
              <figure class="ba-image-card" aria-hidden={index >= HERO_IMAGES.length}>
                <img src={image} alt="" loading={index < 3 ? 'eager' : 'lazy'} draggable="false" />
              </figure>
            {/each}
          </div>
        </div>

        <div class="ba-legacy" hidden aria-hidden="true">
          <span id="t-use"></span><span id="t-dom"></span><span id="t-tag"></span>
          <span id="t-use2"></span><span id="t-dom2"></span><span id="t-tag2"></span>
          <svg><use class="t-mark" href="#m-nw" /></svg>
          <canvas id="wave"></canvas>
        </div>

        <div class="st-picks" id="st-picks" hidden role="group" aria-label="Chủ đề khác">
          <span class="st-picks-k">Chủ đề khác</span>
          <div class="st-picks-row" id="st-picks-row"></div>
        </div>
      </div>

      <CompaniesStrip heading="Chủ đề workshop đang chuẩn bị" items={WORKSHOP_TOPICS} />
    </div>

    <div class="ba-cap" id="ba-cap">
      <div class="ba-cap-l">
        <span class="ba-count" id="cap-count">01 / 04</span>
        <span class="ba-use" id="cap-use">Chủ đề dự kiến</span>
      </div>
      <div class="ba-cap-m" aria-live="polite">
        <p class="ba-cap-h">
          <b id="cap-name">AI cho học tập và đồ án</b> <span id="cap-domain">dành cho sinh viên</span>
        </p>
        <p class="ba-cap-t" id="cap-text"></p>
        <ul class="ba-chips" id="cap-chips"></ul>
      </div>
      <div class="ba-cap-r">
        <button class="ba-arrow" type="button" id="reel-prev" aria-label="Chủ đề trước"
          ><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7" /></svg></button
        >
        <button class="ba-arrow" type="button" id="reel-next" aria-label="Chủ đề sau"
          ><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" /></svg></button
        >
      </div>
    </div>
  </section>

  <section class="fc-sec" id="customise" aria-label="Chủ đề và bước tiếp theo">
    <article class="fc" data-rv>
      <div class="fc-media" id="fc-brand" style="--acc:#1f6b3f">
        <img class="fc-bg" src="/vuonai/stock/workshop-chu-de.jpg" alt="" />
        <div class="fc-g fc-acad">
          <span class="fc-mark"><svg viewBox="0 0 24 24" aria-hidden="true"><use href="#m-nw" /></svg></span>
          <p>
            <b>AI cho email, báo cáo, bảng tính</b><span
              ><svg viewBox="0 0 12 12" aria-hidden="true"
                ><rect x="2.5" y="5.5" width="7" height="5" rx="1.2" /><path d="M4 5.5V4a2 2 0 0 1 4 0v1.5" /></svg
              >dành cho người đi làm</span
            >
          </p>
          <i class="fc-live">Dự kiến</i>
        </div>
      </div>
      <div class="fc-body">
        <span class="fc-pill fc-pill-blue">Chủ đề dự kiến</span>
        <h3 class="fc-h">Bốn chủ đề đang được chuẩn bị.</h3>
        <p class="fc-p">
          Mỗi chủ đề nhắm tới một nhóm người học và một việc cụ thể. Danh sách sẽ đổi theo công cụ AI mới.
        </p>
        <div class="fc-feat">
          <span class="fc-feat-l">Gồm có:</span>
          <ul>
            <li>AI cho học tập và đồ án</li>
            <li>AI cho email, báo cáo, bảng tính</li>
            <li>Nội dung và hình ảnh sản phẩm</li>
            <li>Làm quen với AI trong một buổi</li>
          </ul>
        </div>
      </div>
    </article>

    <article class="fc fc-rev" id="create" data-rv>
      <div class="fc-media" id="fc-feed-card">
        <img class="fc-bg" src="/vuonai/stock/workshop-nhom.jpg" alt="" />
        <div class="gc-feed" id="gc-feed" aria-hidden="true">
          <div class="gc-n">
            <img src="/home/images/av-a.jpg" alt="" />
            <p><b>An vào buổi 1</b><span>AI cho học tập và đồ án</span></p>
            <em>vừa xong</em>
          </div>
          <div class="gc-n">
            <img src="/home/images/av-b.jpg" alt="" />
            <p><b>Bình nộp bài thực hành</b><span>Tóm tắt một tài liệu 10 trang</span></p>
            <em>2 phút</em>
          </div>
          <div class="gc-n">
            <img src="/home/images/av-c.jpg" alt="" />
            <p><b>Chi hỏi Mentor</b><span>Kiểm chứng câu trả lời của AI</span></p>
            <em>5 phút</em>
          </div>
          <div class="gc-n">
            <img src="/home/images/av-d.jpg" alt="" />
            <p><b>Dũng hoàn thành workshop</b><span>Mang về một kế hoạch ôn thi</span></p>
            <em>8 phút</em>
          </div>
          <div class="gc-n">
            <img src="/home/images/av-e.jpg" alt="" />
            <p><b>Khoa xem chương trình Hạt giống</b><span>Lộ trình 15 tháng</span></p>
            <em>11 phút</em>
          </div>
        </div>
      </div>
      <div class="fc-body">
        <span class="fc-pill fc-pill-green">Sau workshop</span>
        <h3 class="fc-h">Thấy hợp thì đi tiếp với Hạt giống.</h3>
        <p class="fc-p">
          Workshop là nơi gặp người mới và mời họ ứng tuyển Hạt giống. Thành viên Hạt giống được ưu đãi khi học
          workshop.
        </p>
        <div class="fc-feat">
          <span class="fc-feat-l">Gồm có:</span>
          <ul>
            <li>Mở cho mọi người</li>
            <li>1 đến 3 buổi</li>
            <li>Một kết quả dùng ngay</li>
            <li>Ưu đãi cho thành viên Hạt giống</li>
          </ul>
        </div>
        <a class="fc-btn" href="/khoa-hoc"
          ><span>Xem chương trình Hạt giống</span><svg viewBox="0 0 24 24" aria-hidden="true"
            ><path d="M5 12h14M13 6l6 6-6 6" /></svg
          ></a
        >
      </div>
    </article>
  </section>

  <StoryCarousel toneWord="VuonAI." />

  <CtaSection />
</main>
