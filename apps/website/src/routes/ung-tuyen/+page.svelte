<script lang="ts">
  import { PageSignupCTA, PageHeader } from '$lib/components';
  import { CtaButton, NotchCard, Section, SectionHeader } from '$lib/components/ui';
  import * as Accordion from '@cio/ui/base/accordion';

  const whyStart = [
    {
      src: '/vuonai/icons/mentor.svg',
      header: 'Mentor chữa bài',
      subText: 'Hỏi đáp và nhận xét bài nộp theo nhóm trong suốt từng đợt.'
    },
    {
      src: '/vuonai/icons/san-pham.svg',
      header: 'Mỗi chặng một sản phẩm',
      subText: 'Cuối mỗi level bạn tự làm một sản phẩm thật và được Mentor nhận xét.'
    },
    {
      src: '/vuonai/icons/nhom-hoc.svg',
      header: 'Học cùng nhau',
      subText: 'Nhóm học, Master Talk hằng tháng và khu vườn giúp bạn đi đường dài.'
    }
  ];

  const steps = [
    {
      title: 'Chọn hướng học',
      subText: 'AI ứng dụng không cần biết lập trình. AI kỹ thuật học Python ngay từ Level 1.'
    },
    {
      title: 'Ứng tuyển online',
      subText: 'Điền đơn khi đợt tuyển sinh mở. Lịch sẽ công bố tại trang này.'
    },
    {
      title: 'Phỏng vấn',
      subText: 'Trò chuyện với Mentor hoặc Master. Bạn được xếp hướng học và nhóm học.'
    },
    {
      title: 'Nhập học Level 1',
      subText: 'Bắt đầu đợt học 3 tháng đầu tiên cùng nhóm của mình.'
    }
  ];

  const faqs = [
    {
      value: 'tutors',
      question: 'Tôi cần gì để ứng tuyển?',
      answer:
        'Biết dùng máy tính và internet, và sắp xếp được thời gian học cho trọn đợt 3 tháng. Hướng AI ứng dụng không cần biết lập trình.'
    },
    {
      value: 'equipment',
      question: 'Tôi cần thiết bị gì?',
      answer: 'Một máy tính có kết nối internet. Chương trình học online.'
    },
    {
      value: 'apply',
      question: 'Sau khi ứng tuyển thì sao?',
      answer:
        'Bạn được mời phỏng vấn với Mentor hoặc Master. Sau phỏng vấn, bạn được xếp hướng học và nhóm học rồi nhập học Level 1.'
    },
    {
      value: 'earn',
      question: 'Học phí bao nhiêu?',
      answer: 'Học phí tính theo level, mỗi level 3 tháng. Mức phí sẽ công bố cùng lịch tuyển sinh.'
    }
  ];
</script>

<section>
  <PageHeader className="mx-auto max-w-content px-6 md:px-10">
    <div class="grid items-center gap-12 lg:grid-cols-[1.15fr_1fr]">
      <div class="flex flex-col items-center text-center lg:items-start lg:text-left">
        <h1 class="text-display text-balance">Ứng tuyển Hạt giống vườn AI</h1>
        <p class="text-lead mt-6 max-w-[580px] text-pretty">
          Dành cho sinh viên và người mới tốt nghiệp. Đơn ứng tuyển chưa mở; lịch tuyển sinh đợt đầu sẽ công bố tại
          trang này.
        </p>

        <div class="mt-9">
          <CtaButton href="/lo-trinh">Xem lộ trình</CtaButton>
        </div>
      </div>

      <div>
        <img src="/vuonai/gen/ung-tuyen-hero.jpg" alt="" class="w-full" />
      </div>
    </div>
  </PageHeader>

  <Section class="border-b border-slate-100">
    <SectionHeader titleClass="">
      {#snippet title()}
        <span class="inline-flex items-center justify-center gap-3"> Vì sao học ở VuonAI </span>
      {/snippet}
    </SectionHeader>

    <div class="mt-16 grid gap-6 md:grid-cols-3">
      {#each whyStart as why}
        <NotchCard class="h-full items-center gap-5 bg-gray-50 text-center">
          <img src={why.src} alt="" class="size-20" />
          <div>
            <h3 class="text-card-title font-medium">{why.header}</h3>
            <p class="mt-2 text-[15px] leading-relaxed">
              {why.subText}
            </p>
          </div>
        </NotchCard>
      {/each}
    </div>
  </Section>

  <Section>
    <SectionHeader titleClass="">
      {#snippet title()}
        <span class="inline-flex items-center justify-center gap-3"> Bốn bước vào chương trình </span>
      {/snippet}
    </SectionHeader>

    <div class="mt-16 grid gap-6 md:grid-cols-2">
      {#each steps as step, i}
        <NotchCard class="h-full bg-gray-50">
          <h3 class="text-h4 flex items-center font-medium">
            <span class="rounded-tag mr-3 bg-[#F7F7F7] px-2 py-1 font-mono text-base ring-1 ring-gray-200">{i + 1}</span
            >
            {step.title}
          </h3>
          <p class="mt-4 text-base leading-relaxed text-gray-600">
            {step.subText}
          </p>
        </NotchCard>
      {/each}
    </div>
    <div class="mt-12 flex justify-center">
      <CtaButton href="/lo-trinh">So sánh hai hướng học</CtaButton>
    </div>
  </Section>

  <Section innerClass="grid gap-10 lg:grid-cols-12 lg:gap-12">
    <div class="lg:col-span-4">
      <h2 class="text-h3 text-balance lg:sticky lg:top-28">Câu hỏi thường gặp</h2>
    </div>

    <div class="lg:col-span-8">
      <Accordion.Root type="single" class="w-full">
        {#each faqs as faq}
          <Accordion.Item value={faq.value}>
            <Accordion.Trigger class="text-left">
              {faq.question}
            </Accordion.Trigger>
            <Accordion.Content>
              {faq.answer}
            </Accordion.Content>
          </Accordion.Item>
        {/each}
      </Accordion.Root>
    </div>
  </Section>

  <PageSignupCTA
    header="Xem trước lộ trình trong lúc chờ đợt tuyển sinh"
    subText="Đơn ứng tuyển chưa mở. Bạn có thể xem bốn level và sản phẩm của từng chặng."
    btnLabel="Xem lộ trình"
    link="/lo-trinh"
    demo={false}
  />
</section>
