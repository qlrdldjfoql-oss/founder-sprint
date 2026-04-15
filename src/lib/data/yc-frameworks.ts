// ═══════════════════════════════════════════════════════════════
// YC Startup School 공식 코칭 방법론 기반 프레임워크
// 출처: YC Startup School 심층 분석 보고서
// ═══════════════════════════════════════════════════════════════

// ─── PSI (Problem-Solution-Insight) 캔버스 ───
export const psiCanvas = {
  label: "PSI 캔버스",
  labelEn: "Problem-Solution-Insight Canvas",
  description: "YC가 아이디어를 검증할 때 사용하는 1페이지 가설 구조",
  fields: [
    {
      section: "Problem",
      sectionKo: "문제",
      items: [
        { id: "target", label: "타깃 고객", placeholder: "예: 직원 5명 이하 스마트스토어 셀러" },
        { id: "situation", label: "문제 상황", placeholder: "예: 제품 상세페이지 이미지를 만드는 데 매번 3시간 이상 걸린다" },
        { id: "frequency", label: "반복 빈도", placeholder: "예: 신제품 등록 때마다, 주 2-3회" },
        { id: "currentAlt", label: "현재 대안", placeholder: "예: 디자이너 외주(건당 10만원), 캔바 직접 제작(3시간)" },
        { id: "costPain", label: "비용/불편", placeholder: "예: 월 40-60만원 외주비, 또는 주 6-9시간 직접 제작" },
      ],
    },
    {
      section: "Solution",
      sectionKo: "해결책",
      items: [
        { id: "mvpValue", label: "MVP로 제공할 최소 가치", placeholder: "예: AI 프롬프트 패키지로 30분 만에 이미지 10장 생성" },
        { id: "xForY", label: "'X for Y' 한 줄 설명", placeholder: "예: 스마트스토어 셀러를 위한 AI 이미지 제작 서비스" },
      ],
    },
    {
      section: "Insight",
      sectionKo: "인사이트 (왜 우리인가)",
      items: [
        { id: "unfairAdvantage", label: "불공정 우위", placeholder: "예: AI 프롬프트 엔지니어링 전문성 + 이커머스 경험" },
        { id: "whyNow", label: "왜 지금인가", placeholder: "예: AI 이미지 생성 품질이 상업적 사용 가능 수준에 도달" },
        { id: "growthPath", label: "빠른 성장 가능 경로", placeholder: "예: 스마트스토어 셀러 커뮤니티 → 쿠팡/네이버 셀러 확장" },
      ],
    },
  ],
};

// ─── YC 공식 고객 인터뷰 5문항 ───
export const ycInterviewScript = {
  label: "YC 공식 고객 인터뷰 5문항",
  description: "Eric Migicovsky(2019 Week 1)가 제시한 편향 없는 탐색 질문",
  coreRule: "인터뷰에서 '판매(pitch)'가 아니라 '편향 없는 탐색'이 핵심입니다. 절대 당신의 솔루션을 설명하지 마세요.",
  questions: [
    {
      id: 1,
      question: "이 문제에서 가장 어려운 부분은 뭔가요?",
      questionEn: "What's the hardest part about [problem]?",
      purpose: "문제의 핵심 고통을 찾기",
      followUp: "구체적으로 어떤 점이 가장 힘든가요?",
    },
    {
      id: 2,
      question: "마지막으로 이 문제를 겪은 때를 말해주세요.",
      questionEn: "Tell me about the last time you encountered this problem.",
      purpose: "추상적 의견이 아닌 실제 경험 확인",
      followUp: "그때 상황을 더 자세히 이야기해주실 수 있나요?",
    },
    {
      id: 3,
      question: "왜 그게 어려웠나요?",
      questionEn: "Why was that hard?",
      purpose: "근본 원인 탐색 (5 Whys 효과)",
      followUp: "그 전에도 비슷한 어려움이 있었나요?",
    },
    {
      id: 4,
      question: "해결하려고 무엇을 해봤나요?",
      questionEn: "What, if anything, have you done to try to solve this problem?",
      purpose: "대체재 파악 + 지불 의사 간접 확인",
      followUp: "그 방법에 돈이나 시간을 얼마나 쓰셨나요?",
    },
    {
      id: 5,
      question: "기존 해결책의 무엇이 마음에 안 드나요?",
      questionEn: "What don't you love about the solutions you've tried?",
      purpose: "기회 영역(gap) 발견",
      followUp: "이상적으로는 어떻게 되면 좋겠나요?",
    },
  ],
  recordingTemplate: {
    columns: [
      "인터뷰 대상",
      "문제 상황",
      "빈도",
      "현재 대안",
      "불만 강도(1~5)",
      "지불 신호",
      "다음 액션",
    ],
  },
};

