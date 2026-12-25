<script lang="ts">
  import { onMount } from 'svelte';
  import PrototypeHead from '$lib/components/homepage/prototype-head.svelte';
  import CompaniesStrip from '$lib/components/homepage/companies-strip.svelte';
  import CtaSection from '$lib/components/homepage/cta-section.svelte';
  import StoryCarousel from '$lib/components/homepage/story-carousel.svelte';
  import { loadPrototypeScripts } from '$lib/utils/load-prototype-scripts';

  const GARDEN_ITEMS = [
    'Giọt nước',
    'Trái',
    'Huy hiệu kỹ năng',
    'Cấp vườn',
    'Thi đua theo nhóm',
    'Khen thưởng hằng tháng',
    'Master Talk',
    'Demo Day'
  ];

  onMount(() => loadPrototypeScripts(['/home/kit.js', '/home/flow.js']));
</script>

<PrototypeHead />

<main id="top" class="kit">
  <section class="hx-split" data-hero aria-labelledby="hero-title">
    <div class="hx-split-in">
      <div class="hx-split-copy">
        <span class="k-pill k-fade" style="--d:0"><b>Khu vườn</b>Giọt nước, trái và huy hiệu</span>
        <h1 class="k-title" id="hero-title">
          <span class="ln"><span>Việc bạn làm được,</span></span>
          <span class="ln"
            ><span
              ><span class="k-dots" aria-hidden="true"
                ><i><svg viewBox="0 0 24 24"><path d="M7 17L17 7M9 7h8v8" /></svg></i><i
                  ><svg viewBox="0 0 24 24"><path d="M17 7L7 17M15 17H7V9" /></svg></i
                ></span
              >hiện trong một khu vườn.</span
            ></span
          >
        </h1>
        <p class="k-sub k-fade" style="--d:1">
          Mỗi người học có một khu vườn. Học bài, nộp bài, giúp bạn thì nhận giọt nước; mỗi sản phẩm được Mentor duyệt
          thành một trái; huy hiệu ghi nhận từng kỹ năng.
        </p>
        <div class="k-ctas k-fade" style="--d:2">
          <a class="btn btn-blue btn-lg" href="/ung-tuyen">Ứng tuyển</a><a class="btn btn-line btn-lg" href="#views"
            >Xem ba phần của khu vườn ↓</a
          >
        </div>
      </div>
      <div class="kchart" id="chart" data-hero>
        <div class="chart-top">
          <div>
            <p class="chart-num">412</p>
            <p class="chart-lab">Giọt nước của cả nhóm trong tuần này</p>
          </div>
          <button class="chart-period" type="button">Đợt: <b>Level 1</b> <span aria-hidden="true">⌄</span></button>
        </div>
        <div class="chart-chips" role="tablist" aria-label="Phần của khu vườn">
          <button type="button" class="on">Giọt nước</button><button type="button">Trái</button><button type="button"
            >Bài nộp</button
          >
        </div>
        <div class="chart-plot">
          <div class="chart-bars">
            <i class="chart-bar" style="--i:0"></i><i class="chart-bar" style="--i:1"></i><i
              class="chart-bar"
              style="--i:2"
            ></i><i class="chart-bar" style="--i:3"></i><i class="chart-bar" style="--i:4"></i><i
              class="chart-bar"
              style="--i:5"
            ></i><i class="chart-bar" style="--i:6"></i><i class="chart-bar" style="--i:7"></i><i
              class="chart-bar"
              style="--i:8"
            ></i><i class="chart-bar" style="--i:9"></i><i class="chart-bar" style="--i:10"></i><i
              class="chart-bar"
              style="--i:11"
            ></i>
          </div>
          <div class="chart-x">
            <span></span><span></span><span></span><span></span><span></span><span></span><span></span><span
            ></span><span></span><span></span><span></span><span></span>
          </div>
          <div class="chart-tip" aria-live="polite">
            <small></small><strong></strong>
            <ul></ul>
          </div>
        </div>
      </div>
    </div>
    <script type="application/json" id="chart-data">
      [
        {
          "total": "412",
          "label": "Giọt nước của cả nhóm trong tuần này",
          "period": "Level 1",
          "x": ["T1", "T2", "T3", "T4", "T5", "T6", "T7", "T8", "T9", "T10", "T11", "T12"],
          "tipLabel": "Giọt nước",
          "focus": 7,
          "bars": [28, 34, 30, 44, 40, 52, 48, 78, 58, 62, 54, 66],
          "ghost": [46, 52, 50, 64, 58, 70, 66, 92, 76, 80, 72, 84],
          "points": [
            {
              "value": "182",
              "rows": [
                ["91", "Học bài"],
                ["64", "Nộp bài"],
                ["27", "Giúp bạn"]
              ]
            },
            {
              "value": "221",
              "rows": [
                ["110", "Học bài"],
                ["77", "Nộp bài"],
                ["34", "Giúp bạn"]
              ]
            },
            {
              "value": "196",
              "rows": [
                ["98", "Học bài"],
                ["69", "Nộp bài"],
                ["29", "Giúp bạn"]
              ]
            },
            {
              "value": "286",
              "rows": [
                ["143", "Học bài"],
                ["100", "Nộp bài"],
                ["43", "Giúp bạn"]
              ]
            },
            {
              "value": "260",
              "rows": [
                ["130", "Học bài"],
                ["91", "Nộp bài"],
                ["39", "Giúp bạn"]
              ]
            },
            {
              "value": "338",
              "rows": [
                ["169", "Học bài"],
                ["118", "Nộp bài"],
                ["51", "Giúp bạn"]
              ]
            },
            {
              "value": "312",
              "rows": [
                ["156", "Học bài"],
                ["109", "Nộp bài"],
                ["47", "Giúp bạn"]
              ]
            },
            {
              "value": "412",
              "rows": [
                ["206", "Học bài"],
                ["144", "Nộp bài"],
                ["62", "Giúp bạn"]
              ]
            },
            {
              "value": "377",
              "rows": [
                ["188", "Học bài"],
                ["132", "Nộp bài"],
                ["57", "Giúp bạn"]
              ]
            },
            {
              "value": "402",
              "rows": [
                ["201", "Học bài"],
                ["141", "Nộp bài"],
                ["60", "Giúp bạn"]
              ]
            },
            {
              "value": "351",
              "rows": [
                ["176", "Học bài"],
                ["123", "Nộp bài"],
                ["52", "Giúp bạn"]
              ]
            },
            {
              "value": "398",
              "rows": [
                ["199", "Học bài"],
                ["139", "Nộp bài"],
                ["60", "Giúp bạn"]
              ]
            }
          ]
        },
        {
          "total": "4",
          "label": "Sản phẩm cá nhân qua bốn level",
          "period": "Cả lộ trình",
          "x": ["Th1", "Th2", "Th3", "Th4", "Th5", "Th6", "Th7", "Th8", "Th9", "Th10", "Th11", "Th12"],
          "tipLabel": "Trái đã có",
          "focus": 8,
          "bars": [18, 26, 52, 30, 38, 64, 42, 50, 76, 54, 62, 92],
          "ghost": [34, 42, 68, 46, 54, 80, 58, 66, 92, 70, 78, 100],
          "points": [
            {
              "value": "0",
              "rows": [
                ["Level 1", "Đang học"],
                ["Học và nộp bài", "Việc trong tháng"],
                ["0", "Dự án nhóm"]
              ]
            },
            {
              "value": "0",
              "rows": [
                ["Level 1", "Đang học"],
                ["Học và nộp bài", "Việc trong tháng"],
                ["0", "Dự án nhóm"]
              ]
            },
            {
              "value": "1",
              "rows": [
                ["Level 1", "Đang học"],
                ["Nộp sản phẩm", "Việc trong tháng"],
                ["0", "Dự án nhóm"]
              ]
            },
            {
              "value": "1",
              "rows": [
                ["Level 2", "Đang học"],
                ["Học và nộp bài", "Việc trong tháng"],
                ["0", "Dự án nhóm"]
              ]
            },
            {
              "value": "1",
              "rows": [
                ["Level 2", "Đang học"],
                ["Học và nộp bài", "Việc trong tháng"],
                ["0", "Dự án nhóm"]
              ]
            },
            {
              "value": "2",
              "rows": [
                ["Level 2", "Đang học"],
                ["Nộp sản phẩm", "Việc trong tháng"],
                ["0", "Dự án nhóm"]
              ]
            },
            {
              "value": "2",
              "rows": [
                ["Level 3", "Đang học"],
                ["Học và nộp bài", "Việc trong tháng"],
                ["0", "Dự án nhóm"]
              ]
            },
            {
              "value": "2",
              "rows": [
                ["Level 3", "Đang học"],
                ["Học và nộp bài", "Việc trong tháng"],
                ["0", "Dự án nhóm"]
              ]
            },
            {
              "value": "3",
              "rows": [
                ["Level 3", "Đang học"],
                ["Nộp sản phẩm", "Việc trong tháng"],
                ["0", "Dự án nhóm"]
              ]
            },
            {
              "value": "3",
              "rows": [
                ["Level 4", "Đang học"],
                ["Học và nộp bài", "Việc trong tháng"],
                ["0", "Dự án nhóm"]
              ]
            },
            {
              "value": "3",
              "rows": [
                ["Level 4", "Đang học"],
                ["Học và nộp bài", "Việc trong tháng"],
                ["0", "Dự án nhóm"]
              ]
            },
            {
              "value": "4",
              "rows": [
                ["Level 4", "Đang học"],
                ["Nộp sản phẩm", "Việc trong tháng"],
                ["1", "Dự án nhóm"]
              ]
            }
          ]
        },
        {
          "total": "82%",
          "label": "Bài nộp được Mentor duyệt, Nhóm 2",
          "period": "Level 1",
          "x": ["T1", "T2", "T3", "T4", "T5", "T6", "T7", "T8", "T9", "T10", "T11", "T12"],
          "tipLabel": "Bài được duyệt",
          "focus": 7,
          "bars": [62, 66, 70, 71, 74, 76, 78, 82, 80, 83, 85, 88],
          "ghost": [70, 74, 78, 79, 82, 84, 86, 90, 88, 91, 93, 96],
          "points": [
            {
              "value": "62%",
              "rows": [
                ["20", "Bài đã nộp"],
                ["2", "Bài cần sửa lại"],
                ["Thứ Sáu", "Hạn nộp"]
              ]
            },
            {
              "value": "66%",
              "rows": [
                ["21", "Bài đã nộp"],
                ["3", "Bài cần sửa lại"],
                ["Thứ Sáu", "Hạn nộp"]
              ]
            },
            {
              "value": "70%",
              "rows": [
                ["22", "Bài đã nộp"],
                ["4", "Bài cần sửa lại"],
                ["Thứ Sáu", "Hạn nộp"]
              ]
            },
            {
              "value": "71%",
              "rows": [
                ["23", "Bài đã nộp"],
                ["2", "Bài cần sửa lại"],
                ["Thứ Sáu", "Hạn nộp"]
              ]
            },
            {
              "value": "74%",
              "rows": [
                ["24", "Bài đã nộp"],
                ["3", "Bài cần sửa lại"],
                ["Thứ Sáu", "Hạn nộp"]
              ]
            },
            {
              "value": "76%",
              "rows": [
                ["20", "Bài đã nộp"],
                ["4", "Bài cần sửa lại"],
                ["Thứ Sáu", "Hạn nộp"]
              ]
            },
            {
              "value": "78%",
              "rows": [
                ["21", "Bài đã nộp"],
                ["2", "Bài cần sửa lại"],
                ["Thứ Sáu", "Hạn nộp"]
              ]
            },
            {
              "value": "82%",
              "rows": [
                ["22", "Bài đã nộp"],
                ["3", "Bài cần sửa lại"],
                ["Thứ Sáu", "Hạn nộp"]
              ]
            },
            {
              "value": "80%",
              "rows": [
                ["23", "Bài đã nộp"],
                ["4", "Bài cần sửa lại"],
                ["Thứ Sáu", "Hạn nộp"]
              ]
            },
            {
              "value": "83%",
              "rows": [
                ["24", "Bài đã nộp"],
                ["2", "Bài cần sửa lại"],
                ["Thứ Sáu", "Hạn nộp"]
              ]
            },
            {
              "value": "85%",
              "rows": [
                ["20", "Bài đã nộp"],
                ["3", "Bài cần sửa lại"],
                ["Thứ Sáu", "Hạn nộp"]
              ]
            },
            {
              "value": "88%",
              "rows": [
                ["21", "Bài đã nộp"],
                ["4", "Bài cần sửa lại"],
                ["Thứ Sáu", "Hạn nộp"]
              ]
            }
          ]
        }
      ]
    </script>
  </section>

  <CompaniesStrip heading="Những thứ bạn sẽ thấy trong khu vườn" items={GARDEN_ITEMS} />

  <section class="fc-sec" id="views" aria-label="Ba phần của khu vườn">
    <article class="fc" data-rv>
      <div class="fc-media" style="--op:50% 35%">
        <img class="fc-bg" src="/vuonai/stock/khu-vuon-1.jpg" alt="" />
        <div class="g g-top">
          <div class="g-kpis">
            <div><b data-count="412" data-suffix="">0</b><span>Giọt nước</span></div>
            <div><b data-count="23" data-suffix="">0</b><span>Bài đã nộp</span></div>
            <div><b data-count="9" data-suffix="">0</b><span>Lần giúp bạn</span></div>
          </div>
        </div>
        <div class="g g-bot g-solid">
          <div class="g-head"><b>Giọt nước đến từ đâu</b><span>Tuần này</span></div>
          <div class="g-funnel">
            <div><span>Cả tuần</span><i style="--w:100;--i:0"></i><em>412</em></div>
            <div><span>Học bài</span><i style="--w:50;--i:1"></i><em>206</em></div>
            <div><span>Nộp bài</span><i style="--w:35;--i:2"></i><em>144</em></div>
            <div><span>Giúp bạn</span><i style="--w:15;--i:3"></i><em>62</em></div>
          </div>
        </div>
      </div>
      <div class="fc-body">
        <span class="fc-pill">Giọt nước</span>
        <h3 class="fc-h">Học thật thì cây lớn.</h3>
        <p class="fc-p">
          Học bài, nộp bài, giúp bạn thì nhận giọt nước, và cây trong vườn của bạn lớn dần. Thành tích ở VuonAI chỉ đến
          từ việc học.
        </p>
        <div class="fc-feat">
          <span class="fc-feat-l">Gồm có:</span>
          <ul>
            <li>Học bài</li>
            <li>Nộp bài</li>
            <li>Giúp bạn</li>
            <li>Cây lớn dần</li>
          </ul>
        </div>
      </div>
    </article>
    <article class="fc fc-rev" data-rv>
      <div class="fc-media" style="--op:50% 40%">
        <img class="fc-bg" src="/vuonai/stock/khu-vuon-2.jpg" alt="" />
        <div class="g g-top">
          <div class="g-kpis">
            <div><b data-count="4" data-suffix="">0</b><span>Nhóm học</span></div>
            <div><b data-count="78" data-suffix="%">0%</b><span>Tiến độ</span></div>
            <div><b data-count="84" data-suffix="%">0%</b><span>Điểm trung bình</span></div>
          </div>
        </div>
        <div class="g g-bot g-solid">
          <div class="g-head"><b>Nhóm 2, Level 1</b><span>8 người</span></div>
          <div class="g-status">
            <div class="g-seg">
              <i style="--f:12;--c:#16a34a;--i:0"></i><i style="--f:22;--c:#1f6b3f;--i:1"></i><i
                style="--f:9;--c:#f59e0b;--i:2"
              ></i><i style="--f:5;--c:#e11d48;--i:3"></i>
            </div>
            <div class="g-legend">
              <span style="--c:#16a34a">Đã nộp <b>12</b></span><span style="--c:#1f6b3f">Đúng tiến độ <b>22</b></span
              ><span style="--c:#f59e0b">Chậm <b>9</b></span><span style="--c:#e11d48">Trễ hạn <b>5</b></span>
            </div>
            <div class="g-act">
              <span>2 bạn chưa nộp bài tuần 2</span><button type="button" data-remind="Đã nhắc">Nhắc cả nhóm</button>
            </div>
          </div>
        </div>
      </div>
      <div class="fc-body">
        <span class="fc-pill green">Thi đua</span>
        <h3 class="fc-h">Các nhóm học thi đua với nhau.</h3>
        <p class="fc-p">
          Các nhóm học thi đua qua từng đợt. Người học và nhóm học nổi bật được vinh danh tại Master Talk hằng tháng.
        </p>
        <div class="fc-feat">
          <span class="fc-feat-l">Gồm có:</span>
          <ul>
            <li>Thi đua theo nhóm</li>
            <li>Khen thưởng hằng tháng</li>
            <li>Master Talk</li>
          </ul>
        </div>
      </div>
    </article>
    <article class="fc" data-rv>
      <div class="fc-media" style="--op:30% 40%">
        <img class="fc-bg" src="/vuonai/stock/khu-vuon-3.jpg" alt="" />
        <div class="g g-top">
          <div class="g-kpis">
            <div><b data-count="4" data-suffix="">0</b><span>Sản phẩm cá nhân</span></div>
            <div><b data-count="1" data-suffix="">0</b><span>Dự án nhóm</span></div>
            <div><b data-count="4" data-suffix="">0</b><span>Level</span></div>
          </div>
        </div>
        <div class="g g-bot g-solid">
          <div class="g-head"><b>Tiến độ theo tuần</b><span>Level 1</span></div>
          <div class="g-drop">
            <i style="--h:100;--i:0"></i><i style="--h:94;--i:1"></i><i style="--h:89;--i:2"></i><i style="--h:85;--i:3"
            ></i><i style="--h:81;--i:4"></i><i style="--h:77;--i:5"></i><i
              style="--h:50;--i:6"
              class="mark"
              data-l="Tuần nộp bài"
            ></i><i style="--h:47;--i:7"></i><i style="--h:45;--i:8"></i><i style="--h:44;--i:9"></i>
          </div>
          <div class="g-dropx">
            <span>T1</span><span>T2</span><span>T3</span><span>T4</span><span>T5</span><span>T6</span><span>T7</span
            ><span>T8</span><span>T9</span><span>T10</span>
          </div>
        </div>
      </div>
      <div class="fc-body">
        <span class="fc-pill violet">Trái và huy hiệu</span>
        <h3 class="fc-h">Mỗi sản phẩm là một trái.</h3>
        <p class="fc-p">
          Mỗi sản phẩm được Mentor duyệt thành một trái trong vườn. Huy hiệu ghi nhận từng kỹ năng bạn đã làm được, và
          là điều kiện để lên level.
        </p>
        <div class="fc-feat">
          <span class="fc-feat-l">Gồm có:</span>
          <ul>
            <li>4 sản phẩm cá nhân</li>
            <li>1 dự án nhóm</li>
            <li>Huy hiệu kỹ năng</li>
            <li>Demo Day</li>
          </ul>
        </div>
        <a class="fc-btn" href="/ung-tuyen"
          ><span>Ứng tuyển</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg></a
        >
      </div>
    </article>
  </section>

  <StoryCarousel toneWord="VuonAI." />

  <CtaSection />
</main>
