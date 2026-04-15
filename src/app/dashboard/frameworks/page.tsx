"use client";

import { useEffect, useState } from "react";
import {
  psiCanvas,
  cofounderTrialChecklist,
  koreanAdaptations,
  ideaValidationChecklist,
  ycInterviewScript,
  caseStudies,
  stageOKRs,
} from "@/lib/data/yc-frameworks";
import type { Experiment } from "@/lib/types";

type Tab = "psi" | "experiments" | "cofounder" | "korea" | "checklist" | "interview" | "cases" | "okrs";

const TABS: { id: Tab; label: string; icon: string }[] = [
  { id: "psi", label: "PSI 캔버스", icon: "🎯" },
  { id: "interview", label: "YC 인터뷰 5문항", icon: "📋" },
  { id: "checklist", label: "검증 체크리스트", icon: "✅" },
  { id: "experiments", label: "실험 백로그", icon: "🧪" },
  { id: "okrs", label: "단계별 OKR", icon: "📊" },
  { id: "cofounder", label: "공동창업자 Trial", icon: "🤝" },
  { id: "cases", label: "사례 연구", icon: "📚" },
  { id: "korea", label: "한국 적용", icon: "🇰🇷" },
];

const PSI_STORAGE_KEY = "fs:psi-canvas";
const EXP_STORAGE_KEY = "fs:experiments";
const COFOUNDER_STORAGE_KEY = "fs:cofounder-trial";

export default function FrameworksPage() {
  const [tab, setTab] = useState<Tab>("psi");

  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold">YC 창업 툴킷</h1>
        <p className="text-muted mt-1 text-sm">
          YC Startup School 공식 코칭 프레임워크 — 당신의 가설/실험/팀/한국 적용까지.
        </p>
      </div>

      <div className="flex gap-2 overflow-x-auto mb-6 -mx-4 px-4 pb-1">
        {TABS.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`flex-shrink-0 rounded-lg px-3 py-2 text-sm font-medium transition ${
              tab === t.id
                ? "bg-primary text-white"
                : "bg-surface-2 text-muted hover:text-foreground"
            }`}
          >
            <span className="mr-1">{t.icon}</span>
            {t.label}
          </button>
        ))}
      </div>

      {tab === "psi" && <PsiCanvasTab />}
      {tab === "experiments" && <ExperimentsTab />}
      {tab === "cofounder" && <CofounderTab />}
      {tab === "korea" && <KoreaTab />}
      {tab === "checklist" && <ChecklistTab />}
      {tab === "interview" && <InterviewTab />}
      {tab === "cases" && <CasesTab />}
      {tab === "okrs" && <OkrsTab />}
    </div>
  );
}

// ─── PSI Canvas ───
function PsiCanvasTab() {
  const [values, setValues] = useState<Record<string, string>>({});
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(PSI_STORAGE_KEY);
      if (raw) setValues(JSON.parse(raw));
    } catch {}
  }, []);

  const handleSave = () => {
    localStorage.setItem(PSI_STORAGE_KEY, JSON.stringify(values));
    setSaved(true);
    setTimeout(() => setSaved(false), 1500);
  };

  return (
    <div className="space-y-5">
      <div className="rounded-xl border border-primary/20 bg-primary/5 p-4 text-sm">
        <p className="font-medium">{psiCanvas.label}</p>
        <p className="text-muted mt-1">{psiCanvas.description}</p>
      </div>

      {psiCanvas.fields.map((section) => (
        <div
          key={section.section}
          className="rounded-xl border border-border bg-surface p-6"
        >
          <h3 className="font-semibold mb-4">
            {section.section === "Problem" && "🔴 "}
            {section.section === "Solution" && "🔵 "}
            {section.section === "Insight" && "💡 "}
            {section.sectionKo} ({section.section})
          </h3>
          <div className="space-y-4">
            {section.items.map((item) => (
              <div key={item.id}>
                <label className="block text-sm font-medium mb-1">
                  {item.label}
                </label>
                <textarea
                  value={values[item.id] || ""}
                  onChange={(e) =>
                    setValues({ ...values, [item.id]: e.target.value })
                  }
                  placeholder={item.placeholder}
                  rows={2}
                  className="w-full rounded-lg border border-border bg-background p-3 text-sm resize-y focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                />
              </div>
            ))}
          </div>
        </div>
      ))}

      <button
        onClick={handleSave}
        className="w-full rounded-xl bg-primary py-3 text-sm font-semibold text-white transition hover:bg-primary-dark"
      >
        {saved ? "✓ 저장됨" : "PSI 캔버스 저장"}
      </button>
    </div>
  );
}

