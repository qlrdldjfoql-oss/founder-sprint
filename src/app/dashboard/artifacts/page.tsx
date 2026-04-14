"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getState, addArtifact } from "@/lib/store";
import type { Artifact, ArtifactType } from "@/lib/types";

const artifactTypes: {
  type: ArtifactType;
  label: string;
  icon: string;
  description: string;
}[] = [
  {
    type: "problem-statement",
    label: "문제 정의서",
    icon: "🎯",
    description: "누가 어떤 문제를 겪고, 왜 아프고, 얼마나 자주 발생하는지 정리",
  },
  {
    type: "interview-questions",
    label: "인터뷰 질문지",
    icon: "📋",
    description: "고객의 진짜 문제를 파악하기 위한 인터뷰 질문 10개",
  },
  {
    type: "value-proposition",
    label: "가치제안 문장",
    icon: "💎",
    description: "고객에게 왜 필요한지를 한 문장으로 정리",
  },
  {
    type: "landing-copy",
    label: "랜딩페이지 카피",
    icon: "📄",
    description: "헤드라인, 서브카피, CTA, FAQ를 포함한 전체 카피",
  },
  {
    type: "outreach-messages",
    label: "아웃리치 메시지",
    icon: "📨",
    description: "DM, 이메일, 댓글, 소개 요청용 메시지 템플릿",
  },
  {
    type: "customer-persona",
    label: "고객 페르소나",
    icon: "👤",
    description: "타겟 고객의 구체적 프로필, 일상, 문제, 동기",
  },
  {
    type: "mvp-spec",
    label: "MVP 명세서",
    icon: "🛠️",
    description: "핵심 기능 3개 이하, 사용자 플로우, 제외 기능",
  },
  {
    type: "pricing-plan",
    label: "가격 설계",
    icon: "💰",
    description: "3단계 가격안과 각 포함 항목",
  },
  {
    type: "action-plan",
    label: "30일 액션플랜",
    icon: "📅",
    description: "주별 목표, 핵심 지표, 실험 계획",
  },
];

