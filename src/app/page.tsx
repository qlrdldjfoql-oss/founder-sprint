import Link from "next/link";
import Header from "@/components/Header";

const features = [
  {
    icon: "🎯",
    title: "단계 기반 진단",
    desc: "현재 상태를 진단하고 맞춤 트랙을 추천합니다. 아이디어가 없어도 시작할 수 있습니다.",
  },
  {
    icon: "📋",
    title: "주차별 미션",
    desc: "매주 구체적인 과제를 실행합니다. 강의가 아니라 행동합니다.",
  },
  {
    icon: "📝",
    title: "산출물 생성",
    desc: "문제 정의서, 인터뷰 질문, 가치제안, 랜딩 카피, 영업 메시지를 AI가 함께 만듭니다.",
  },
  {
    icon: "🤖",
    title: "AI 창업 코치",
    desc: "막힐 때마다 냉정하고 구체적인 다음 행동을 제안합니다.",
  },
  {
    icon: "📊",
    title: "진행률 추적",
    desc: "고객 인터뷰 수, 메시지 발송 수, 첫 판매 시도까지 숫자로 확인합니다.",
  },
  {
    icon: "🔄",
    title: "회고 & 전략 조정",
    desc: "매주 실행 결과를 입력하면 AI가 다음 주 전략을 재조정합니다.",
  },
];

const tracksList = [
  {
    icon: "💡",
    name: "아이디어 검증",
    desc: "풀 가치 있는 문제를 찾고 실제 사람으로 검증",
    duration: "4주",
  },
  {
    icon: "🛠️",
    name: "MVP 설계",
    desc: "핵심 문제를 해결하는 가장 작은 버전 제작",
    duration: "4주",
  },
  {
    icon: "🎯",
    name: "첫 고객 확보",
    desc: "직접 연락과 스마트한 메시지로 첫 유료 고객 확보",
    duration: "4주",
  },
];

const steps = [
  { num: "01", title: "진단", desc: "현재 창업 단계, 목표, 역량을 분석합니다" },
  { num: "02", title: "트랙 배정", desc: "진단 결과에 따라 맞춤 프로그램을 추천합니다" },
  { num: "03", title: "주간 미션", desc: "매주 구체적인 실행 과제를 수행합니다" },
  { num: "04", title: "산출물 생성", desc: "AI와 함께 실제 사업용 문서를 만듭니다" },
  { num: "05", title: "회고 & 조정", desc: "결과를 바탕으로 다음 전략을 수정합니다" },
  { num: "06", title: "첫 매출", desc: "진짜 고객에게 진짜 돈을 받습니다" },
];