// ─── 주간 업데이트 포맷 (YC 공식) ───
export const weeklyUpdateFormat = {
  label: "주간 업데이트",
  description: "YC Startup School의 핵심 코칭 도구. Adora Cheung(2019 Week 8)이 정리한 구조",
  fields: [
    {
      id: "weeklyGoal",
      label: "이번 주 KPI 목표",
      labelEn: "Weekly KPI Goal",
      placeholder: "예: 고객 인터뷰 5회 완료 / 매출 50만원 달성",
      coachingIntent: "KPI 중심 실행 고정",
    },
    {
      id: "goalAchieved",
      label: "달성했나요?",
      labelEn: "Did you hit it?",
      type: "select",
      options: ["달성", "부분 달성", "미달성"],
      coachingIntent: "결과 책임/명료화",
    },
    {
      id: "biggestBlocker",
      label: "가장 큰 장애물",
      labelEn: "What was the biggest blocker?",
      placeholder: "예: 인터뷰 대상을 찾기 어려웠다 / 개발이 예상보다 오래 걸렸다",
      coachingIntent: "병목을 명명하고 해결 대상으로 만들기",
    },
    {
      id: "tasksAndImpact",
      label: "무엇을 했고, 예상 임팩트 vs 실제 임팩트는?",
      labelEn: "What did you do, and expected vs actual impact?",
      placeholder: "예: DM 20개 발송 → 예상 응답 5개, 실제 응답 2개",
      coachingIntent: "'활동량'이 아니라 '효과'로 학습",
    },
    {
      id: "learning",
      label: "이번 주 가장 큰 배움",
      labelEn: "What was your biggest learning?",
      placeholder: "예: 셀러들은 이미지보다 상세페이지 전체 구성에 더 큰 어려움을 느낀다",
      coachingIntent: "반복/피벗의 근거 축적",
    },
    {
      id: "nextWeekPlan",
      label: "다음 주 무엇을 바꿀 것인가?",
      labelEn: "What will you change next week?",
      placeholder: "예: 인터뷰 채널을 인스타 DM에서 네이버 카페로 변경",
      coachingIntent: "학습 → 다음 실험 연결",
    },
  ],
};

// ─── 단계별 OKR/KPI 추천 ───
export interface StageOKR {
  stage: string;
  stageKo: string;
  objective: string;
  keyResults: string[];
  primaryKPI: string;
  weeklyCheckQuestion: string;
  dangerSigns: string[];
}

export const stageOKRs: StageOKR[] = [
  {
    stage: "customer-discovery",
    stageKo: "고객발견",
    objective: "문제의 실재를 확신한다",
    keyResults: [
      "인터뷰 10회 이상 완료",
      "반복적으로 나오는 문제 3개 이상 식별",
      "지불 신호(예산 있음, 즉시 필요) 5건 이상 수집",
    ],
    primaryKPI: "인터뷰 수 & 지불 신호 수",
    weeklyCheckQuestion: "이번 주 학습이 MVP 스펙을 어떻게 줄였나?",
    dangerSigns: [
      "인터뷰 없이 기능만 추가하고 있다",
      "문제가 아니라 솔루션에서 출발했다(SISP)",
      "모든 사람이 고객이라고 생각한다",
    ],
  },
  {
    stage: "mvp-build",
    stageKo: "MVP 개발",
    objective: "2주 내 첫 사용자가 가치를 경험한다",
    keyResults: [
      "MVP 런치 1회",
      "첫 사용자 5명 확보",
      "활성 사용자 10명 돌파",
    ],
    primaryKPI: "활성 사용자 수",
    weeklyCheckQuestion: "예상 임팩트 vs 실제 임팩트 차이는?",
    dangerSigns: [
      "2주가 넘었는데 아직 런치를 안 했다",
      "기능을 계속 추가하고 있다 (완벽주의)",
      "'프레스 런치'를 준비하고 있다 (첫 고객 런치가 먼저)",
    ],
  },
  {
    stage: "pmf-search",
    stageKo: "PMF 탐색",
    objective: "반복 사용/매출이 꾸준히 증가한다",
    keyResults: [
      "주간 KPI가 매주 증가 (+5~10%)",
      "리텐션 지표 개선",
      "유료 전환 또는 재구매 발생",
    ],
    primaryKPI: "매출 또는 활성 사용자(주간 성장률)",
    weeklyCheckQuestion: "이번 주 '가짜 진척'(컨퍼런스, 네트워킹 등)에 시간을 쓰진 않았나?",
    dangerSigns: [
      "KPI가 2주 이상 정체",
      "사용자 이탈률이 높은데 신규 획득에만 집중",
      "기술 고도화에 매몰 (사용자 피드백 무시)",
    ],
  },
  {
    stage: "growth",
    stageKo: "성장",
    objective: "채널 1개를 반복 가능한 시스템으로 만든다",
    keyResults: [
      "CAC(고객 획득 비용) 측정 완료",
      "리드→전환 퍼널 정립",
      "리텐션 코호트 개선",
    ],
    primaryKPI: "매출 성장률 + 리텐션",
    weeklyCheckQuestion: "이번 주 가장 큰 장애물은?",
    dangerSigns: [
      "채널을 3개 이상 동시에 실험",
      "CAC를 모르면서 광고를 쓰고 있다",
      "리텐션 문제를 무시하고 신규 획득에만 집중",
    ],
  },
  {
    stage: "fundraising",
    stageKo: "자금조달",
    objective: "투자자에게 명료한 성장 내러티브를 전달한다",
    keyResults: [
      "투자자 미팅 10회 이상",
      "LOI 또는 소프트 커밋 수집",
      "SAFE/라운드 구조 확정",
    ],
    primaryKPI: "미팅 수 & 커밋 수",
    weeklyCheckQuestion: "투자자 질문에서 가설이 어떻게 바뀌었나?",
    dangerSigns: [
      "PMF 없이 투자를 받으려 한다",
      "피치덱 수정에만 시간을 쓰고 있다",
      "투자자 피드백을 무시한다",
    ],
  },
];