const templates: Record<ArtifactType, string> = {
  "problem-statement": `# 문제 정의서

## 누가 이 문제를 겪는가?
[구체적인 사람/직업/역할을 적으세요]

## 어떤 문제인가?
[문제를 한 문장으로 설명하세요]

## 지금은 어떻게 해결하고 있는가?
[현재 대체 수단을 적으세요]

## 왜 아픈가? (감정적 고통)
[시간 낭비, 비용, 스트레스 등]

## 얼마나 자주 발생하는가?
[빈도를 적으세요]

## 이 문제에 돈을 쓰고 있는가?
[현재 지출 여부와 금액]`,

  "interview-questions": `# 고객 인터뷰 질문지

## 기본 원칙
- 과거 행동을 물어보세요
- "이거 쓰실래요?"는 절대 묻지 마세요
- 열린 질문을 사용하세요

## 질문 목록

1. 최근에 [문제]를 겪은 적이 있으신가요? 구체적으로 언제였나요?
2. 그때 어떻게 해결하셨나요?
3. 그 방법에서 가장 불편한 점은 뭔가요?
4. 이 문제를 해결하는 데 돈이나 시간을 쓰고 계신가요?
5. 다른 도구나 서비스를 찾아보신 적 있나요?
6. 왜 그 도구를 선택하셨나요? / 왜 안 쓰셨나요?
7. 이 문제가 얼마나 자주 발생하나요?
8. 이 문제 때문에 포기하거나 미룬 적이 있나요?
9. 이상적으로는 어떻게 되면 좋겠나요?
10. 같은 문제를 겪는 사람이 주변에 있나요?

## 인터뷰 후 기록
- 핵심 인용구:
- 예상과 다른 점:
- 가장 강한 감정:`,

  "value-proposition": `# 가치제안 문장

## 공식
[타겟 고객]을 위해,
[핵심 문제]를 겪는 분들에게,
[우리 솔루션]은 [핵심 혜택]을 제공합니다.
[대안/경쟁사]와 달리 [차별점]입니다.

## 한 줄 버전
[여기에 10초 안에 이해할 수 있는 한 문장을 작성하세요]

## 헤드라인 후보 (10개)
1.
2.
3.
4.
5.
6.
7.
8.
9.
10.

## 검증 기준
- 10초 안에 이해 가능한가? □
- 고객 인터뷰 데이터에 기반했는가? □
- 기능이 아니라 결과를 말하는가? □`,

  "landing-copy": `# 랜딩페이지 카피

## Hero 섹션
### 헤드라인
[문제를 건드리는 강력한 한 줄]

### 서브헤드라인
[구체적인 결과와 숫자]

### CTA 버튼
[행동을 유도하는 문구]

## 문제 공감 섹션
### "이런 경험 있으시죠?"
-
-
-

## 해결책 섹션
### 어떻게 해결하나요?
1. [단계 1]
2. [단계 2]
3. [단계 3]

## 결과/혜택
-
-
-

## FAQ
**Q1:**
A1:

**Q2:**
A2:

**Q3:**
A3:

## 최종 CTA
[마지막 행동 유도 문구]`,

  "outreach-messages": `# 아웃리치 메시지 템플릿

## 1. DM 메시지 (100자 이내)
안녕하세요, [이름]님.
[관찰한 점/공감 포인트] 보고 연락드렸습니다.
[문제]에 대해 잠깐 이야기 나눌 수 있을까요?

## 2. 이메일
제목: [문제]를 해결하는 새로운 방법

[이름]님, 안녕하세요.
[어디서 발견했는지]
[문제에 대한 공감]
[간단한 제안]
[다음 단계]

## 3. 커뮤니티 댓글
[가치 제공 먼저, 홍보 나중에]

## 4. 소개 요청
[이름]님, 혹시 [타겟 역할]을 아시는 분이 계시면
소개해주실 수 있을까요?
[왜 이야기하고 싶은지 한 줄]

## 5. 따뜻한 소개 메시지
[공통 지인]님 소개로 연락드립니다.
[한 줄 맥락]
[구체적 요청]`,

  "customer-persona": `# 고객 페르소나

## 기본 정보
- 이름: [가상의 이름]
- 나이:
- 직업/역할:
- 회사 규모:
- 수입 수준:

## 하루 일과
[이 사람의 하루를 시간순으로 적으세요]

## 문제 경험
- 언제 이 문제를 겪나:
- 얼마나 자주:
- 현재 해결 방법:
- 불만족 포인트:

## 감정 상태
- 이 문제를 겪을 때 느끼는 감정:
- 해결됐을 때 느낄 감정:

## 구매 행동
- 관련 서비스에 돈을 쓴 적이 있는가:
- 의사결정 방식:
- 신뢰하는 정보 채널:

## 접근 채널
- 온라인에서 주로 있는 곳:
- 오프라인에서 만날 수 있는 곳:`,

  "mvp-spec": `# MVP 명세서

## 한 줄 정의
[이 MVP는 무엇인가]

## 핵심 장면
[고객이 이 제품을 사용하는 가장 중요한 한 순간을 묘사하세요]

## 핵심 기능 (최대 3개)
1.
2.
3.

## 사용자 플로우
[입장] → [핵심 행동] → [결과]

## 만들지 않는 것
-
-
-

## MVP 유형
□ 랜딩페이지
□ 수동 서비스
□ 노션/스프레드시트
□ 간단한 앱
□ 템플릿 패키지

## 제작 일정
- 1일차:
- 2일차:
- 3일차:`,

  "pricing-plan": `# 가격 설계

## 경쟁사 가격 조사
| 경쟁사 | 가격 | 포함 내용 |
|--------|------|-----------|
|  |  |  |
|  |  |  |

## 3단계 가격안

### 기본 (저가)
- 가격:
- 포함:
  -
  -
- 목적: 진입 장벽 낮추기

### 추천 (중가)
- 가격:
- 포함:
  -
  -
  -
- 목적: 주력 상품

### 프리미엄 (고가)
- 가격:
- 포함:
  -
  -
  -
  -
- 목적: 앵커링 + 고가치 고객

## 결제 방식
□ 계좌이체
□ 토스 링크
□ 카드 결제
□ 구독`,

  "pitch-script": `# 피치 스크립트

## 1분 버전
[문제] → [해결책] → [결과] → [다음 단계]

## 3분 버전
1. 문제 (30초)
2. 현재 대안의 한계 (30초)
3. 우리의 해결책 (45초)
4. 트랙션/증거 (30초)
5. 다음 단계/요청 (15초)

## 핵심 슬라이드 내용
- 문제:
- 해결책:
- 시장 규모:
- 비즈니스 모델:
- 트랙션:
- 팀:
- 요청:`,

  "action-plan": `# 30일 액션플랜

## 목표
- 매출 목표:
- 고객 수 목표:
- 핵심 검증 항목:

## Week 1
- 목표:
- 할 일:
  - [ ]
  - [ ]
  - [ ]
- 성공 지표:

## Week 2
- 목표:
- 할 일:
  - [ ]
  - [ ]
  - [ ]
- 성공 지표:

## Week 3
- 목표:
- 할 일:
  - [ ]
  - [ ]
  - [ ]
- 성공 지표:

## Week 4
- 목표:
- 할 일:
  - [ ]
  - [ ]
  - [ ]
- 성공 지표:

## 핵심 지표 추적
| 주차 | 인터뷰 수 | 메시지 수 | 응답률 | 매출 |
|------|-----------|-----------|--------|------|
| 1 |  |  |  |  |
| 2 |  |  |  |  |
| 3 |  |  |  |  |
| 4 |  |  |  |  |`,
};

