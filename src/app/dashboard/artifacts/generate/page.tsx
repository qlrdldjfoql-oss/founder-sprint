"use client";

import { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { getState, addArtifact } from "@/lib/store";
import type { ArtifactType, User } from "@/lib/types";

const generatorConfig: Record<
  string,
  {
    label: string;
    icon: string;
    fields: { id: string; label: string; placeholder: string; type?: "text" | "textarea" }[];
  }
> = {
  "problem-statement": {
    label: "문제 정의서",
    icon: "🎯",
    fields: [
      { id: "who", label: "누가 이 문제를 겪나요?", placeholder: "예: 직원 5명 이하 스마트스토어 셀러" },
      { id: "problem", label: "어떤 문제인가요?", placeholder: "예: 제품 상세페이지 이미지를 만드는 데 매번 3시간 이상 걸린다", type: "textarea" },
      { id: "current", label: "지금은 어떻게 해결하나요?", placeholder: "예: 디자이너에게 외주를 맡기거나 직접 캔바로 만든다" },
      { id: "frequency", label: "얼마나 자주 발생하나요?", placeholder: "예: 신제품 등록할 때마다, 주 2-3회" },
    ],
  },
  "interview-questions": {
    label: "인터뷰 질문지",
    icon: "📋",
    fields: [
      { id: "problem", label: "검증하려는 문제", placeholder: "예: 소상공인이 AI 광고 제작에 어려움을 겪는다", type: "textarea" },
      { id: "target", label: "인터뷰 대상", placeholder: "예: 온라인 쇼핑몰 운영자" },
      { id: "hypothesis", label: "검증하고 싶은 가설", placeholder: "예: 프롬프트만 있으면 셀러가 직접 AI 이미지를 만들 수 있을 것이다" },
    ],
  },
  "value-proposition": {
    label: "가치제안 문장",
    icon: "💎",
    fields: [
      { id: "target", label: "타겟 고객", placeholder: "예: 마케팅 예산이 적은 소형 브랜드 대표" },
      { id: "problem", label: "핵심 문제", placeholder: "예: 광고 이미지를 빠르게 만들지 못한다" },
      { id: "solution", label: "당신의 해결책", placeholder: "예: AI 프롬프트 패키지로 30분 만에 광고 이미지 10장 생성" },
      { id: "alternatives", label: "현재 대안", placeholder: "예: 디자이너 외주 (비용 높음), 캔바 (시간 오래 걸림)" },
    ],
  },
  "landing-copy": {
    label: "랜딩페이지 카피",
    icon: "📄",
    fields: [
      { id: "service", label: "서비스 한 줄 설명", placeholder: "예: AI로 제품 광고 이미지를 30분 만에 만드는 서비스" },
      { id: "target", label: "타겟 고객", placeholder: "예: 스마트스토어 셀러" },
      { id: "painPoints", label: "고객의 주요 고통 3가지", placeholder: "예: 이미지 제작 비용, 시간, 품질 불만족", type: "textarea" },
      { id: "benefits", label: "핵심 혜택 3가지", placeholder: "예: 30분 완성, 전문가 수준 품질, 10장 한 번에", type: "textarea" },
    ],
  },
  "outreach-messages": {
    label: "아웃리치 메시지",
    icon: "📨",
    fields: [
      { id: "target", label: "보내는 대상", placeholder: "예: 인스타그램에서 찾은 소형 브랜드 계정 운영자" },
      { id: "problem", label: "그들이 겪는 문제", placeholder: "예: 광고용 이미지를 일관된 품질로 빠르게 만들기 어려움" },
      { id: "offer", label: "당신이 제안하는 것", placeholder: "예: AI 광고 이미지 제작 패키지 무료 체험" },
      { id: "channel", label: "채널", placeholder: "예: 인스타 DM, 이메일, 카카오톡" },
    ],
  },
};

function GenerateContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const typeParam = searchParams.get("type") || "problem-statement";

  const [selectedType, setSelectedType] = useState(typeParam);
  const [inputs, setInputs] = useState<Record<string, string>>({});
  const [generated, setGenerated] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);

  const config = generatorConfig[selectedType];
  if (!config) {
    return <div className="p-8 text-muted">지원하지 않는 산출물 유형입니다.</div>;
  }

  const generateContent = () => {
    setIsGenerating(true);

    setTimeout(() => {
      let result = "";

      switch (selectedType) {
        case "problem-statement":
          result = `# 문제 정의서

## 대상
${inputs.who || "[미입력]"}

## 문제
${inputs.problem || "[미입력]"}

## 현재 해결 방법
${inputs.current || "[미입력]"}

## 발생 빈도
${inputs.frequency || "[미입력]"}

---

## AI 분석

### 문제 강도 평가
이 문제는 **반복적으로 발생**하며, 현재 해결 방법이 **불완전**합니다.
${inputs.who}이(가) 이 문제에 시간과 비용을 이미 쓰고 있다면, 유료 서비스로의 전환 가능성이 높습니다.

### 검증해야 할 가설
1. ${inputs.who}이(가) 이 문제를 **최우선 과제**로 느끼는가?
2. 현재 해결 방법(${inputs.current || "기존 방식"})에 대한 **불만족도**는 얼마나 큰가?
3. **지불 의사**가 있는가? 있다면 얼마까지?

### 다음 단계
- [ ] ${inputs.who} 5명을 찾아 인터뷰 진행
- [ ] 현재 대체재 비용/시간 정량화
- [ ] 경쟁 서비스 3개 이상 조사`;
          break;

        case "interview-questions":
          result = `# 고객 인터뷰 질문지

## 대상: ${inputs.target || "[미입력]"}
## 검증 문제: ${inputs.problem || "[미입력]"}
## 핵심 가설: ${inputs.hypothesis || "[미입력]"}

---

## 도입 (2분)
"안녕하세요, 저는 ${inputs.target || "해당 분야"}에 대해 조사하고 있습니다. 10-15분 정도 경험을 여쭤봐도 될까요? 정답은 없고, 솔직한 경험이 가장 도움이 됩니다."

## 핵심 질문 (10분)

### 문제 확인
1. 최근에 ${inputs.problem ? inputs.problem.slice(0, 30) : "이 문제"}를 겪은 적이 있나요? 구체적으로 언제였나요?
2. 그때 어떤 상황이었나요? 자세히 이야기해주실 수 있나요?
3. 그 문제를 해결하기 위해 어떤 것들을 시도해보셨나요?

### 현재 행동
4. 지금은 이 문제를 어떻게 처리하고 계세요?
5. 현재 방법에서 가장 불편한 점은 뭔가요?
6. 이 문제를 해결하는 데 돈이나 시간을 쓰고 계신가요? 대략 얼마나?

### 깊이 파기
7. 다른 도구나 서비스를 찾아보신 적이 있나요? 결과는 어땠나요?
8. 이 문제가 해결되면 가장 큰 변화는 뭘까요?
9. 이 문제 때문에 포기하거나 미룬 일이 있나요?

### 마무리
10. 혹시 같은 고민을 하는 분이 주변에 계신가요?

## 인터뷰 후 체크리스트
- [ ] 핵심 인용구 3개 이상 기록
- [ ] 감정이 가장 강했던 순간 표시
- [ ] 예상과 달랐던 점 정리
- [ ] 가설 업데이트 여부 판단`;
          break;

        case "value-proposition":
          result = `# 가치제안

## 공식 적용

**${inputs.target || "[타겟]"}**을 위해,
**${inputs.problem || "[문제]"}**를 겪는 분들에게,
**${inputs.solution || "[솔루션]"}**은
기존 방식(${inputs.alternatives || "[대안]"})보다 빠르고 효과적인 대안입니다.

---

## 한 줄 가치제안 후보 (10개)

1. "${inputs.target || "고객"}이 ${inputs.problem || "문제"}에서 벗어나는 가장 빠른 방법"
2. "${inputs.solution || "솔루션"}으로 ${inputs.problem || "문제"} 해결, 시간은 반으로"
3. "${inputs.target || "고객"} 전용 — ${inputs.problem || "문제"} 해결 서비스"
4. "매번 힘들었던 ${inputs.problem || "문제"}, 이제 ${inputs.solution || "이렇게"} 해결하세요"
5. "${inputs.alternatives || "기존 방식"}은 잊으세요. 더 빠른 방법이 있습니다"
6. "${inputs.target || "고객"}을 위한 ${inputs.solution || "솔루션"} — 시작은 무료"
7. "${inputs.problem || "문제"}? ${inputs.solution || "솔루션"}으로 30분 만에 해결"
8. "전문가 없이도 ${inputs.problem || "문제"} 해결 — ${inputs.solution || "솔루션"}"
9. "${inputs.target || "고객"}이 선택한 ${inputs.problem || "문제"} 해결법"
10. "더 이상 ${inputs.problem || "문제"}에 시간 쓰지 마세요"

## 검증 방법
- [ ] 타겟 고객 3명에게 보여주고 반응 확인
- [ ] 가장 공감하는 문장 투표
- [ ] 랜딩페이지 A/B 테스트`;
          break;

        case "landing-copy":
          result = `# 랜딩페이지 카피

## HERO 섹션

### 헤드라인
${inputs.painPoints ? inputs.painPoints.split(",")[0]?.trim() + "에서 벗어나세요" : "[헤드라인]"}

### 서브헤드라인
${inputs.service || "[서비스 설명]"} — ${inputs.target || "[타겟]"}을 위한 서비스

### CTA
지금 시작하기 (무료)

---

## 문제 공감 섹션

### "이런 경험 있으시죠?"
${(inputs.painPoints || "").split(",").map((p: string) => `- ${p.trim()}`).join("\n") || "- [고통 1]\n- [고통 2]\n- [고통 3]"}

---

## 해결책 섹션

### 어떻게 해결하나요?
${inputs.service || "[서비스 설명]"}

### 핵심 혜택
${(inputs.benefits || "").split(",").map((b: string, i: number) => `${i + 1}. ${b.trim()}`).join("\n") || "1. [혜택 1]\n2. [혜택 2]\n3. [혜택 3]"}

---

## FAQ

**Q: 누구를 위한 서비스인가요?**
A: ${inputs.target || "[타겟 고객]"}을 위해 만들었습니다.

**Q: 기존 방법과 뭐가 다른가요?**
A: ${inputs.benefits ? inputs.benefits.split(",")[0]?.trim() : "[핵심 차별점]"}

**Q: 비용이 얼마인가요?**
A: [가격 또는 무료 체험 안내]

---

## 최종 CTA

### 생각만 하고 있으면 아무것도 바뀌지 않습니다.
[지금 시작하기]`;
          break;

        case "outreach-messages":
          result = `# 아웃리치 메시지 (${inputs.channel || "멀티채널"})

## 대상: ${inputs.target || "[미입력]"}

---

## 1. DM 메시지 (짧은 버전)

안녕하세요!
${inputs.problem ? `"${inputs.problem}" 관련해서 도움이 될 것 같아 연락드렸습니다.` : "[문제 언급]"}
혹시 잠깐 이야기 나눌 수 있을까요?

---

## 2. DM 메시지 (가치 제공 버전)

안녕하세요, ${inputs.target || "대표"}님.
콘텐츠 보고 연락드립니다.
${inputs.problem || "[문제]"}를 더 쉽게 해결하는 방법을 찾고 있는데,
${inputs.offer || "[제안]"}을 무료로 해드리고 싶어서요.
관심 있으시면 편하게 답장 주세요!

---

## 3. 이메일

제목: ${inputs.problem || "[문제]"} — 더 빠른 방법이 있습니다

${inputs.target || "[이름]"}님, 안녕하세요.

${inputs.problem || "[문제]"}로 고민하고 계신 것 같아서 연락드렸습니다.

저는 ${inputs.offer || "[제안]"}을 하고 있고,
비슷한 상황의 분들이 [구체적 결과]를 얻고 있습니다.

혹시 10분 정도 이야기 나눌 수 있을까요?
[달력 링크]로 편한 시간 잡아주시면 감사하겠습니다.

---

## 4. 소개 요청 메시지

[이름]님, 안녕하세요.
혹시 ${inputs.target || "[타겟]"} 중에서
${inputs.problem || "[문제]"}를 겪고 계신 분을 아시나요?
짧게 이야기 나눠보고 싶은데, 소개해주실 수 있을까요?

---

## 발송 체크리스트
- [ ] 각 메시지에 상대방 이름/콘텐츠 언급 (개인화)
- [ ] 한 번에 5개씩 발송
- [ ] 3일 후 미답 시 후속 메시지 발송
- [ ] 응답률 기록`;
          break;

        default:
          result = "지원되지 않는 유형입니다.";
      }

      setGenerated(result);
      setIsGenerating(false);
    }, 1500);
  };

  const handleSave = () => {
    addArtifact({
      type: selectedType as ArtifactType,
      title: config.label,
      content: generated,
    });
    router.push("/dashboard/artifacts");
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <div className="mb-6">
        <button
          onClick={() => router.push("/dashboard/artifacts")}
          className="text-sm text-muted hover:text-primary mb-2 block"
        >
          ← 산출물 목록
        </button>
        <h1 className="text-2xl font-bold flex items-center gap-2">
          {config.icon} {config.label} 생성
        </h1>
        <p className="text-muted text-sm mt-1">
          아래 정보를 입력하면 AI가 초안을 생성합니다.
        </p>
      </div>

      {/* Type selector */}
      <div className="mb-6 flex flex-wrap gap-2">
        {Object.entries(generatorConfig).map(([key, cfg]) => (
          <button
            key={key}
            onClick={() => {
              setSelectedType(key);
              setGenerated("");
              setInputs({});
            }}
            className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
              selectedType === key
                ? "bg-primary text-white"
                : "bg-surface-2 text-muted hover:text-foreground"
            }`}
          >
            {cfg.icon} {cfg.label}
          </button>
        ))}
      </div>

      {/* Input fields */}
      {!generated && (
        <div className="space-y-4 mb-6">
          {config.fields.map((field) => (
            <div key={field.id}>
              <label className="block text-sm font-medium mb-1.5">
                {field.label}
              </label>
              {field.type === "textarea" ? (
                <textarea
                  value={inputs[field.id] || ""}
                  onChange={(e) =>
                    setInputs((prev) => ({ ...prev, [field.id]: e.target.value }))
                  }
                  placeholder={field.placeholder}
                  rows={3}
                  className="w-full rounded-lg border border-border bg-background p-3 text-sm resize-y focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                />
              ) : (
                <input
                  type="text"
                  value={inputs[field.id] || ""}
                  onChange={(e) =>
                    setInputs((prev) => ({ ...prev, [field.id]: e.target.value }))
                  }
                  placeholder={field.placeholder}
                  className="w-full rounded-lg border border-border bg-background px-3 py-2.5 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                />
              )}
            </div>
          ))}

          <button
            onClick={generateContent}
            disabled={isGenerating || Object.keys(inputs).length === 0}
            className="w-full rounded-xl bg-primary py-3 text-sm font-semibold text-white transition hover:bg-primary-dark disabled:opacity-50"
          >
            {isGenerating ? "생성 중..." : `${config.label} 생성하기`}
          </button>
        </div>
      )}

      {/* Generated content */}
      {generated && (
        <div className="animate-slide-up space-y-4">
          <div className="rounded-xl border border-border bg-surface p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-bold">생성된 {config.label}</h2>
              <button
                onClick={() => setGenerated("")}
                className="text-sm text-muted hover:text-primary"
              >
                다시 생성
              </button>
            </div>
            <pre className="whitespace-pre-wrap text-sm leading-relaxed font-mono">
              {generated}
            </pre>
          </div>

          <div className="flex gap-3">
            <button
              onClick={handleSave}
              className="flex-1 rounded-xl bg-primary py-3 text-sm font-semibold text-white transition hover:bg-primary-dark"
            >
              산출물로 저장
            </button>
            <button
              onClick={() => {
                navigator.clipboard.writeText(generated);
              }}
              className="rounded-xl border border-border px-6 py-3 text-sm font-medium transition hover:bg-surface-2"
            >
              복사
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default function GeneratePage() {
  return (
    <Suspense fallback={<div className="p-8 text-muted">로딩 중...</div>}>
      <GenerateContent />
    </Suspense>
  );
}
