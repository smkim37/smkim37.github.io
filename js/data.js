/* All site content. See README.md for how to edit it.
 *  - A plain string is shown as is in both languages.
 *  - { en: "...", ko: "..." } switches with the language toggle.
 *  - Arrays render in order, newest first.
 *  - HTML (<b>, <a>) works only in news `text` and `profile.bio`. */

const SITE = {
  config: {
    myName: "Sumin Kim", // bolded automatically in author lists
    // Every CV link on the page uses this address. Change ?v= when the PDF is replaced.
    cv: "assets/suminkim_cv.pdf?v=20261219",
    // News shows this many of the newest items; the Show more button opens the rest.
    newsShown: 4,
  },

  ui: {
    nav: {
      about:          { en: "About",             ko: "소개" },
      news:           { en: "News",              ko: "소식" },
      education:      { en: "Education",         ko: "학력" },
      publications:   { en: "Publications",      ko: "논문" },
      workExperience: { en: "Work Experience",   ko: "경력" },
      projects:       { en: "Projects",          ko: "연구 과제" },
      patents:        { en: "Patents",           ko: "특허" },
      services:       { en: "Academic Services", ko: "학술 활동" },
      fellowships:    { en: "Fellowships & Scholarships", ko: "펠로우십 및 장학금" },
      awards:         { en: "Honors & Awards",   ko: "수상 내역" },
      talks:          { en: "Invited Talks",     ko: "초청 발표" },
      teaching:       { en: "Teaching",          ko: "강의" },
      activities:     { en: "Activities",        ko: "대외 활동" },
      athlete:        { en: "Athlete",           ko: "운동선수" },
    },
    labels: {
      skipLink:    { en: "Skip to content",            ko: "본문 바로가기" },
      cvButton:    { en: "CV",                         ko: "이력서" },
      tocTitle:    { en: "Contents",                   ko: "목차" },
      interests:   { en: "Research interests",         ko: "연구 분야" },
      abstract:    { en: "Abstract",                   ko: "초록" },
      showMore:    { en: "Show more",                  ko: "더보기" },
      showLess:    { en: "Show less",                  ko: "접기" },
      viewSelected: { en: "Selected",                  ko: "주요" },
      viewAll:     { en: "All",                        ko: "전체" },
      eqContrib:   { en: "* equal contribution",       ko: "* 공동 1저자" },
      corresp:     { en: "† corresponding author",     ko: "† 교신저자" },
      inventors:   { en: "Inventors",                  ko: "발명자" },
      backToTop:   { en: "Back to top",                ko: "맨 위로" },
      themeToggle: { en: "Toggle dark mode",           ko: "다크 모드 전환" },
      langToggle:  { en: "한국어로 보기",               ko: "View in English" },
      langButton:  { en: "KO",                         ko: "EN" },
      menuOpen:    { en: "Open menu",                  ko: "메뉴 열기" },
      menuClose:   { en: "Close menu",                 ko: "메뉴 닫기" },
    },
  },

  profile: {
    name: "Sumin Kim", // shown in English in both languages
    title: {
      en: "Ph.D. Student",
      ko: "박사과정",
    },
    lab: { en: "Visual Information Processing Lab", ko: "시각정보처리 연구실" },
    university: { en: "Seoul National University", ko: "서울대학교" },
    emailDisplay: "sumink [at] snu.ac.kr", // spam-safe display form
    location: { en: "Seoul, South Korea", ko: "대한민국 서울" },
    bio: [
      {
        en: 'I am a second-year Integrated M.S./Ph.D. student in <a href="https://gsds.snu.ac.kr" target="_blank" rel="noopener">Data Science</a> at <a href="https://en.snu.ac.kr" target="_blank" rel="noopener">Seoul National University</a>, advised by <a href="http://www.joonseok.net/home.html" target="_blank" rel="noopener">Prof. Joonseok Lee</a> at the <a href="https://vip.snu.ac.kr" target="_blank" rel="noopener">Visual Information Processing Lab</a>.',
        ko: '<a href="https://www.snu.ac.kr" target="_blank" rel="noopener">서울대학교</a> <a href="https://gsds.snu.ac.kr" target="_blank" rel="noopener">데이터사이언스</a> 석박사통합과정 2년차로, <a href="https://vip.snu.ac.kr" target="_blank" rel="noopener">시각정보처리 연구실</a>에서 <a href="http://www.joonseok.net/home.html" target="_blank" rel="noopener">이준석 교수님</a>의 지도를 받고 있습니다.',
      },
      {
        en: "My research focuses on long-form video understanding with multimodal large language models. Current models handle long videos by sampling a small subset of frames and often set aside non-visual streams, so evidence that is brief, scattered across distant moments, or carried by audio and speech is easily lost. I study how a model can instead take in a video in full, every frame together with its accompanying modalities, within a practical context and compute budget, and reason over it faithfully. More broadly, I am interested in video representations that let machines perceive and reason over multimodal signals at scale.",
        ko: "멀티모달 대규모 언어 모델을 이용한 긴 비디오 이해를 연구하고 있습니다. 현재의 모델은 긴 비디오에서 일부 프레임만 뽑아 쓰고 시각 외의 정보는 제쳐 두는 경우가 많아, 짧게 지나가거나 멀리 떨어진 순간들에 흩어져 있거나 오디오와 음성에 담긴 단서를 놓치기 쉽습니다. 저는 모델이 현실적인 컨텍스트와 연산 예산 안에서 비디오 전체, 즉 모든 프레임과 그에 수반되는 모달리티를 받아들이고 이를 충실하게 추론할 수 있는 방법을 연구합니다. 나아가 기계가 대규모 멀티모달 신호를 인지하고 추론할 수 있게 하는 비디오 표현에 관심이 있습니다.",
      },
    ],
    interests: {
      en: ["Video Understanding", "Multimodal Learning", "Representation Learning", "Computer Vision", "Deep Learning"],
      ko: ["비디오 이해", "멀티모달 학습", "표현 학습", "컴퓨터 비전", "딥러닝"],
    },
    links: [
      { icon: "email",    label: "Email",          url: "mailto:sumink@snu.ac.kr" },
      { icon: "linkedin", label: "LinkedIn",       url: "https://www.linkedin.com/in/smkim37" },
      { icon: "github",   label: "GitHub",         url: "https://github.com/smkim37" },
      { icon: "scholar",  label: "Google Scholar", url: "https://scholar.google.com/citations?user=-CnUimcAAAAJ" },
      { icon: "cv" }, // address from config.cv, label from ui.labels.cvButton
    ],
  },

  /* Program admissions, paper acceptances, and reviewer service only.
   * `highlight: true` shows the text at full strength. */
  news: [
    {
      date: { en: "Dec 2026", ko: "2026.12" },
      highlight: true,
      text: {
        en: "<b>SumComposer</b> is accepted to <b>ICLR 2027</b>!",
        ko: "<b>SumComposer</b> 논문이 <b>ICLR 2027</b>에 게재 승인되었습니다!",
      },
    },
    {
      date: { en: "Sep 2026", ko: "2026.09" },
      highlight: true,
      text: {
        en: "<b>QLVSumm</b> is accepted to <b>NeurIPS 2026</b>!",
        ko: "<b>QLVSumm</b> 논문이 <b>NeurIPS 2026</b>에 게재 승인되었습니다!",
      },
    },
    {
      date: { en: "Sep 2026", ko: "2026.09" },
      text: {
        en: "Serving as a reviewer for <b>NeurIPS</b>, <b>ICLR</b>, and <b>ICML</b>, the top-tier machine learning conferences.",
        ko: "머신러닝 분야를 대표하는 탑티어 학회 <b>NeurIPS</b>, <b>ICLR</b>, <b>ICML</b>의 리뷰어로 활동하게 되었습니다.",
      },
    },
    {
      date: { en: "Jan 2026", ko: "2026.01" },
      highlight: true,
      text: {
        en: "<b>TripleSumm</b> is accepted to <b>ICLR 2026</b>!",
        ko: "<b>TripleSumm</b> 논문이 <b>ICLR 2026</b>에 게재 승인되었습니다!",
      },
    },
    {
      date: { en: "Jun 2025", ko: "2025.06" },
      highlight: true,
      text: {
        en: "<b>SummDiff</b> is accepted to <b>ICCV 2025</b> as a <b>Highlight</b> presentation (top 2.34%)!",
        ko: "<b>SummDiff</b> 논문이 <b>ICCV 2025</b>에 <b>Highlight</b>(상위 2.34%)로 선정되었습니다!",
      },
    },
    {
      date: { en: "Mar 2025", ko: "2025.03" },
      text: {
        en: "Started the Integrated M.S./Ph.D. program at Seoul National University.",
        ko: "서울대학교에서 석박사통합과정을 시작했습니다.",
      },
    },
  ],

  education: [
    {
      school: { en: "Seoul National University", ko: "서울대학교" },
      logo: "assets/logos/snu.webp",
      degree: { en: "Integrated M.S./Ph.D. in Data Science", ko: "데이터사이언스 석박사통합과정" },
      period: { en: "Mar 2025 – Present", ko: "2025.03 – 현재" },
      location: { en: "Seoul, South Korea", ko: "대한민국 서울" },
      note: {
        en: "Advisor: Prof. Joonseok Lee, Visual Information Processing Lab",
        ko: "지도교수: 이준석, 시각정보처리 연구실",
      },
    },
    {
      school: { en: "Sungkyunkwan University", ko: "성균관대학교" },
      logo: "assets/logos/skku.webp",
      degree: { en: "B.S. in Applied Artificial Intelligence", ko: "인공지능융합 학사" },
      period: { en: "Mar 2020 – Feb 2025", ko: "2020.03 – 2025.02" },
      location: { en: "Seoul, South Korea", ko: "대한민국 서울" },
      note: { en: "GPA 4.23/4.50, Magna Cum Laude", ko: "GPA 4.23/4.50, 우등 졸업" },
    },
  ],

  /* `id` is the CV number and the anchor (#pub-c3). `award`, `image`
   * (assets/pubs/, about 5:2), and `abstract` are optional. */
  publications: [
    {
      id: "C4",
      title: "Do Not Stop at Frame Scoring: Learning to Compose Video Summaries",
      authors: "Mingu Kang*, Sumin Kim*, Minjun Kim, Sungmin Yang, U Kang, Jaegul Choo†, Yoori Oh†, and Joonseok Lee†",
      venue: "International Conference on Learning Representations, 2027",
      venueTag: "ICLR 2027",
      image: "assets/pubs/sumcomposer.webp",
      imageAlt: "Prior work scores frames and composes the summary with a fixed pipeline; offline pseudo-summary construction builds training targets, and SumComposer composes the summary segment by segment.",
      abstract: {
        en: "Video summarization is a task to extract a sequence of segments to preserve the key content of a video. Recent work on this task tends to focus only on predicting frame importance scores, leaving the segmentation and budget-constrained selection as a fixed pipeline. However, our empirical analysis reveals that a more precise importance score does not reliably translate into a better summary, suggesting that summary composition itself should be trained. Directly learning to compose a summary, however, requires structured summary-level supervision, which is prohibitive to obtain at scale. To address this bottleneck, we introduce offline pseudo-summary construction, transforming existing frame-importance annotations and video content into a structured, budget-aware pseudo-summary. We then introduce SumComposer, a model to autoregressively add a segment to the summary, conditioned on preceding selections. Once trained, it requires neither importance annotations nor language model calls to summarize a video. Our experiments verify that our pseudo-summaries are better aligned with human annotations than fixed construction, and SumComposer trained on these pseudo-labels substantially improves matching and boundary alignment over fixed composition.",
        ko: "비디오 요약은 비디오의 핵심 내용을 보존하도록 일련의 구간을 추출하는 과제입니다. 최근 연구들은 프레임 중요도 점수를 예측하는 데에만 집중하고, 구간 분할과 분량 제약 아래의 구간 선택은 고정된 파이프라인에 맡기는 경향이 있습니다. 그러나 본 논문의 실증 분석에 따르면 중요도 점수가 더 정확해진다고 해서 반드시 더 좋은 요약으로 이어지지는 않으며, 이는 요약을 구성하는 과정 자체를 학습해야 함을 시사합니다. 하지만 요약 구성을 직접 학습하려면 요약 단위의 구조화된 supervision이 필요하고, 이를 대규모로 확보하기는 매우 어렵습니다. 이 문제를 해결하기 위해, 기존의 프레임 중요도 annotation과 비디오 콘텐츠를 분량 제약을 반영한 구조화된 pseudo-summary로 변환하는 오프라인 pseudo-summary 구축 방법을 제안합니다. 이어서 앞서 선택한 구간들을 조건으로 요약에 구간을 하나씩 autoregressive하게 추가하는 모델 SumComposer를 제안합니다. 학습을 마친 SumComposer는 비디오를 요약할 때 중요도 annotation도, 언어 모델 호출도 필요로 하지 않습니다. 실험을 통해 제안한 pseudo-summary가 고정된 방식으로 구성한 요약보다 사람의 annotation에 더 잘 부합함을 확인하였으며, 이 pseudo-label로 학습한 SumComposer가 고정된 구성 방식에 비해 matching과 boundary alignment를 크게 향상시킴을 보였습니다.",
      },
      links: [
        { label: "Paper", url: "https://openreview.net/forum?id=IfND4Uw8qO" },
      ],
    },
    {
      id: "C3",
      title: "From Matching to Reasoning: Query-Aware Long Video Summarization",
      authors: "Mingu Kang, Sumin Kim, Hyunjin Lee, Sungmin Yang, Yoori Oh†, and Joonseok Lee†",
      venue: "Conference on Neural Information Processing Systems, 2026",
      venueTag: "NeurIPS 2026",
      image: "assets/pubs/qlvsumm.webp",
      imageAlt: "Two queries about the same flight accident, its cause and its result, lead to different summaries.",
      abstract: {
        en: "Query-aware video summarization (QVS) aims to select a concise set of moments relevant to a textual query in the context of the entire video. In long videos, addressing a query can require complementary evidence dispersed across distant moments. When such evidence must be combined under a limited summary budget, the usefulness of an additional segment depends not only on its relevance to the query, but also on which query-relevant information is already covered. We propose QLVSumm, which models this query-aware composition process through successive segment selections conditioned on the query, full video context, and partial summary. The model learns from unordered reference summaries while conditioning on its own selections, accommodating multiple valid selection orders. We introduce LQVS, a large-scale benchmark pairing long videos with multiple open-vocabulary queries and budget-constrained extractive summaries. By pairing each video with multiple queries, LQVS also enables evaluation of how summaries vary across different information needs. Query Disentanglement Consistency (QDC) complements per-query evaluation by measuring whether queries with more similar reference summaries also have more similar predicted summaries within the same video. Experiments on LQVS demonstrate state-of-the-art performance and stronger cross-query consistency, with gains on queries requiring evidence from multiple parts of a video.",
        ko: "질의 기반 비디오 요약(Query-aware Video Summarization, QVS)은 비디오 전체의 맥락 속에서 텍스트 질의와 관련된 순간들을 간결하게 골라내는 과제입니다. 긴 비디오에서는 하나의 질의에 답하기 위해 서로 멀리 떨어진 순간들에 흩어져 있는 상호보완적인 근거가 필요할 수 있습니다. 이러한 근거를 제한된 요약 분량 안에서 조합해야 할 때, 새로 추가할 구간의 유용성은 질의와의 관련성뿐 아니라 질의와 관련된 정보 가운데 무엇이 이미 요약에 담겼는지에도 좌우됩니다. 본 논문에서는 질의, 비디오 전체 맥락, 그리고 지금까지 구성된 부분 요약을 조건으로 구간을 차례로 선택함으로써 이러한 질의 기반 요약 구성 과정을 모델링하는 QLVSumm을 제안합니다. 모델은 순서가 정해지지 않은 정답 요약으로부터 학습하면서 자신이 앞서 선택한 구간을 조건으로 삼기 때문에, 타당한 선택 순서가 여러 가지인 경우도 수용할 수 있습니다. 또한 긴 비디오에 여러 개의 open-vocabulary 질의와 분량 제약이 있는 추출 요약을 짝지은 대규모 벤치마크 LQVS를 소개합니다. LQVS는 비디오마다 여러 질의를 짝지어, 정보 요구가 달라질 때 요약이 어떻게 달라지는지도 평가할 수 있게 합니다. 아울러 Query Disentanglement Consistency(QDC)는 같은 비디오 안에서 정답 요약이 비슷한 질의일수록 예측 요약도 비슷한지를 측정하여 질의별 평가를 보완합니다. LQVS에서의 실험 결과, QLVSumm은 state-of-the-art 성능과 더 높은 질의 간 일관성을 보였으며, 특히 비디오의 여러 부분에서 근거를 모아야 하는 질의에서 성능이 향상되었습니다.",
      },
      links: [
        { label: "Website", url: "https://rkdrn79.github.io/QLVSumm-page" },
      ],
    },
    {
      id: "C2",
      title: "TripleSumm: Adaptive Triple-Modality Fusion for Video Summarization",
      authors: "Sumin Kim*, Hyemin Jeong*, Mingu Kang*, Yejin Kim, Yoori Oh†, and Joonseok Lee†",
      venue: "International Conference on Learning Representations, 2026",
      venueTag: "ICLR 2026",
      image: "assets/pubs/triplesumm.webp",
      imageAlt: "Qualitative examples on MoSu: fusion attention weights over visual, text, and audio shift across each video, and the predicted summaries are compared with the ground truth and prior methods.",
      abstract: {
        en: "The exponential growth of video content necessitates effective video summarization to efficiently extract key information from long videos. However, current approaches struggle to fully comprehend complex videos, primarily because they employ static or modality-agnostic fusion strategies. These methods fail to account for the dynamic, frame-dependent variations in modality saliency inherent in video data. To overcome these limitations, we propose TripleSumm, a novel architecture that adaptively weights and fuses the contributions of visual, text, and audio modalities at the frame level. Furthermore, a significant bottleneck for research into multimodal video summarization has been the lack of comprehensive benchmarks. Addressing this bottleneck, we introduce MoSu (Most Replayed Multimodal Video Summarization), the first large-scale benchmark that provides all three modalities. Extensive experiments demonstrate that TripleSumm achieves state-of-the-art performance, outperforming existing methods by a significant margin on four benchmarks, including MoSu.",
        ko: "비디오 콘텐츠가 기하급수적으로 늘어나면서, 긴 비디오에서 핵심 정보를 효율적으로 추출하는 비디오 요약 기술의 필요성이 커지고 있습니다. 그러나 기존 방법들은 고정된 방식이나 모달리티를 구분하지 않는 융합 전략을 사용하기 때문에 복잡한 비디오를 충분히 이해하는 데 한계가 있습니다. 이러한 방법들은 프레임마다 중요한 모달리티가 동적으로 달라진다는 비디오 데이터의 고유한 특성을 반영하지 못합니다. 이러한 한계를 극복하기 위해, 시각, 텍스트, 오디오 모달리티의 기여도를 프레임 단위로 적응적으로 가중하고 융합하는 새로운 아키텍처 TripleSumm을 제안합니다. 한편 멀티모달 비디오 요약 연구에서는 포괄적인 벤치마크의 부재가 큰 걸림돌이었습니다. 이를 해결하기 위해 세 가지 모달리티를 모두 제공하는 최초의 대규모 벤치마크 MoSu(Most Replayed Multimodal Video Summarization)를 소개합니다. 광범위한 실험을 통해 TripleSumm이 MoSu를 포함한 네 개의 벤치마크에서 기존 방법들을 큰 폭으로 앞서며 state-of-the-art 성능을 달성함을 보였습니다.",
      },
      links: [
        { label: "Paper",   url: "https://openreview.net/pdf?id=x74NsHGywD" },
        { label: "arXiv",   url: "https://arxiv.org/abs/2603.01169" },
        { label: "Website", url: "https://smkim37.github.io/TripleSumm-page" },
        { label: "Code",    url: "https://github.com/smkim37/TripleSumm" },
        { label: "Dataset", url: "https://huggingface.co/datasets/hminjeong/TripleSumm-MoSu" },
      ],
    },
    {
      id: "C1",
      title: "SummDiff: Generative Modeling of Video Summarization with Diffusion",
      authors: "Kwanseok Kim*, Jaehoon Hahm*, Sumin Kim, Jinhwan Sul, Byunghak Kim, and Joonseok Lee†",
      venue: "International Conference on Computer Vision, 2025",
      venueTag: "ICCV 2025",
      award: { en: "Highlight Presentation (263/11,239 = 2.34%)", ko: "Highlight 발표 (263/11,239 = 2.34%)" },
      image: "assets/pubs/summdiff.webp",
      imageAlt: "SummDiff pipeline: a video encoder conditions a diffusion denoiser that generates frame importance scores.",
      abstract: {
        en: "Video summarization is a task of shortening a video by choosing a subset of frames while preserving its essential moments. Despite the innate subjectivity of the task, previous works have deterministically regressed to an averaged frame score over multiple raters, ignoring the inherent subjectivity of what constitutes a good summary. We propose a novel problem formulation by framing video summarization as a conditional generation task, allowing a model to learn the distribution of good summaries and to generate multiple plausible summaries that better reflect varying human perspectives. Adopting diffusion models for the first time in video summarization, our proposed method, SummDiff, dynamically adapts to visual contexts and generates multiple candidate summaries conditioned on the input video. Extensive experiments demonstrate that SummDiff not only achieves the state-of-the-art performance on various benchmarks but also produces summaries that closely align with individual annotator preferences. Moreover, we provide a deeper insight with novel metrics from an analysis of the knapsack, which is an important last step of generating summaries but has been overlooked in evaluation.",
        ko: "비디오 요약은 핵심적인 순간을 보존하면서 일부 프레임만 선택해 비디오를 짧게 줄이는 과제입니다. 이 과제는 본질적으로 주관적임에도, 기존 연구들은 여러 평가자의 점수를 평균한 프레임 점수를 결정론적으로 회귀하는 방식을 취해 무엇이 좋은 요약인지에 대한 주관성을 반영하지 못했습니다. 본 논문에서는 비디오 요약을 조건부 생성 과제로 새롭게 정의하여, 모델이 좋은 요약의 분포를 학습하고 사람마다 다른 관점을 더 잘 반영하는 여러 개의 그럴듯한 요약을 생성할 수 있도록 합니다. 비디오 요약에 diffusion 모델을 처음으로 도입한 SummDiff는 시각적 맥락에 동적으로 적응하며, 입력 비디오를 조건으로 여러 개의 후보 요약을 생성합니다. 광범위한 실험을 통해 SummDiff가 다양한 벤치마크에서 state-of-the-art 성능을 달성할 뿐 아니라 개별 평가자의 선호에 가까운 요약을 생성함을 보였습니다. 나아가 요약 생성의 중요한 마지막 단계임에도 평가에서 간과되어 온 knapsack 과정을 분석하고, 이를 바탕으로 한 새로운 평가 지표로 더 깊은 통찰을 제공합니다.",
      },
      links: [
        { label: "Paper",   url: "https://openaccess.thecvf.com/content/ICCV2025/papers/Kim_SummDiff_Generative_Modeling_of_Video_Summarization_with_Diffusion_ICCV_2025_paper.pdf" },
        { label: "arXiv",   url: "https://arxiv.org/abs/2510.08458" },
        { label: "Website", url: "https://jaehoon-hahm.github.io/summdiff-page" },
        { label: "Code",    url: "https://github.com/Kwanseok-K/SummDiff" },
      ],
    },
  ],

  experience: [
    {
      role: { en: "AI Researcher", ko: "AI 연구원" },
      logo: "assets/logos/snu.webp",
      org: {
        en: "Visual Information Processing Lab, Seoul National University",
        ko: "서울대학교 시각정보처리 연구실",
      },
      period: { en: "Feb 2024 – Present", ko: "2024.02 – 현재" },
      location: { en: "Seoul, South Korea", ko: "대한민국 서울" },
      desc: {
        en: "Research on video understanding and multimodal learning. Joined as an undergraduate research intern and continued into the Integrated M.S./Ph.D. program in Mar 2025.",
        ko: "비디오 이해와 멀티모달 학습을 연구하고 있습니다. 학부연구생으로 합류해 2025년 3월부터 석박사통합과정으로 연구를 이어가고 있습니다.",
      },
    },
    {
      role: { en: "Research Intern", ko: "연구 인턴" },
      logo: "assets/logos/kist.webp",
      org: {
        en: "AI & Robotics Institute, Korea Institute of Science and Technology (KIST)",
        ko: "한국과학기술연구원(KIST) AI로봇연구소",
      },
      period: { en: "Feb 2023 – Jun 2023", ko: "2023.02 – 2023.06" },
      location: { en: "Seoul, South Korea", ko: "대한민국 서울" },
      desc: {
        en: "Investigated parameter-efficient adaptation for video understanding, balancing efficiency and model performance.",
        ko: "비디오 이해를 위한 파라미터 효율적 적응 기법을 연구하며, 효율성과 모델 성능 간의 균형을 맞췄습니다.",
      },
    },
  ],

  projects: [
    {
      name: { en: "Multi-modal Fusion for Video Summarization", ko: "멀티모달 융합 기반 비디오 요약" },
      sponsor: { en: "NRF Basic Science Research Program", ko: "한국연구재단 기초연구사업" },
      logo: "assets/logos/nrf.webp",
      period: { en: "Sep 2025 – Aug 2026", ko: "2025.09 – 2026.08" },
      desc: {
        en: "Selected for the 2025 Basic Science Research Program of the National Research Foundation of Korea. Led a project to develop a robust multimodal video summarization framework.",
        ko: "2025년 한국연구재단 기초연구사업에 선정되어, 강건한 멀티모달 비디오 요약 프레임워크 개발 연구를 이끌었습니다.",
      },
    },
    {
      name: { en: "Generative AI for Visual Effects", ko: "시각효과를 위한 생성형 AI" },
      sponsor: { en: "Samsung Electronics", ko: "삼성전자" },
      logo: "assets/logos/samsung.webp",
      period: { en: "Jun 2025 – Dec 2025", ko: "2025.06 – 2025.12" },
      desc: {
        en: "Designed an SDXL-based visual-effects generation pipeline using LoRA fine-tuning, balancing style transfer strength with object-level semantic and geometric preservation.",
        ko: "LoRA 파인튜닝을 활용한 SDXL 기반 시각효과 생성 파이프라인을 설계하여, 스타일 변환 강도와 객체 수준의 의미 및 기하 보존 간 균형을 맞췄습니다.",
      },
    },
  ],

  patents: [
    {
      title: "Video Summarization Method and Computer Apparatus for the Same",
      inventors: "Sumin Kim, Hyemin Jeong, Mingu Kang, Yejin Kim, Yoori Oh, and Joonseok Lee",
      status: {
        en: "Korean Patent Application No. 10-2026-0107737, filed Jun 2026",
        ko: "국내 특허 출원 제10-2026-0107737호, 2026.06",
      },
    },
    {
      title: "Method for Generating Video Summaries and Computer Apparatus Therefor",
      inventors: "Kwanseok Kim, Jaehoon Hahm, Sumin Kim, Jinhwan Sul, Byunghak Kim, and Joonseok Lee",
      status: {
        en: "Korean Patent Application No. 10-2026-0063327, filed Apr 2026",
        ko: "국내 특허 출원 제10-2026-0063327호, 2026.04",
      },
    },
  ],

  /* One block per role, newest role first. Years ascend; the venue
   * whose year was added most recently goes on top. */
  service: [
    {
      role: { en: "Reviewer", ko: "리뷰어" },
      items: [
        { name: "Conference on Computer Vision and Pattern Recognition (CVPR)", year: "2027" },
        { name: "International Conference on Machine Learning (ICML)", year: "2026, 2027" },
        { name: "International Conference on Learning Representations (ICLR)", year: "2027" },
        { name: "Conference on Neural Information Processing Systems (NeurIPS)", year: "2026" },
      ],
    },
  ],

  /* An optional `note` is shown in red, here and in `awards`. These two lists
   * and `activities` open on the items marked `selected: true`; the All
   * button shows the rest. */
  fellowships: [
    {
      selected: true,
      name: { en: "NRF Graduate Research Encouragement Grant", ko: "석사과정생 연구장려금" },
      org: { en: "National Research Foundation of Korea (NRF)", ko: "한국연구재단 (NRF)" },
      year: { en: "Sep 2025 – Aug 2026", ko: "2025.09 – 2026.08" },
    },
    {
      selected: true,
      name: { en: "Yulchon AI Research Fellowship", ko: "율촌 AI 연구 펠로우십" },
      org: { en: "Yulchon Foundation", ko: "율촌재단" },
      year: { en: "Aug 2025", ko: "2025.08" },
    },
    {
      selected: true,
      name: { en: "Presidential Science Scholarship, Engineering", ko: "대통령과학장학금 (공학)" },
      org: { en: "Korea Student Aid Foundation", ko: "한국장학재단" },
      year: { en: "Mar 2023 – Feb 2025", ko: "2023.03 – 2025.02" },
      note: { en: "National merit-based scholarship; selected as one of 60 national scholars", ko: "국가 우수 장학금 — 전국 60명 선발" },
    },
    {
      name: { en: "Student Success Leader Scholarship", ko: "학생성공 리더 장학금" },
      org: { en: "Sungkyunkwan University", ko: "성균관대학교" },
      year: "2022, 2023, 2024",
    },
    {
      name: { en: "Excellence Performance Scholarship", ko: "우수성과 장학금" },
      org: { en: "AI Convergence and Open Sharing System (COSS)", ko: "AI 혁신공유대학 (COSS)" },
      year: { en: "Jan 2024", ko: "2024.01" },
    },
    {
      name: { en: "University Innovation Scholarship", ko: "대학혁신 장학금" },
      org: { en: "Sungkyunkwan University", ko: "성균관대학교" },
      year: "2021, 2023",
    },
    {
      name: { en: "Academic Excellence Scholarship", ko: "성적우수 장학금" },
      org: { en: "College of Computing and Informatics, Sungkyunkwan University", ko: "성균관대학교 소프트웨어융합대학" },
      year: { en: "Dec 2023", ko: "2023.12" },
    },
  ],

  awards: [
    {
      name: { en: "Excellence Award, Industry-Academic-Linked AI Hackathon", ko: "우수상, 산학연계 AI 해커톤" },
      org: { en: "AI Convergence and Open Sharing System (COSS)", ko: "AI 혁신공유대학 (COSS)" },
      year: { en: "Aug 2024", ko: "2024.08" },
    },
    {
      name: { en: "Dean’s List Award, High Scholastic Achievement", ko: "Dean’s List, 학업성취 우수상" },
      org: { en: "College of Computing and Informatics, Sungkyunkwan University", ko: "성균관대학교 소프트웨어융합대학" },
      year: { en: "Dec 2023", ko: "2023.12" },
    },
    {
      name: { en: "SK Telecom Special Award, Seoul Central AI Competition", ko: "SK텔레콤 특별상, 서울 중앙 AI 경진대회" },
      org: { en: "Joint competition across 8 universities in Seoul", ko: "서울 소재 8개 대학 연합 경진대회" },
      year: { en: "Nov 2023", ko: "2023.11" },
    },
    {
      name: { en: "Special Award, Uni-DTHON (AI & Data Track)", ko: "특별상, Uni-DTHON (AI & 데이터 트랙)" },
      org: { en: "Joint hackathon across 8 universities incl. SNU, KAIST, POSTECH", ko: "서울대, KAIST, POSTECH 등 8개 대학 연합 해커톤" },
      year: { en: "Nov 2023", ko: "2023.11" },
    },
    {
      selected: true,
      name: { en: "Grand Award, Capstone Design and AI Hackathon Competition", ko: "대상, 캡스톤디자인 & AI 해커톤" },
      org: { en: "The Korean Association of Computer Education", ko: "한국컴퓨터교육학회" },
      year: { en: "Oct 2023", ko: "2023.10" },
    },
    {
      name: { en: "Excellence Award, KOPIS Big Data Analysis Contest", ko: "우수상, KOPIS 빅데이터 분석 공모전" },
      org: { en: "Ministry of Culture, Sports and Tourism", ko: "문화체육관광부" },
      year: { en: "Sep 2023", ko: "2023.09" },
    },
    {
      name: { en: "Excellence Award, AI Service Design Hackathon", ko: "우수상, AI 서비스 디자인 해커톤" },
      org: { en: "Samsung Electronics", ko: "삼성전자" },
      year: { en: "Aug 2023", ko: "2023.08" },
    },
    {
      selected: true,
      name: { en: "Top Award, Co-Deep Learning Project Competition", ko: "최우수상, Co-Deep Learning 프로젝트 경진대회" },
      org: { en: "Sungkyunkwan University", ko: "성균관대학교" },
      year: { en: "Jan 2023", ko: "2023.01" },
    },
    {
      selected: true,
      name: { en: "President’s List Award, University-wide Undergraduate Honor", ko: "President’s List, 교내 우수 학부생" },
      org: { en: "Sungkyunkwan University", ko: "성균관대학교" },
      year: { en: "Dec 2022", ko: "2022.12" },
      note: { en: "Selected as one of the top 20 students university-wide", ko: "교내 20명 선발" },
    },
    {
      name: { en: "Excellence Award, Web Development Competition Using AI", ko: "우수상, AI 활용 웹 개발 경진대회" },
      org: { en: "College of Computing and Informatics, Sungkyunkwan University", ko: "성균관대학교 소프트웨어융합대학" },
      year: { en: "Aug 2022", ko: "2022.08" },
    },
    {
      name: { en: "Top Award, Web Development Competition Using AI", ko: "최우수상, AI 활용 웹 개발 경진대회" },
      org: { en: "College of Computing and Informatics, Sungkyunkwan University", ko: "성균관대학교 소프트웨어융합대학" },
      year: { en: "Aug 2021", ko: "2021.08" },
    },
  ],

  talks: [
    {
      title: { en: "“Agentic AI in University Life”", ko: "“대학 생활에서의 Agentic AI”" },
      venue: { en: "Seoul National University", ko: "서울대학교" },
      date: { en: "Nov 2026", ko: "2026.11" },
    },
    {
      title: { en: "“Practical Workshop on AI Agent-Based SDD (40 Hours)”", ko: "“AI 에이전트 기반 SDD 실습 워크숍 (40시간)”" },
      venue: { en: "Hanwha Systems", ko: "한화시스템" },
      date: { en: "Aug 2026", ko: "2026.08" },
    },
    {
      title: { en: "“Where Do Good Research Ideas Come From?”", ko: "“좋은 연구 아이디어는 어디에서 오는가?”" },
      venue: { en: "Sungkyunkwan University", ko: "성균관대학교" },
      date: { en: "May 2026", ko: "2026.05" },
    },
    {
      title: { en: "“Why Do We Pursue Graduate Studies?”", ko: "“우리는 왜 대학원에 가는가?”" },
      venue: { en: "Yonsei University", ko: "연세대학교" },
      date: { en: "Mar 2026", ko: "2026.03" },
    },
    {
      title: { en: "“Multimodal Video Summarization Research”", ko: "“멀티모달 비디오 요약 연구”" },
      venue: { en: "Korea University", ko: "고려대학교" },
      date: { en: "Sep 2025", ko: "2025.09" },
    },
    {
      title: { en: "“Reflections on Video Research”", ko: "“비디오 연구를 돌아보며”" },
      venue: { en: "Sungkyunkwan University", ko: "성균관대학교" },
      date: { en: "May 2025", ko: "2025.05" },
    },
  ],

  /* One block per role, newest role first. A course appears once, with
   * its `terms` oldest first; courses go by their most recent term. */
  teaching: [
    {
      role: { en: "Teaching Assistant", ko: "조교" },
      items: [
        {
          course: { en: "Core Computing: Thinking with Computers", ko: "컴퓨팅 핵심: 컴퓨터로 생각하기" },
          school: { en: "Seoul National University", ko: "서울대학교" },
          terms: [
            { en: "Fall 2025", ko: "2025년 2학기" },
            { en: "Spring 2026", ko: "2026년 1학기" },
            { en: "Fall 2026", ko: "2026년 2학기" },
          ],
        },
        {
          course: { en: "Machine Learning for Visual Understanding", ko: "시각적 이해를 위한 기계학습" },
          school: { en: "Seoul National University", ko: "서울대학교" },
          terms: [{ en: "Spring 2026", ko: "2026년 1학기" }],
        },
        {
          course: { en: "Programming for Data Analysis", ko: "데이터 분석을 위한 프로그래밍" },
          school: { en: "Seoul National University", ko: "서울대학교" },
          terms: [{ en: "Winter 2026", ko: "2026년 겨울학기" }],
        },
        {
          course: { en: "Basic Computing: First Adventures in Computing", ko: "컴퓨팅 기초: 처음 만나는 컴퓨팅" },
          school: { en: "Seoul National University", ko: "서울대학교" },
          terms: [{ en: "Summer 2025", ko: "2025년 여름학기" }],
        },
        {
          course: { en: "Computational Thinking and Software Coding", ko: "컴퓨팅사고와 SW코딩" },
          school: { en: "Sungkyunkwan University", ko: "성균관대학교" },
          terms: [{ en: "Spring 2024", ko: "2024년 1학기" }],
        },
        {
          course: { en: "Artificial Intelligence Basics & Uses", ko: "AI 기초와 활용" },
          school: { en: "Sungkyunkwan University", ko: "성균관대학교" },
          terms: [{ en: "Fall 2022", ko: "2022년 2학기" }],
        },
      ],
    },
  ],

  /* The two baseball clubs are on the website only, not in the CV. */
  activities: [
    {
      role: { en: "Member", ko: "부원" },
      org: { en: "College of Law Baseball Club “Untouchables”, Seoul National University", ko: "법과대학 야구 동아리 “Untouchables”, 서울대학교" },
      period: { en: "Sep 2026 – Present", ko: "2026.09 – 현재" },
    },
    {
      selected: true,
      role: { en: "Founding President", ko: "초대 학회장" },
      org: { en: "AI Academic Student Society “brAIn”, Sungkyunkwan University", ko: "AI 학술 동아리 “brAIn”, 성균관대학교" },
      period: { en: "Sep 2024 – Feb 2025", ko: "2024.09 – 2025.02" },
    },
    {
      role: { en: "Member", ko: "부원" },
      org: { en: "Central Baseball Club “KINGO”, Sungkyunkwan University", ko: "중앙 야구 동아리 “KINGO”, 성균관대학교" },
      period: { en: "Mar 2020 – Dec 2022", ko: "2020.03 – 2022.12" },
    },
    {
      selected: true,
      role: { en: "President", ko: "학생회장" },
      org: { en: "School of Global Convergence Student Council “cresc.”, Sungkyunkwan University", ko: "글로벌융합학부 학생회 “cresc.”, 성균관대학교" },
      period: { en: "Nov 2021 – Nov 2022", ko: "2021.11 – 2022.11" },
    },
    {
      role: { en: "Member", ko: "중앙운영위원" },
      org: { en: "Central Student Steering Committee, Sungkyunkwan University", ko: "중앙운영위원회, 성균관대학교" },
      period: { en: "Nov 2021 – Nov 2022", ko: "2021.11 – 2022.11" },
    },
    {
      selected: true,
      role: { en: "President", ko: "대표 학생" },
      org: { en: "School of Global Convergence Ambassadors “Alimi”, Sungkyunkwan University", ko: "글로벌융합학부 홍보대사 “알리미”, 성균관대학교" },
      period: { en: "Sep 2021 – Aug 2022", ko: "2021.09 – 2022.08" },
    },
    {
      role: { en: "Visiting Student", ko: "방문 학생" },
      org: { en: "Intensive Programming and Startup (CS496), KAIST", ko: "몰입캠프: 프로그래밍 및 창업 (CS496), KAIST" },
      period: { en: "Dec 2021 – Feb 2022", ko: "2021.12 – 2022.02" },
    },
  ],

  /* Website only, not in the CV. `story` has one object per paragraph;
   * `titles` has the shape of `service`, with an optional red `note`. */
  athlete: {
    story: [
      {
        en: "Before research, I spent my school years as an elite baseball player, training to become a professional. I pitched for Baemyung High School, a baseball powerhouse in Seoul, and kept up my studies alongside training as a student-athlete, which was uncommon at the time.",
        ko: "연구를 시작하기 전에는 프로야구 선수를 꿈꾸며 엘리트 야구선수로 학창 시절을 보냈습니다. 서울의 야구 명문 배명고등학교에서 투수로 뛰었고, 당시로서는 드물게 “공부하는 학생선수”로서 훈련과 학업을 병행했습니다.",
      },
      {
        en: "I pursued that goal until I graduated. I posted a solid 3.60 ERA in my senior season, and my last appearance, as fate would have it, was as the starting pitcher in the final of the 2019 KBSA President’s Cup, where I helped my team win the title. Unfortunately, I was not selected in the professional draft, so I entered university and began a second life with a new goal: to become an AI researcher.",
        ko: "고등학교를 졸업할 때까지 프로 진출을 목표로 선수 생활을 이어갔습니다. 3학년 시즌 평균자책점은 3.60으로 준수한 성적이었고, 마지막 등판은 공교롭게도 2019 대한야구소프트볼협회장기 전국고교야구대회 결승전 선발이었으며, 팀 우승에 기여했습니다. 아쉽게 프로 지명을 받지 못한 뒤, 인공지능 연구자라는 새로운 목표를 세우고 대학에 진학하며 제2의 삶을 시작했습니다.",
      },
    ],
    titles: [
      {
        role: { en: "Team Titles", ko: "팀 우승" },
        items: [
          {
            name: { en: "KBSA President’s Cup National High School Baseball Championship", ko: "대한야구소프트볼협회장기 전국고교야구대회" },
            year: "2019",
            note: { en: "Starting pitcher in the final", ko: "결승전 선발투수" },
          },
          {
            name: { en: "High School Baseball Weekend League, Second Half", ko: "고교야구 주말리그 후반기" },
            year: "2019",
          },
          {
            name: { en: "Seoul High School Baseball Fall League", ko: "서울특별시 고교야구 추계리그전" },
            year: "2018",
          },
          {
            name: { en: "Blue Dragon Flag National High School Baseball Championship", ko: "청룡기 전국고교야구선수권대회" },
            year: "2017",
          },
        ],
      },
    ],
  },

  footer: {
    copyright: "© 2026 Sumin Kim. All rights reserved.",
    sub: {
      en: "Last updated December 19, 2026",
      ko: "2026년 12월 19일 업데이트",
    },
  },
};