// ─── 진짜 진척 vs 가짜 진척 ───
export const progressClassifier = {
  label: "진짜 진척 vs 가짜 진척",
  description: "YC가 반복적으로 경고하는 '가짜 진척' 분류. 초기 창업자가 가장 많이 빠지는 함정.",
  realProgress: [
    "사용자와 직접 대화",
    "제품 기능 개발/반복",
    "KPI를 직접 움직이는 활동",
    "고객 인터뷰 (탐색형)",
    "MVP 런치 / 첫 사용자 온보딩",
    "판매 시도 / 결제 확인",
    "실험 설계 및 결과 측정",
    "사용자 피드백 기반 제품 수정",
  ],
  fakeProgress: [
    "컨퍼런스/밋업 참석 (배우는 느낌만)",
    "상/공모전 준비",
    "로고/브랜딩 작업 (고객 없이)",
    "사업계획서만 계속 수정",
    "정부지원사업 서류 작업에 대부분의 시간 투입",
    "투자자 네트워킹 (PMF 없이)",
    "기술 고도화 (사용자 검증 없이)",
    "'언젠간' 시작하기 위한 준비",
    "회의/미팅만 반복 (결정/실행 없이)",
    "SNS 브랜딩 (판매 연결 없이)",
  ],
};

// ─── 아이디어 검증 체크리스트 (YC 기준) ───
export const ideaValidationChecklist = [
  {
    id: "problem-who",
    question: "문제는 '누구에게' 발생하는가?",
    questionEn: "WHO has this problem?",
    pass: "구체적 직업/역할이 명시됨",
    fail: "'사람들' 같은 추상적 표현",
  },
  {
    id: "problem-frequency",
    question: "얼마나 자주 발생하는가?",
    questionEn: "How OFTEN does it happen?",
    pass: "주 1회 이상 / 매일",
    fail: "빈도를 모르거나 연 1-2회",
  },
  {
    id: "problem-pain",
    question: "얼마나 아픈가 (비용/긴급성)?",
    questionEn: "How PAINFUL is it (cost/urgency)?",
    pass: "돈/시간을 이미 쓰고 있음",
    fail: "약간 불편한 정도",
  },
  {
    id: "not-sisp",
    question: "해결책이 아닌 문제에서 출발했는가?",
    questionEn: "Did you start from the PROBLEM, not the solution?",
    pass: "고객 대화에서 문제를 발견",
    fail: "기술/아이디어가 먼저, 문제는 나중에 끼워맞춤 (SISP)",
  },
  {
    id: "insight",
    question: "빠른 성장 가능성을 설명하는 인사이트가 있는가?",
    questionEn: "Is there an insight explaining fast growth potential?",
    pass: "불공정 우위(지식/분포/10x 제품)가 최소 1개",
    fail: "왜 우리팀이 해야 하는지 설명 불가",
  },
];