// ─── Experiment Backlog ───
function ExperimentsTab() {
  const [experiments, setExperiments] = useState<
    (Experiment & { impact: number; complexity: number })[]
  >([]);
  const [form, setForm] = useState({
    hypothesis: "",
    method: "",
    metric: "",
    duration: "",
    impact: 3,
    complexity: 3,
  });

  useEffect(() => {
    try {
      const raw = localStorage.getItem(EXP_STORAGE_KEY);
      if (raw) setExperiments(JSON.parse(raw));
    } catch {}
  }, []);

  const save = (list: typeof experiments) => {
    setExperiments(list);
    localStorage.setItem(EXP_STORAGE_KEY, JSON.stringify(list));
  };

  const add = () => {
    if (!form.hypothesis.trim()) return;
    const exp = {
      id: crypto.randomUUID(),
      status: "planned" as const,
      ...form,
    };
    save([...experiments, exp]);
    setForm({
      hypothesis: "",
      method: "",
      metric: "",
      duration: "",
      impact: 3,
      complexity: 3,
    });
  };

  const updateStatus = (id: string, status: Experiment["status"]) => {
    save(experiments.map((e) => (e.id === id ? { ...e, status } : e)));
  };

  const remove = (id: string) => {
    save(experiments.filter((e) => e.id !== id));
  };

  // Sort by impact/complexity ratio (desc)
  const sorted = [...experiments].sort(
    (a, b) => b.impact / b.complexity - a.impact / a.complexity
  );

  return (
    <div className="space-y-5">
      <div className="rounded-xl border border-primary/20 bg-primary/5 p-4 text-sm">
        <p className="font-medium">실험 백로그 (Impact × Complexity)</p>
        <p className="text-muted mt-1">
          YC 원칙: 가설 하나당 1개 실험. Impact/Complexity 비율이 높은 순서로
          실행하세요.
        </p>
      </div>

      <div className="rounded-xl border border-border bg-surface p-6 space-y-3">
        <h3 className="font-semibold">새 실험 추가</h3>
        <input
          value={form.hypothesis}
          onChange={(e) => setForm({ ...form, hypothesis: e.target.value })}
          placeholder="가설: 예) 인스타 DM이 네이버 카페보다 응답률이 높을 것이다"
          className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
        />
        <input
          value={form.method}
          onChange={(e) => setForm({ ...form, method: e.target.value })}
          placeholder="방법: 예) 각 채널 20명씩 같은 메시지"
          className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
        />
        <div className="grid gap-3 sm:grid-cols-2">
          <input
            value={form.metric}
            onChange={(e) => setForm({ ...form, metric: e.target.value })}
            placeholder="측정 지표: 예) 응답률"
            className="rounded-lg border border-border bg-background px-3 py-2 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
          />
          <input
            value={form.duration}
            onChange={(e) => setForm({ ...form, duration: e.target.value })}
            placeholder="기간: 예) 3일"
            className="rounded-lg border border-border bg-background px-3 py-2 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
          />
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="text-sm">
            임팩트 (1~5): <strong>{form.impact}</strong>
            <input
              type="range"
              min={1}
              max={5}
              value={form.impact}
              onChange={(e) =>
                setForm({ ...form, impact: parseInt(e.target.value) })
              }
              className="w-full mt-1"
            />
          </label>
          <label className="text-sm">
            복잡도 (1~5): <strong>{form.complexity}</strong>
            <input
              type="range"
              min={1}
              max={5}
              value={form.complexity}
              onChange={(e) =>
                setForm({ ...form, complexity: parseInt(e.target.value) })
              }
              className="w-full mt-1"
            />
          </label>
        </div>
        <button
          onClick={add}
          disabled={!form.hypothesis.trim()}
          className="w-full rounded-lg bg-primary py-2.5 text-sm font-semibold text-white transition hover:bg-primary-dark disabled:opacity-50"
        >
          실험 추가
        </button>
      </div>

      <div className="space-y-3">
        {sorted.length === 0 && (
          <p className="text-center text-sm text-muted py-6">
            아직 실험이 없습니다. 첫 가설을 추가하세요.
          </p>
        )}
        {sorted.map((e, i) => (
          <div
            key={e.id}
            className="rounded-xl border border-border bg-surface p-4"
          >
            <div className="flex items-start justify-between gap-3 mb-2">
              <div className="flex-1">
                <p className="text-xs text-muted">
                  우선순위 #{i + 1} · 점수{" "}
                  {(e.impact / e.complexity).toFixed(2)} (I{e.impact}/C
                  {e.complexity})
                </p>
                <p className="font-medium text-sm mt-1">{e.hypothesis}</p>
              </div>
              <select
                value={e.status}
                onChange={(ev) =>
                  updateStatus(e.id, ev.target.value as Experiment["status"])
                }
                className="rounded-lg border border-border bg-background px-2 py-1 text-xs"
              >
                <option value="planned">계획</option>
                <option value="running">진행중</option>
                <option value="completed">완료</option>
              </select>
            </div>
            <div className="text-xs text-muted grid gap-1 sm:grid-cols-3">
              {e.method && <span>방법: {e.method}</span>}
              {e.metric && <span>지표: {e.metric}</span>}
              {e.duration && <span>기간: {e.duration}</span>}
            </div>
            <button
              onClick={() => remove(e.id)}
              className="mt-2 text-xs text-danger hover:underline"
            >
              삭제
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Cofounder Trial ───
function CofounderTab() {
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const [notes, setNotes] = useState<Record<string, string>>({});

  useEffect(() => {
    try {
      const raw = localStorage.getItem(COFOUNDER_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        setChecked(parsed.checked || {});
        setNotes(parsed.notes || {});
      }
    } catch {}
  }, []);

  const save = (c: typeof checked, n: typeof notes) => {
    localStorage.setItem(
      COFOUNDER_STORAGE_KEY,
      JSON.stringify({ checked: c, notes: n })
    );
  };

  const toggle = (id: string) => {
    const next = { ...checked, [id]: !checked[id] };
    setChecked(next);
    save(next, notes);
  };

  const done = Object.values(checked).filter(Boolean).length;
  const total = cofounderTrialChecklist.items.length;

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-primary/20 bg-primary/5 p-4 text-sm">
        <p className="font-medium">{cofounderTrialChecklist.label}</p>
        <p className="text-muted mt-1">{cofounderTrialChecklist.description}</p>
        <p className="mt-2">
          <strong>
            진행 {done}/{total}
          </strong>{" "}
          · Kiwi Biosciences가 YC 합류 전 거친 검증 구조
        </p>
      </div>

      {cofounderTrialChecklist.items.map((item) => (
        <div
          key={item.id}
          className={`rounded-xl border p-4 transition ${
            checked[item.id]
              ? "border-success/30 bg-success/5"
              : "border-border bg-surface"
          }`}
        >
          <label className="flex items-start gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={!!checked[item.id]}
              onChange={() => toggle(item.id)}
              className="mt-1 rounded border-border text-primary"
            />
            <div className="flex-1">
              <p className="font-medium text-sm">{item.label}</p>
              <p className="text-xs text-muted mt-0.5">{item.description}</p>
            </div>
          </label>
          <textarea
            value={notes[item.id] || ""}
            onChange={(e) => {
              const next = { ...notes, [item.id]: e.target.value };
              setNotes(next);
              save(checked, next);
            }}
            placeholder="합의 내용을 기록하세요"
            rows={2}
            className="mt-2 w-full rounded-lg border border-border bg-background p-2 text-xs resize-y focus:border-primary focus:outline-none"
          />
        </div>
      ))}
    </div>
  );
}

// ─── Korean Adaptations ───
function KoreaTab() {
  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-primary/20 bg-primary/5 p-4 text-sm">
        <p className="font-medium">{koreanAdaptations.label}</p>
        <p className="text-muted mt-1">
          YC 방법론을 한국 시장에 적용할 때 반드시 조정해야 할 지점들
        </p>
      </div>

      {koreanAdaptations.items.map((item) => (
        <div
          key={item.id}
          className="rounded-xl border border-border bg-surface p-5"
        >
          <h3 className="font-semibold text-sm mb-2">🇰🇷 {item.title}</h3>
          <p className="text-sm text-muted mb-3">{item.description}</p>
          <div className="rounded-lg bg-warning/5 border border-warning/20 p-3">
            <p className="text-xs font-medium text-warning mb-1">실행 액션</p>
            <p className="text-sm">{item.action}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

// ─── Checklist ───
function ChecklistTab() {
  return (
    <div className="space-y-3">
      <div className="rounded-xl border border-primary/20 bg-primary/5 p-4 text-sm">
        <p className="font-medium">아이디어 검증 체크리스트 (YC 기준)</p>
        <p className="text-muted mt-1">
          5개 중 3개 이상 ✗라면 MVP 개발 전 고객 대화로 돌아가세요.
        </p>
      </div>
      {ideaValidationChecklist.map((c, i) => (
        <div
          key={c.id}
          className="rounded-xl border border-border bg-surface p-5"
        >
          <p className="font-semibold text-sm mb-2">
            {i + 1}. {c.question}
          </p>
          <p className="text-xs text-muted mb-3">{c.questionEn}</p>
          <div className="grid gap-2 sm:grid-cols-2 text-xs">
            <div className="rounded-lg bg-success/5 border border-success/20 p-2">
              <p className="font-medium text-success mb-1">✓ 통과</p>
              <p>{c.pass}</p>
            </div>
            <div className="rounded-lg bg-danger/5 border border-danger/20 p-2">
              <p className="font-medium text-danger mb-1">✗ 실패</p>
              <p>{c.fail}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

// ─── Interview Script ───
function InterviewTab() {
  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-warning/30 bg-warning/5 p-4 text-sm">
        <p className="font-medium">⚠️ 핵심 규칙</p>
        <p className="mt-1">{ycInterviewScript.coreRule}</p>
      </div>
      {ycInterviewScript.questions.map((q) => (
        <div
          key={q.id}
          className="rounded-xl border border-border bg-surface p-5"
        >
          <p className="text-xs text-primary font-medium mb-1">
            질문 {q.id} · {q.purpose}
          </p>
          <p className="font-semibold mb-1">{q.question}</p>
          <p className="text-xs text-muted mb-2">EN: {q.questionEn}</p>
          <p className="text-xs bg-surface-2 rounded p-2">
            <strong>후속:</strong> {q.followUp}
          </p>
        </div>
      ))}
      <div className="rounded-xl border border-border bg-surface p-5">
        <h3 className="font-semibold mb-3">인터뷰 기록 표</h3>
        <div className="grid gap-2 sm:grid-cols-2">
          {ycInterviewScript.recordingTemplate.columns.map((c) => (
            <div
              key={c}
              className="rounded-lg border border-border bg-background p-2 text-xs"
            >
              {c}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Cases ───
function CasesTab() {
  return (
    <div className="space-y-3">
      {caseStudies.map((c) => (
        <div
          key={c.name}
          className={`rounded-xl border p-5 ${
            c.type === "success"
              ? "border-success/20 bg-success/5"
              : "border-danger/20 bg-danger/5"
          }`}
        >
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xs font-medium px-2 py-0.5 rounded bg-surface">
              {c.type === "success" ? "✓ 성공" : "✗ 실패"}
            </span>
            <h3 className="font-bold">{c.name}</h3>
          </div>
          <p className="text-sm mb-2">{c.summary}</p>
          <p className="text-xs text-muted mb-2">
            <strong>메커니즘:</strong> {c.mechanism}
          </p>
          <div className="rounded-lg bg-surface p-3 text-sm">
            <p className="text-xs text-primary font-medium mb-1">교훈</p>
            <p>{c.lesson}</p>
          </div>
          <p className="text-xs text-muted mt-2">
            💡 특히 주목: {c.warningFor}
          </p>
        </div>
      ))}
    </div>
  );
}

// ─── OKRs ───
function OkrsTab() {
  return (
    <div className="space-y-4">
      {stageOKRs.map((s) => (
        <div
          key={s.stage}
          className="rounded-xl border border-border bg-surface p-5"
        >
          <h3 className="font-bold text-lg mb-1">{s.stageKo}</h3>
          <p className="text-sm text-primary mb-3">목표: {s.objective}</p>
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <p className="text-xs font-medium text-muted mb-1">
                Key Results
              </p>
              <ul className="space-y-1 text-sm">
                {s.keyResults.map((kr, i) => (
                  <li key={i}>• {kr}</li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-xs font-medium text-danger mb-1">위험 신호</p>
              <ul className="space-y-1 text-sm">
                {s.dangerSigns.map((d, i) => (
                  <li key={i}>⚠️ {d}</li>
                ))}
              </ul>
            </div>
          </div>
          <div className="mt-3 rounded-lg bg-primary/5 border border-primary/10 p-3">
            <p className="text-xs text-primary font-medium mb-1">
              주 KPI: {s.primaryKPI}
            </p>
            <p className="text-xs">🎯 주간 체크: {s.weeklyCheckQuestion}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
