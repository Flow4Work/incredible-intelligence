export type Task={id:string;en:string;ko:string;start:number;end:number;done:boolean;kind:string;sourceUrl?:string;channels?:string[];steps?:string[];stepsKo?:string[];status?:"planned"|"active"|"approval"|"waiting";progressDay?:number;phase?:number;milestones?:{day:number;en:string;ko:string}[];dependsOn?:string[];repeatEvery?:number;workDays?:number};
export const roadmapPhases:string[][]=[
  [
    "Foundation",
    "초기 세팅"
  ],
  [
    "Acquisition",
    "유입 확대"
  ],
  [
    "Conversion & retention",
    "전환 및 재방문"
  ],
  [
    "Growth operations",
    "성과 관리"
  ]
];
export const initial:Task[]=[
  {
    "id": "product-preview",
    "phase": 0,
    "start": 1,
    "end": 1,
    "kind": "research",
    "en": "Try the product first",
    "ko": "제품 먼저 직접 써보기",
    "channels": [
      "docs",
      "slack"
    ],
    "steps": [
      "Install Incredible and finish the free trial.",
      "Note the first aha moment and where it stalls."
    ],
    "stepsKo": [
      "Incredible를 설치하고 무료 체험을 끝까지 씁니다.",
      "첫 감탄 지점과 막히는 곳을 메모합니다."
    ],
    "status": "planned",
    "done": true
  },
  {
    "id": "baseline-audit",
    "phase": 0,
    "start": 2,
    "end": 8,
    "kind": "analytics",
    "en": "Audit the funnel baseline",
    "ko": "퍼널 기준선 감사",
    "channels": [
      "analytics",
      "docs"
    ],
    "steps": [
      "Pull the last 90 days of visits, signups and trials.",
      "Write the baseline numbers on one page for the founders."
    ],
    "stepsKo": [
      "최근 90일 방문·가입·체험 수치를 모읍니다.",
      "기준선 수치를 한 장으로 정리해 공유합니다."
    ],
    "status": "planned",
    "done": false
  },
  {
    "id": "weekly-review",
    "phase": 3,
    "start": 8,
    "end": 88,
    "kind": "monitoring",
    "en": "Ship the weekly growth review",
    "ko": "주간 성장 리뷰 운영",
    "channels": [
      "analytics",
      "slack"
    ],
    "steps": [
      "Send one Monday dashboard to the founders.",
      "List what moved the needle and the next test."
    ],
    "stepsKo": [
      "월요일마다 성장 대시보드를 공유합니다.",
      "무엇이 움직였는지와 다음 실험을 적습니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "baseline-audit"
    ],
    "repeatEvery": 7
  },
  {
    "id": "metric-tree",
    "phase": 0,
    "start": 3,
    "end": 12,
    "kind": "planning",
    "en": "Define the growth metric tree",
    "ko": "성장 지표 트리 정의",
    "channels": [
      "docs",
      "analytics"
    ],
    "steps": [
      "Write the metric tree from awareness to signup.",
      "Pick one primary metric per funnel stage."
    ],
    "stepsKo": [
      "인지부터 가입까지 지표 트리를 작성합니다.",
      "단계마다 핵심 지표 하나를 고릅니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "product-preview"
    ]
  },
  {
    "id": "tracking-plan",
    "phase": 0,
    "start": 5,
    "end": 16,
    "kind": "documentation",
    "en": "Write the event tracking plan",
    "ko": "이벤트 트래킹 플랜 작성",
    "channels": [
      "docs",
      "analytics"
    ],
    "steps": [
      "List the landing to paid events we will track.",
      "Add props, owners and the one question each answers."
    ],
    "stepsKo": [
      "랜딩부터 결제까지 추적할 이벤트를 적습니다.",
      "속성과 담당자, 각 이벤트의 질문을 붙입니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "metric-tree"
    ]
  },
  {
    "id": "instrument-funnel",
    "phase": 0,
    "start": 10,
    "end": 26,
    "kind": "building",
    "en": "Instrument the signup funnel",
    "ko": "가입 퍼널 계측 세팅",
    "channels": [
      "analytics",
      "docs",
      "github"
    ],
    "steps": [
      "Track landing, pricing, download and trial events.",
      "Verify each event fires in one shared dashboard."
    ],
    "stepsKo": [
      "랜딩·가격·다운로드·체험 이벤트를 심습니다.",
      "모든 이벤트가 한 대시보드에 찍히는지 확인합니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "tracking-plan",
      "baseline-audit"
    ]
  },
  {
    "id": "search-demand",
    "phase": 1,
    "start": 10,
    "end": 20,
    "kind": "research",
    "en": "Map high-intent search demand",
    "ko": "검색 수요 발굴",
    "channels": [
      "searchconsole",
      "analytics",
      "docs"
    ],
    "steps": [
      "Collect the queries buyers type before finding us.",
      "Group queries by task and by competitor."
    ],
    "stepsKo": [
      "고객이 검색하는 질의를 모아 분류합니다.",
      "태스크별, 경쟁사별로 검색어를 묶습니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "product-preview"
    ]
  },
  {
    "id": "headline-test",
    "phase": 1,
    "start": 14,
    "end": 32,
    "kind": "testing",
    "en": "Test the homepage headline",
    "ko": "홈페이지 헤드라인 테스트",
    "channels": [
      "analytics",
      "slack"
    ],
    "steps": [
      "Run an A/B test on the hero headline.",
      "One variant leads with the task, not the category."
    ],
    "stepsKo": [
      "홈페이지 첫 문장을 A/B로 테스트합니다.",
      "한 안은 카테고리 대신 실제 작업으로 시작합니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "instrument-funnel",
      "search-demand"
    ]
  },
  {
    "id": "paid-test",
    "phase": 1,
    "start": 30,
    "end": 52,
    "kind": "experiment",
    "en": "Test paid search on ten terms",
    "ko": "검색 광고 10개 키워드 테스트",
    "channels": [
      "googleads",
      "analytics"
    ],
    "steps": [
      "Run ten high-intent search terms for two weeks.",
      "Cap spend and compare cost per trial."
    ],
    "stepsKo": [
      "의도가 분명한 검색어 10개로 2주 집행합니다.",
      "예산을 제한하고 체험당 비용을 비교합니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "search-demand",
      "instrument-funnel"
    ]
  },
  {
    "id": "aeo-pages",
    "phase": 1,
    "start": 18,
    "end": 42,
    "kind": "building",
    "en": "Publish answer-first task pages",
    "ko": "답변형 태스크 페이지 발행",
    "channels": [
      "docs",
      "searchconsole"
    ],
    "steps": [
      "Publish one page per task, answered in the first line.",
      "Link each page from the matching guide and comparison."
    ],
    "stepsKo": [
      "태스크마다 첫 줄에 답이 오는 페이지를 냅니다.",
      "가이드와 비교 페이지에서 연결합니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "search-demand"
    ]
  },
  {
    "id": "demo-videos",
    "phase": 1,
    "start": 34,
    "end": 60,
    "kind": "video",
    "en": "Ship one demo video a week",
    "ko": "주간 데모 영상 한 편 제작",
    "channels": [
      "youtube",
      "x"
    ],
    "steps": [
      "Record one screen capture of a real task.",
      "Cut the first 30 seconds for Shorts and X."
    ],
    "stepsKo": [
      "실제 작업 화면을 그대로 녹화합니다.",
      "앞 30초를 잘라 쇼츠와 X에 올립니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "product-preview",
      "search-demand"
    ],
    "repeatEvery": 7
  },
  {
    "id": "community-seed",
    "phase": 1,
    "start": 22,
    "end": 56,
    "kind": "seeding",
    "en": "Seed five founder communities",
    "ko": "커뮤니티 5곳 시딩",
    "channels": [
      "reddit",
      "discord"
    ],
    "steps": [
      "Post one useful demo in each community.",
      "Answer questions before mentioning the product."
    ],
    "stepsKo": [
      "커뮤니티마다 유용한 데모 하나를 올립니다.",
      "제품 언급 전에 질문에 먼저 답합니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "product-preview",
      "demo-videos"
    ],
    "repeatEvery": 14
  },
  {
    "id": "launch-event",
    "phase": 1,
    "start": 30,
    "end": 50,
    "kind": "event",
    "en": "Plan the next launch moment",
    "ko": "다음 런치 이벤트 준비",
    "channels": [
      "producthunt",
      "x",
      "slack"
    ],
    "steps": [
      "Pick one launch hook and build the asset list.",
      "Line up founders, creators and a launch page."
    ],
    "stepsKo": [
      "런치 훅 하나를 정하고 준비물을 적습니다.",
      "창업자·크리에이터·런치 페이지를 모읍니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "demo-videos",
      "community-seed"
    ]
  },
  {
    "id": "creator-partners",
    "phase": 2,
    "start": 44,
    "end": 72,
    "kind": "partner",
    "en": "Recruit ten creator partners",
    "ko": "크리에이터 파트너 10명 섭외",
    "channels": [
      "youtube",
      "gmail",
      "slack"
    ],
    "steps": [
      "Invite the top ten creators from the scout list.",
      "Share the creator and affiliate program terms."
    ],
    "stepsKo": [
      "스카우트 목록 상위 10명에게 제안합니다.",
      "크리에이터·제휴 프로그램 조건을 안내합니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "demo-videos"
    ]
  },
  {
    "id": "onboarding-email-test",
    "phase": 2,
    "start": 46,
    "end": 64,
    "kind": "testing",
    "en": "Test the trial onboarding email",
    "ko": "체험 온보딩 메일 테스트",
    "channels": [
      "gmail",
      "analytics"
    ],
    "steps": [
      "A/B test the day one trial email.",
      "One version names the first task to try."
    ],
    "stepsKo": [
      "첫날 체험 안내 메일을 A/B로 테스트합니다.",
      "한 안은 첫 번째 추천 작업을 명시합니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "instrument-funnel",
      "tracking-plan"
    ]
  },
  {
    "id": "trial-signup-test",
    "phase": 2,
    "start": 52,
    "end": 76,
    "kind": "conversion",
    "en": "Shorten the path to a trial",
    "ko": "체험 시작까지 경로 단축",
    "channels": [
      "analytics",
      "docs"
    ],
    "steps": [
      "Compare download first and card first trial paths.",
      "Measure installs per landing visit for each."
    ],
    "stepsKo": [
      "다운로드 우선과 카드 우선 경로를 비교합니다.",
      "랜딩 방문당 설치 수를 측정합니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "headline-test",
      "instrument-funnel"
    ]
  },
  {
    "id": "experiment-review",
    "phase": 3,
    "start": 60,
    "end": 88,
    "kind": "experiment",
    "en": "Run the monthly test review",
    "ko": "월간 실험 리뷰",
    "channels": [
      "analytics",
      "docs"
    ],
    "steps": [
      "Rank open tests by lift and kill the losers.",
      "Double down on the one winner with budget."
    ],
    "stepsKo": [
      "진행 중인 실험을 효과순으로 정리합니다.",
      "이긴 실험 하나에 예산을 더 넣습니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "headline-test",
      "paid-test",
      "trial-signup-test"
    ],
    "repeatEvery": 30
  },
  {
    "id": "budget-plan",
    "phase": 3,
    "start": 60,
    "end": 80,
    "kind": "planning",
    "en": "Draft the channel budget plan",
    "ko": "채널 예산안 작성",
    "channels": [
      "docs",
      "slack"
    ],
    "steps": [
      "Propose next quarter spend per channel.",
      "Tie every line to a measured cost per trial."
    ],
    "stepsKo": [
      "다음 분기 채널별 예산을 제안합니다.",
      "모든 항목을 측정된 체험당 비용과 연결합니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "paid-test",
      "experiment-review"
    ]
  },
  {
    "id": "referral-loop",
    "phase": 2,
    "start": 58,
    "end": 82,
    "kind": "growth",
    "en": "Make the referral loop visible",
    "ko": "추천 루프 눈에 띄게 만들기",
    "channels": [
      "analytics",
      "docs"
    ],
    "steps": [
      "Put the invite link where a task finishes.",
      "Track shares and referred signups weekly."
    ],
    "stepsKo": [
      "작업이 끝나는 화면에 초대 링크를 놓습니다.",
      "공유 수와 추천 가입을 매주 봅니다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "instrument-funnel",
      "trial-signup-test"
    ],
    "repeatEvery": 7
  }
];