export default function LandingPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        {/* Hero */}
        <section className="relative overflow-hidden bg-gradient-to-b from-primary/5 to-background">
          <div className="mx-auto max-w-4xl px-4 py-24 text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-sm text-primary font-medium">
              YC Startup School 철학 기반
            </div>
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl leading-tight">
              아이디어를 사업으로 바꾸는
              <br />
              <span className="text-primary">AI 실행 프로그램</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-muted leading-relaxed">
              창업 공부 말고, 창업 실행.
              <br />
              문제 정의부터 고객 인터뷰, MVP, 첫 판매까지
              <br />
              단계별로 함께 가는 구조화된 프로그램입니다.
            </p>
            <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <Link
                href="/onboarding"
                className="rounded-xl bg-primary px-8 py-3.5 text-base font-semibold text-white shadow-lg shadow-primary/25 transition hover:bg-primary-dark hover:shadow-xl hover:shadow-primary/30"
              >
                무료 진단 시작하기
              </Link>
              <Link
                href="#how-it-works"
                className="rounded-xl border border-border px-8 py-3.5 text-base font-medium text-foreground transition hover:bg-surface-2"
              >
                어떻게 작동하나요?
              </Link>
            </div>
            <p className="mt-4 text-sm text-muted">
              무료로 진단받고, 맞춤 트랙을 확인하세요
            </p>
          </div>
        </section>

        {/* Problem */}
        <section className="border-t border-border bg-surface py-20">
          <div className="mx-auto max-w-4xl px-4">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-2xl font-bold sm:text-3xl">이런 경험 있으시죠?</h2>
              <div className="mt-10 grid gap-4 text-left sm:grid-cols-2">
                {[
                  "창업 강의는 많이 들었는데 실행을 못하겠다",
                  "아이디어는 있는데 검증을 어떻게 하는지 모르겠다",
                  "뭘 먼저 해야 할지 막막하다",
                  "혼자 하니까 방향을 잡기 어렵다",
                  "MVP를 어디까지 만들어야 하는지 모르겠다",
                  "고객을 어디서 어떻게 찾는지 모르겠다",
                ].map((text, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-3 rounded-lg border border-border bg-background p-4"
                  >
                    <span className="mt-0.5 text-danger">&#10005;</span>
                    <span className="text-sm">{text}</span>
                  </div>
                ))}
              </div>
              <p className="mt-8 text-muted">
                Founder Sprint는 이 모든 막힘을{" "}
                <strong className="text-foreground">구조화된 실행</strong>으로 해결합니다.
              </p>
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="py-20">
          <div className="mx-auto max-w-5xl px-4">
            <h2 className="text-center text-2xl font-bold sm:text-3xl">
              학습이 아니라 실행입니다
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-center text-muted">
              매주 해야 할 일을 알고, 실제 산출물을 만들고, 결과로 다음 전략을 조정합니다
            </p>
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {features.map((f) => (
                <div
                  key={f.title}
                  className="rounded-xl border border-border bg-surface p-6 transition hover:shadow-md"
                >
                  <span className="text-2xl">{f.icon}</span>
                  <h3 className="mt-3 font-semibold text-lg">{f.title}</h3>
                  <p className="mt-2 text-sm text-muted leading-relaxed">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Tracks */}
        <section className="border-t border-border bg-surface py-20">
          <div className="mx-auto max-w-5xl px-4">
            <h2 className="text-center text-2xl font-bold sm:text-3xl">3개 트랙</h2>
            <p className="mx-auto mt-3 max-w-xl text-center text-muted">
              진단 결과에 따라 가장 맞는 트랙으로 시작합니다
            </p>
            <div className="mt-12 grid gap-6 sm:grid-cols-3">
              {tracksList.map((t) => (
                <div
                  key={t.name}
                  className="rounded-xl border border-border bg-background p-6 text-center"
                >
                  <span className="text-4xl">{t.icon}</span>
                  <h3 className="mt-4 font-bold text-lg">{t.name}</h3>
                  <p className="mt-2 text-sm text-muted">{t.desc}</p>
                  <div className="mt-4 inline-flex items-center gap-1 rounded-full bg-surface-2 px-3 py-1 text-xs font-medium text-muted">
                    {t.duration}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section id="how-it-works" className="py-20">
          <div className="mx-auto max-w-4xl px-4">
            <h2 className="text-center text-2xl font-bold sm:text-3xl">진행 방식</h2>
            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {steps.map((s) => (
                <div
                  key={s.num}
                  className="flex items-start gap-4 rounded-xl border border-border bg-surface p-5"
                >
                  <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-primary/10 text-sm font-bold text-primary">
                    {s.num}
                  </span>
                  <div>
                    <h3 className="font-semibold">{s.title}</h3>
                    <p className="mt-1 text-sm text-muted">{s.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="border-t border-border bg-gradient-to-b from-primary/5 to-background py-20">
          <div className="mx-auto max-w-2xl px-4 text-center">
            <h2 className="text-2xl font-bold sm:text-3xl">
              생각만 많은 시간은 끝.
              <br />
              이번 주부터 실행하세요.
            </h2>
            <p className="mt-4 text-muted">
              3분 진단으로 당신에게 맞는 창업 트랙을 확인하세요.
            </p>
            <Link
              href="/onboarding"
              className="mt-8 inline-flex rounded-xl bg-primary px-8 py-3.5 text-base font-semibold text-white shadow-lg shadow-primary/25 transition hover:bg-primary-dark"
            >
              무료 진단 시작하기
            </Link>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-border py-8 text-center text-sm text-muted">
          <div className="mx-auto max-w-6xl px-4">
            <p>Founder Sprint — AI 창업 실행 프로그램</p>
            <p className="mt-1">YC Startup School 철학 기반 / 한국형 실행 프로그램</p>
          </div>
        </footer>
      </main>
    </>
  );
}