// ─── 5개 사례 연구 ───
export const caseStudies = [
  {
    type: "success",
    name: "Sequin",
    summary: "공동창업자 매칭 → YC 합류 → 투자 유치",
    mechanism: "매칭 후 빠른 만남/정렬, 공동창업자 역할 보완",
    lesson: "매칭 후 '즉시 협업/검증'으로 속도 확보가 핵심",
    warningFor: "공동창업자를 찾고 있는 사람",
  },
  {
    type: "success",
    name: "Kiwi Biosciences",
    summary: "50문항 설문 기반 공동창업자 정렬 → trial 프로젝트 → YC 합류",
    mechanism: "구조화된 공동창업자 검증(trial)",
    lesson: "코파운더는 '대화'가 아니라 '시험 프로젝트'로 검증해야 한다",
    warningFor: "공동창업자와 합류를 고민 중인 사람",
  },
  {
    type: "success",
    name: "n8n",
    summary: "2019 Startup School 그랜트 수혜 → 대규모 투자 라운드 달성",
    mechanism: "무상자금 + 실행 규율이 오픈소스/개발자 제품에 유리하게 작용",
    lesson: "그랜트/커뮤니티 기반 초기 가속 + 주간 규율 유지가 성장의 핵심",
    warningFor: "오픈소스/개발자 도구를 만드는 사람",
  },
  {
    type: "failure",
    name: "Veridis AI",
    summary: "초기 사용자 대화로 성과 → 기술 중심으로 쏠림 → 2020 종료",
    mechanism: "초기엔 사용자 대화 루프가 작동했으나, 점차 기술 개발에 매몰되어 학습 루프 붕괴",
    lesson: "기술 창업자일수록 '사용자/매출 루프'를 의식적으로 유지해야 한다",
    warningFor: "기술/개발 중심 창업자",
  },
  {
    type: "failure",
    name: "Atomized",
    summary: "Startup School → YC 합류 후 성장 정체 → 전환/재런치 반복 → 2022 종료",
    mechanism: "시장/고객 탐색 부족, 과도한 엔지니어링, 마케팅 부족",
    lesson: "PMF 이전엔 '과공학' 위험. 고객 피드백/마케팅 시스템이 제품보다 선행해야 한다",
    warningFor: "MVP를 만드는 데 너무 오래 걸리는 사람",
  },
];

// ─── 공동창업자 Trial 프로젝트 체크리스트 ───
export const cofounderTrialChecklist = {
  label: "공동창업자 Trial 프로젝트 체크리스트",
  description: "YC 사례(Kiwi Biosciences)에서 추출. 합류 전 반드시 확인할 항목",
  items: [
    { id: "goal", label: "공동 목표 합의", description: "2주간 달성할 구체적 목표를 함께 정한다" },
    { id: "period", label: "기간 설정", description: "2~4주 trial 기간을 명확히 정한다" },
    { id: "roles", label: "역할 분담", description: "각자 맡을 영역을 명확히 나눈다" },
    { id: "decision", label: "의사결정 규칙", description: "의견이 갈릴 때 어떻게 결정하는지 합의한다" },
    { id: "workstyle", label: "업무 스타일", description: "근무 시간, 커뮤니케이션 방식, 보고 빈도를 맞춘다" },
    { id: "equity", label: "지분 논의", description: "trial 후 합류 시 지분 구조를 미리 논의한다" },
    { id: "exit", label: "헤어짐 조건", description: "trial이 맞지 않을 때 깔끔하게 끝내는 방법을 합의한다" },
    { id: "review", label: "Trial 리뷰", description: "trial 종료 후 서로 피드백하고 합류 여부를 결정한다" },
  ],
};

// ─── 한국 적용 주의사항 ───
export const koreanAdaptations = {
  label: "한국 시장 적용 주의사항",
  items: [
    {
      id: "tips-compat",
      title: "TIPS/Pre-TIPS 호환",
      description: "주 KPI를 'TIPS 평가 언어'로 번역. R&D 마일스톤(프로토타입, 성능 지표)도 KPI 후보로 인정",
      action: "스프린트 목표를 '사업화+기술' 이중 목표로 설정 (예: 파일럿 1건 + 성능 지표 X 달성)",
    },
    {
      id: "b2b-reference",
      title: "B2B 초기 고객 접근",
      description: "한국 B2B는 레퍼런스/신뢰/조달 구조가 초기 장벽. 직접 방문/직접 설득 같은 고임팩트 행동을 상위에 배치",
      action: "타겟 리스트 작성 시 '접근 가능성'을 최우선 기준으로 설정",
    },
    {
      id: "fake-progress-gov",
      title: "정부지원사업 '가짜 진척' 방지",
      description: "정부사업 서류 업무가 Primary KPI 시간을 잠식하는 문제. 문서/컴플라이언스는 Secondary KPI로 격리",
      action: "주간 업데이트에서 '정부사업 서류 시간'을 별도 추적하고, Primary KPI 시간 비율 확인",
    },
    {
      id: "cofounder-culture",
      title: "공동창업자 매칭의 문화적 마찰",
      description: "한국에서는 빠른 합류가 리스크. 시간박스 trial 프로젝트로 검증하는 것이 필수",
      action: "2~4주 trial 프로젝트를 표준 운영 규칙으로 설정",
    },
  ],
};