const roadmapVersion = "20261222-incredible-v1";

/** Reads the saved plan only when it belongs to this roadmap revision; otherwise restores the generated defaults. */
export function readStoredStrategyTasks(): Task[] {
  try {
    const key = 'incredible-growth-strategy-v1';
    const revisionKey = 'incredible-growth-strategy-revision';
    const raw = localStorage.getItem(key);
    if (raw && localStorage.getItem(revisionKey) === roadmapVersion) {
      const saved: Task[] = JSON.parse(raw);
      if (Array.isArray(saved) && saved.every(task => task && typeof task.id === 'string' &&
        typeof task.en === 'string' && Number.isFinite(task.start) && Number.isFinite(task.end))) return saved;
    }
    localStorage.setItem(key, JSON.stringify(initial));
    localStorage.setItem(revisionKey, roadmapVersion);
  } catch { /* Use defaults if the saved plan is unreadable. */ }
  return initial;
}

export const planDetails:Record<string,{priority:string;evidence:string;evidenceKo:string;hypothesis:string;hypothesisKo:string;brief:string;briefKo:string;kpi:string;kpiKo:string;gate:string;gateKo:string;url:string}>=
{
  "product-preview": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Install Incredible, run the 7-day trial and complete five real tasks across email, files and a browser. Note where the value lands and where a new visitor would drop off.",
    "briefKo": "Incredible를 설치해 7일 무료 체험을 쓰면서 이메일·파일·브라우저에서 실제 작업 다섯 개를 끝까지 해봅니다. 가치가 어디서 생기고, 어디서 이탈하는지 적습니다.",
    "kpi": "Five real tasks completed and documented",
    "kpiKo": "실제 작업 5개 완료 및 기록",
    "gate": "",
    "gateKo": "",
    "url": "/"
  },
  "baseline-audit": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Establish the starting numbers for the top of the funnel: visits, pricing views, download clicks, signups and trial starts for the last 90 days. Everything later is compared to this page.",
    "briefKo": "퍼널 앞단의 시작 수치를 고정합니다. 최근 90일 방문, 가격 페이지 조회, 다운로드 클릭, 가입, 체험 시작을 한 장에 정리하고 이후 모든 실험을 이 기준선과 비교합니다.",
    "kpi": "One baseline page with 90-day visits, download clicks and trial starts",
    "kpiKo": "90일 방문·다운로드 클릭·체험 시작이 담긴 기준선 1장",
    "gate": "",
    "gateKo": "",
    "url": "/"
  },
  "weekly-review": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "A 30-minute Monday loop: one dashboard, what moved, what did not, and the single next test. Sent to the founders in Slack so decisions stay data-backed.",
    "briefKo": "월요일 30분 루프입니다. 대시보드 한 장으로 무엇이 움직였고 무엇이 아니었는지 보고, 다음 실험 하나를 정해 창업자에게 공유합니다.",
    "kpi": "Weekly review sent every week from day 8, with one decided next test",
    "kpiKo": "8일차부터 매주 리뷰 발송, 다음 실험 1개 확정",
    "gate": "",
    "gateKo": "",
    "url": "/"
  },
  "metric-tree": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Turn Awareness and Consideration into a small metric tree: reach, landing visits, pricing views, download clicks, signups, trial starts. One primary metric per stage so every team agrees on what a win is.",
    "briefKo": "인지와 고려를 작은 지표 트리로 바꿉니다. 도달, 랜딩 방문, 가격 페이지 조회, 다운로드 클릭, 가입, 체험 시작. 단계마다 대표 지표 하나를 정해 팀이 같은 기준으로 성과를 봅니다.",
    "kpi": "Metric tree with one primary metric per funnel stage",
    "kpiKo": "단계별 대표 지표 1개가 있는 지표 트리",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/opportunities"
  },
  "tracking-plan": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Write the event plan before touching tracking: event name, trigger, client or server side, properties and the one question it answers. This is the document the instrumented funnel is built from.",
    "briefKo": "계측을 손대기 전에 이벤트 계획서를 씁니다. 이벤트명, 발생 시점, 클라이언트·서버 구분, 속성, 그리고 그 이벤트가 답하는 질문 하나까지 적습니다.",
    "kpi": "Tracking plan covering landing to paid, with owners",
    "kpiKo": "랜딩부터 결제까지 담당자가 적힌 트래킹 플랜",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/opportunities"
  },
  "instrument-funnel": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Implement the tracking plan in the analytics tool so landing views, pricing views, compare-page views, download clicks, signups and trial starts are all in one dashboard. Add UTM and experiment-variant properties so experiments can be read.",
    "briefKo": "트래킹 플랜을 분석 도구에 심어 랜딩·가격·비교 페이지 조회, 다운로드 클릭, 가입, 체험 시작을 한 대시보드에서 봅니다. 실험을 읽을 수 있도록 UTM과 실험 변형 속성도 붙입니다.",
    "kpi": "All planned events firing and visible in one dashboard",
    "kpiKo": "계획한 이벤트 전부가 한 대시보드에서 확인됨",
    "gate": "Do not start paid or A/B tests until events fire correctly for 7 days.",
    "gateKo": "이벤트가 7일간 정확히 찍히기 전에는 유료 광고나 A/B 테스트를 시작하지 않습니다.",
    "url": "/"
  },
  "search-demand": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Mine autocomplete, Search Console and competitor comparison queries to see what buyers already type before they know Incredible: computer-use agent, AI agent that uses your computer, alternatives to ChatGPT. Group the queries by task and by competitor.",
    "briefKo": "자동완성, 서치 콘솔, 경쟁사 비교 검색어를 모아 고객이 Incredible를 알기 전에 실제로 검색하는 말을 찾습니다. 컴퓨터 유즈 에이전트, 내 컴퓨터를 쓰는 AI 에이전트, ChatGPT 대안 같은 질의를 태스크별·경쟁사별로 묶습니다.",
    "kpi": "Grouped query list with monthly demand per cluster",
    "kpiKo": "클러스터별 월 검색량이 붙은 검색어 목록",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/search"
  },
  "headline-test": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "The homepage opens with a category line; the product sells a finished task. Test a hero headline that names the job to be done against the current one, run for at least 14 days or 200 signups per variant.",
    "briefKo": "홈페이지는 카테고리 문장으로 시작하지만 제품이 파는 것은 끝난 작업입니다. 실제 작업을 말하는 헤드라인과 현재 문장을 비교해 변형당 14일 또는 가입 200건이 될 때까지 테스트합니다.",
    "kpi": "Landing to download click rate and signup rate",
    "kpiKo": "랜딩→다운로드 클릭률, 가입 전환율",
    "gate": "Requires instrument-funnel live for at least 7 days.",
    "gateKo": "instrument-funnel 계측이 7일 이상 살아 있어야 시작합니다.",
    "url": "/"
  },
  "paid-test": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "A small capped test on ten high-intent search terms from the demand map to learn real cost per trial. Stop the terms that cost more than the trial is worth and keep the ones that pay back.",
    "briefKo": "수요 발굴에서 고른 의도 높은 검색어 10개로 예산을 제한해 짧게 집행하며 실제 체험당 비용을 측정합니다. 체험 가치보다 비싼 검색어는 끄고 남는 것만 유지합니다.",
    "kpi": "Cost per trial start per term",
    "kpiKo": "검색어별 체험 시작당 비용",
    "gate": "Start only after instrument-funnel has 7 clean days and trial_started fires server-side.",
    "gateKo": "instrument-funnel이 7일간 깨끗하게 찍히고 trial_started가 서버에서 발생한 뒤에만 시작합니다.",
    "url": "/market-research/channels"
  },
  "aeo-pages": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Publish answer-first pages for the tasks people search for, each answered in the first line, and make them readable to AI assistants that quote sources. Link each page from the matching guide and comparison page.",
    "briefKo": "사람들이 검색하는 작업마다 첫 줄에 답이 오는 페이지를 발행하고, 출처를 인용하는 AI 비서가 읽기 좋게 만듭니다. 가이드와 비교 페이지에서 해당 페이지로 연결합니다.",
    "kpi": "Answer pages live, impressions and clicks per page after 28 days",
    "kpiKo": "답변 페이지 발행 수, 28일 후 페이지별 노출·클릭",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/search"
  },
  "demo-videos": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "One honest screen recording a week of a real task, cut for YouTube Shorts and X. Show the agent working in a tool people already use, not a feature tour.",
    "briefKo": "매주 실제 작업 하나를 있는 그대로 녹화해 유튜브 쇼츠와 X용으로 자릅니다. 기능 소개가 아니라 사람들이 이미 쓰는 도구 안에서 에이전트가 일하는 모습을 보여줍니다.",
    "kpi": "Views per video and download clicks from video links",
    "kpiKo": "영상당 조회수, 영상 링크를 통한 다운로드 클릭",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/channels"
  },
  "community-seed": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Be useful in five communities where the target buyer already talks about automation and AI agents. Post a demo that answers a real question, and answer questions before mentioning the product.",
    "briefKo": "자동화와 AI 에이전트 이야기가 이미 오가는 커뮤니티 다섯 곳에서 먼저 도움이 됩니다. 실제 질문에 답하는 데모를 올리고, 제품을 꺼내기 전에 질문에 먼저 답합니다.",
    "kpi": "Community posts per cycle and signups attributed to seeded links",
    "kpiKo": "주기별 커뮤니티 글 수, 시딩 링크를 통한 가입",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/channels"
  },
  "launch-event": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Turn one moment into a launch with a hook, a demo asset, founder posts and a launch-page listing. The company already had a #1 Product Hunt Launch of the Day in December 2025, so reuse what worked.",
    "briefKo": "훅 하나, 데모 자산, 창업자 게시물, 런치 페이지를 묶어 한 번의 런치로 만듭니다. 회사는 2025년 12월 프로덕트헌트 데일리 1위를 이미 한 번 받았으니 통했던 방식을 다시 씁니다.",
    "kpi": "Launch-day visits, signups and rank on the launch platform",
    "kpiKo": "런치 당일 방문·가입, 런치 플랫폼 순위",
    "gate": "Needs at least three demo videos and a seeded community post live.",
    "gateKo": "데모 영상 3편과 커뮤니티 시딩 글이 살아 있어야 진행합니다.",
    "url": "/market-research/opportunities"
  },
  "creator-partners": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Recruit ten creators from the scout list into the creator and affiliate programs, where signups pay up to 55% commission for creators and 30% for 12 months for affiliates. Give each a personal code so every signup is attributable.",
    "briefKo": "스카우트 목록의 크리에이터 10명을 크리에이터·제휴 프로그램으로 모객합니다. 크리에이터는 최대 55%, 제휴는 12개월간 30% 커미션이며, 개인 코드를 줘서 모든 가입을 추적합니다.",
    "kpi": "Creators contacted, codes active, signups per code",
    "kpiKo": "접촉 크리에이터 수, 활성 코드 수, 코드당 가입",
    "gate": "Offer terms must be confirmed with the founders before outreach.",
    "gateKo": "섭외 전에 창업자와 조건을 확정해야 합니다.",
    "url": "/creator-scout"
  },
  "onboarding-email-test": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "During the 7-day trial, an email that names one concrete task to try beats a generic welcome. A/B test the day-one email for trial activation by day 7.",
    "briefKo": "7일 체험 기간에는 일반적인 환영 메일보다 구체적인 작업 하나를 권하는 메일이 낫습니다. 첫날 메일을 A/B로 나눠 7일차 체험 활성화를 비교합니다.",
    "kpi": "Trial activation by day 7",
    "kpiKo": "7일차 체험 활성화율",
    "gate": "Needs trial_started and first_task_completed events from instrument-funnel.",
    "gateKo": "instrument-funnel의 trial_started와 first_task_completed 이벤트가 필요합니다.",
    "url": "/"
  },
  "trial-signup-test": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "The pricing page says the trial starts in the app after download and a card is added there, while the hero button says download for free. Test a download-first path against the card-first path to see which gets more installs and trial starts per landing visit.",
    "briefKo": "가격 페이지는 다운로드 후 앱에서 카드를 넣어야 체험이 시작된다고 안내하지만, 첫 버튼은 무료 다운로드라고 적고 있습니다. 카드 우선 경로와 다운로드 우선 경로를 비교해 랜딩 방문당 설치와 체험 시작이 어느 쪽이 많은지 봅니다.",
    "kpi": "Trial starts per landing visit",
    "kpiKo": "랜딩 방문당 체험 시작 수",
    "gate": "Requires instrument-funnel live and a small engineering slot for the variant.",
    "gateKo": "instrument-funnel 계측과 변형 구현을 위한 개발 일정이 필요합니다.",
    "url": "/"
  },
  "experiment-review": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Once a month, rank every open test by measured lift, kill the ones that did not move the metric, and put the freed budget behind the winner. This is the kill what does not work step.",
    "briefKo": "한 달에 한 번 열린 실험을 측정된 개선폭 순으로 줄 세우고, 지표를 못 움직인 실험은 접습니다. 아낀 예산은 이긴 실험에 몰아줍니다.",
    "kpi": "Tests killed and doubled down, share of budget on proven channels",
    "kpiKo": "접은 실험·확장한 실험 수, 검증 채널에 쓰는 예산 비중",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/opportunities"
  },
  "budget-plan": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Turn measured cost per trial into a next-quarter channel budget: how much to pay search, creators, affiliates and content each month and what each must return.",
    "briefKo": "측정된 체험당 비용을 다음 분기 채널 예산으로 바꿉니다. 검색, 크리에이터, 제휴, 콘텐츠에 매달 얼마를 넣고 무엇을 돌려받아야 하는지 적습니다.",
    "kpi": "Budget plan approved with cost per trial per channel",
    "kpiKo": "채널별 체험당 비용이 붙어 승인된 예산안",
    "gate": "Needs at least one paid-test and one experiment-review cycle of data.",
    "gateKo": "유료 테스트와 실험 리뷰 사이클 각각 1회분 이상 데이터가 필요합니다.",
    "url": "/market-research/channels"
  },
  "referral-loop": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "The referral program already gives a friend a month free and the sender a month free, but the invite link only lives in the app sidebar. Put the invite where a task just finished successfully and track shares and referred signups weekly.",
    "briefKo": "추천 프로그램은 친구에게 한 달 무료, 소개한 사람에게도 한 달 무료를 주지만 초대 링크는 앱 사이드바에만 있습니다. 작업이 막 끝난 지점에 초대 링크를 놓고 공유와 추천 가입을 매주 봅니다.",
    "kpi": "Referral link shares and referred signups per week",
    "kpiKo": "주간 추천 링크 공유 수, 추천 가입 수",
    "gate": "Needs instrument-funnel events live.",
    "gateKo": "instrument-funnel 이벤트가 살아 있어야 합니다.",
    "url": "/"
  }
};