export default function ArtifactsPage() {
  const [artifacts, setArtifacts] = useState<Artifact[]>([]);
  const [selectedType, setSelectedType] = useState<ArtifactType | null>(null);
  const [editContent, setEditContent] = useState("");
  const [editTitle, setEditTitle] = useState("");
  const [viewArtifact, setViewArtifact] = useState<Artifact | null>(null);

  useEffect(() => {
    setArtifacts(getState().artifacts);
  }, []);

  const handleCreate = (type: ArtifactType) => {
    const config = artifactTypes.find((t) => t.type === type)!;
    setSelectedType(type);
    setEditTitle(config.label);
    setEditContent(templates[type]);
  };

  const handleSave = () => {
    if (!selectedType || !editContent.trim()) return;
    const artifact = addArtifact({
      type: selectedType,
      title: editTitle,
      content: editContent,
    });
    if (artifact) {
      setArtifacts((prev) => [...prev, artifact]);
    }
    setSelectedType(null);
    setEditContent("");
    setEditTitle("");
  };

  // If creating/editing
  if (selectedType) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-8">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <button
              onClick={() => setSelectedType(null)}
              className="text-sm text-muted hover:text-primary mb-2"
            >
              ← 산출물 목록
            </button>
            <h1 className="text-2xl font-bold">{editTitle}</h1>
          </div>
          <button
            onClick={handleSave}
            className="rounded-xl bg-primary px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-primary-dark"
          >
            저장하기
          </button>
        </div>

        <textarea
          value={editContent}
          onChange={(e) => setEditContent(e.target.value)}
          rows={30}
          className="w-full rounded-xl border border-border bg-surface p-6 text-sm font-mono leading-relaxed resize-y focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
        />
      </div>
    );
  }

  // If viewing an artifact
  if (viewArtifact) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-8">
        <div className="mb-6">
          <button
            onClick={() => setViewArtifact(null)}
            className="text-sm text-muted hover:text-primary mb-2"
          >
            ← 산출물 목록
          </button>
          <h1 className="text-2xl font-bold">{viewArtifact.title}</h1>
          <p className="text-sm text-muted mt-1">
            v{viewArtifact.version} ·{" "}
            {new Date(viewArtifact.updatedAt).toLocaleDateString("ko-KR")}
          </p>
        </div>
        <div className="rounded-xl border border-border bg-surface p-6">
          <pre className="whitespace-pre-wrap text-sm leading-relaxed font-mono">
            {viewArtifact.content}
          </pre>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold">산출물</h1>
        <p className="text-muted mt-1">
          AI와 함께 실제 사업용 문서를 만드세요. 실행에 바로 쓸 수 있는 결과물입니다.
        </p>
      </div>

      {/* Existing artifacts */}
      {artifacts.length > 0 && (
        <div className="mb-10">
          <h2 className="font-bold text-lg mb-4">
            내 산출물 ({artifacts.length}개)
          </h2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {artifacts.map((a) => {
              const typeConfig = artifactTypes.find((t) => t.type === a.type);
              return (
                <button
                  key={a.id}
                  onClick={() => setViewArtifact(a)}
                  className="rounded-xl border border-border bg-surface p-4 text-left transition hover:border-primary/30 hover:shadow-md"
                >
                  <span className="text-xl">{typeConfig?.icon}</span>
                  <h3 className="font-semibold text-sm mt-2">{a.title}</h3>
                  <p className="text-xs text-muted mt-1">
                    v{a.version} · {new Date(a.updatedAt).toLocaleDateString("ko-KR")}
                  </p>
                  <p className="text-xs text-muted mt-2 line-clamp-2">
                    {a.content.slice(0, 100)}...
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Create new */}
      <div>
        <h2 className="font-bold text-lg mb-4">새 산출물 만들기</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {artifactTypes.map((at) => (
            <button
              key={at.type}
              onClick={() => handleCreate(at.type)}
              className="rounded-xl border border-border bg-surface p-5 text-left transition hover:border-primary/30 hover:shadow-md group"
            >
              <span className="text-2xl">{at.icon}</span>
              <h3 className="font-semibold mt-2 group-hover:text-primary transition">
                {at.label}
              </h3>
              <p className="text-sm text-muted mt-1">{at.description}</p>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
