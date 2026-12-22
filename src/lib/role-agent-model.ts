type Copy = [string, string];
export type Workflow = {id:string; name:Copy; steps:Copy; measurement:Copy; channels:string[]};

export const workflows: Workflow[] = [
  {
    "id": "funnel",
    "name": [
      "Weekly funnel review",
      "주간 퍼널 리뷰"
    ],
    "steps": [
      "Pull the week's visits, landing views, download clicks, signups and trial starts into one dashboard, compare them with the baseline and pick the single biggest drop to fix.",
      "주간 방문·랜딩 조회·다운로드 클릭·가입·체험 시작을 한 대시보드에 모아 기준선과 비교하고, 가장 큰 이탈 지점 하나를 고릅니다."
    ],
    "measurement": [
      "Week-over-week visits, landing to download click rate, signup rate and trial starts.",
      "주간 방문 추이, 랜딩→다운로드 클릭률, 가입률, 체험 시작 수."
    ],
    "channels": [
      "analytics",
      "slack",
      "docs"
    ]
  },
  {
    "id": "search-aeo",
    "name": [
      "Search and AEO demand loop",
      "검색·AEO 수요 루프"
    ],
    "steps": [
      "Turn the queries buyers already type into answer-first pages, link them from guides and comparison pages, then check impressions and AI-assistant referrals every month.",
      "고객이 이미 검색하는 질의를 답변 우선 페이지로 만들고 가이드·비교 페이지에서 연결한 뒤, 매달 노출과 AI 비서 유입을 확인합니다."
    ],
    "measurement": [
      "Queries covered, impressions and clicks per answer page, share of visits referred by AI assistants.",
      "커버한 검색어 수, 페이지별 노출·클릭, AI 비서가 보낸 방문 비중."
    ],
    "channels": [
      "searchconsole",
      "analytics",
      "docs"
    ]
  },
  {
    "id": "content",
    "name": [
      "Demo content loop",
      "데모 콘텐츠 루프"
    ],
    "steps": [
      "Record one real task a week, cut it for Shorts and X, and post it where that task is already being discussed before mentioning the product.",
      "매주 실제 작업 하나를 녹화해 쇼츠와 X용으로 자르고, 제품을 꺼내기 전에 그 작업이 이미 논의되는 곳에 올립니다."
    ],
    "measurement": [
      "Views per demo, download clicks from video, signups per seeded post.",
      "데모당 조회수, 영상에서 온 다운로드 클릭, 시딩 글당 가입."
    ],
    "channels": [
      "youtube",
      "x",
      "reddit"
    ]
  },
  {
    "id": "test-loop",
    "name": [
      "Experiment loop",
      "실험 루프"
    ],
    "steps": [
      "Write one hypothesis and one primary metric per test, run it for at least 14 days or 200 signups per variant, then kill it or double down.",
      "실험마다 가설과 대표 지표를 하나씩 적고 변형당 최소 14일 또는 가입 200건까지 돌린 뒤, 접거나 확장합니다."
    ],
    "measurement": [
      "Tests launched per month, win rate, lift in the primary metric, cost per trial of scaled winners.",
      "월 실험 수, 승률, 대표 지표 개선폭, 확장한 승자의 체험당 비용."
    ],
    "channels": [
      "analytics",
      "docs"
    ]
  },
  {
    "id": "partners",
    "name": [
      "Creator and affiliate loop",
      "크리에이터·제휴 루프"
    ],
    "steps": [
      "Scout creators who already show computer-use tasks, invite them with the creator and affiliate terms, and track signups by personal code every week.",
      "컴퓨터 작업 데모를 이미 하는 크리에이터를 찾아 크리에이터·제휴 조건으로 제안하고, 개인 코드별 가입을 매주 추적합니다."
    ],
    "measurement": [
      "Creators contacted, active codes, signups and commission per code.",
      "접촉 크리에이터 수, 활성 코드 수, 코드당 가입·커미션."
    ],
    "channels": [
      "youtube",
      "gmail",
      "slack"
    ]
  }
];

const taskWorkflows: Record<string,string> = {
  "product-preview": "funnel",
  "baseline-audit": "funnel",
  "weekly-review": "funnel",
  "metric-tree": "funnel",
  "budget-plan": "funnel",
  "tracking-plan": "test-loop",
  "instrument-funnel": "funnel",
  "search-demand": "search-aeo",
  "aeo-pages": "search-aeo",
  "headline-test": "test-loop",
  "paid-test": "test-loop",
  "onboarding-email-test": "test-loop",
  "trial-signup-test": "test-loop",
  "experiment-review": "test-loop",
  "demo-videos": "content",
  "community-seed": "content",
  "launch-event": "content",
  "creator-partners": "partners",
  "referral-loop": "partners"
};

export function workflowForTask(id:string) {
  return workflows.find(workflow => workflow.id === taskWorkflows[id]);
}
