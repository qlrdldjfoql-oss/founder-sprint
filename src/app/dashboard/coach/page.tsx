"use client";

import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import { getState, addChatMessage } from "@/lib/store";
import { tracks } from "@/lib/data/tracks";
import type { ChatMessage, User, UserTrack, Track } from "@/lib/types";

const quickActions = [
  { label: "이번 주 뭘 해야 하나요?", icon: "🎯" },
  { label: "인터뷰 질문지를 만들어주세요", icon: "📋" },
  { label: "랜딩페이지 카피를 도와주세요", icon: "📝" },
  { label: "가격을 어떻게 정해야 하나요?", icon: "💰" },
  { label: "타겟 고객을 좁혀주세요", icon: "🎯" },
  { label: "지금 가장 중요한 건 뭐예요?", icon: "🔥" },
];

export default function CoachPage() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [activeTrack, setActiveTrack] = useState<UserTrack | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const state = getState();
    setUser(state.user);
    setActiveTrack(state.activeTrack);
    setMessages(state.chatHistory);
  }, []);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages]);

  const track = activeTrack
    ? (tracks.find((t) => t.id === activeTrack.trackId) as Track)
    : null;

  const generateCoachResponse = (userMessage: string): string => {
    const msg = userMessage.toLowerCase();
    const currentWeek = track?.weeks.find((w) => w.number === (activeTrack?.currentWeek || 1));
    const completedCount = activeTrack
      ? Object.values(activeTrack.missions).filter((m) => m.status === "completed").length
      : 0;

    if (msg.includes("이번 주") || msg.includes("뭘 해야") || msg.includes("다음")) {
      if (!currentWeek) return "먼저 트랙을 시작해주세요.";
      const pendingMissions = currentWeek.missions.filter(
        (m) => !activeTrack?.missions[m.id] || activeTrack.missions[m.id].status !== "completed"
      );
      if (pendingMissions.length === 0) {
        return `Week ${currentWeek.number}의 모든 미션을 완료했습니다! 회고를 작성하고 다음 주로 넘어가세요.\n\n다음 주에는 더 깊은 실행이 기다리고 있습니다.`;
      }
      const next = pendingMissions[0];
      return `이번 주 목표: ${currentWeek.objectiveKo}\n\n지금 해야 할 미션: **${next.titleKo}**\n${next.descriptionKo}\n\n예상 시간: ${next.estimatedMinutes}분\n\n💡 팁: ${next.tips[0]}\n\n지금 바로 시작하세요. 완벽하지 않아도 됩니다. 실행이 먼저입니다.`;
    }

    if (msg.includes("인터뷰") || msg.includes("질문")) {
      return `고객 인터뷰 질문지를 만들어드리겠습니다.\n\n핵심 원칙:\n- 과거 행동을 물어보세요 (\"마지막으로 이 문제를 겪은 게 언제였나요?\")\n- 현재 해결 방법을 물어보세요 (\"지금은 어떻게 하고 계세요?\")\n- \"이거 쓰실래요?\"는 절대 묻지 마세요\n\n추천 질문:\n\n1. 최근에 [문제]를 겪은 적이 있으신가요?\n2. 그때 어떻게 해결하셨나요?\n3. 그 방법에서 가장 불편한 점은 뭔가요?\n4. 이 문제를 해결하는 데 돈이나 시간을 쓰고 계신가요?\n5. 이상적으로는 어떻게 되면 좋겠나요?\n6. 다른 도구나 서비스를 찾아보신 적 있나요?\n7. 이 문제가 얼마나 자주 발생하나요?\n8. 이 문제 때문에 포기한 적이 있나요?\n9. 같은 문제를 겪는 사람이 주변에 있나요?\n10. 이게 해결되면 가장 큰 변화는 뭘까요?\n\n[산출물 페이지](/dashboard/artifacts)에서 AI로 맞춤 질문지를 생성할 수도 있습니다.`;
    }

    if (msg.includes("랜딩") || msg.includes("카피") || msg.includes("페이지")) {
      return `랜딩페이지 카피의 핵심 구조:\n\n**1. 헤드라인** (문제를 건드리세요)\n- \"[타겟]이 [문제]에서 벗어나는 방법\"\n- 예: \"소형 브랜드가 AI 광고를 3시간 만에 만드는 법\"\n\n**2. 서브헤드라인** (해결책 암시)\n- 구체적인 숫자나 결과를 넣으세요\n\n**3. 문제 공감 섹션**\n- 고객 인터뷰에서 나온 정확한 고통을 쓰세요\n\n**4. 해결책**\n- 기능이 아니라 결과를 말하세요\n\n**5. CTA**\n- 하나만. 명확하게.\n\n[산출물 페이지](/dashboard/artifacts)에서 AI로 전체 카피를 생성해보세요.`;
    }

    if (msg.includes("가격") || msg.includes("얼마")) {
      return `가격 설정 원칙:\n\n1. **경쟁사보다 먼저 고객 가치를 보세요**\n   - 이 서비스가 고객에게 절약해주는 시간/돈은 얼마인가?\n\n2. **3안을 만드세요**\n   - 저가: 핵심 기능만 (진입 장벽 낮추기)\n   - 중가: 추천 옵션 (대부분 여기 선택)\n   - 고가: 프리미엄 (앵커링 효과)\n\n3. **처음엔 높게 시작하세요**\n   - 내리긴 쉽지만 올리긴 어렵습니다\n   - \"비싸다\"는 피드백은 가치 전달이 약한 것이지, 가격이 높은 게 아닙니다\n\n4. **실험하세요**\n   - 첫 5명에게 각각 다른 가격을 제시해보세요\n   - 반응을 기록하세요\n\n지금 당신의 서비스에 대해 알려주시면 구체적인 가격안을 제안해드리겠습니다.`;
    }

    if (msg.includes("타겟") || msg.includes("고객") || msg.includes("좁")) {
      return `타겟 고객을 좁히는 프레임워크:\n\n**\"구체적일수록 팔린다\"**\n\n1. 직업/역할을 특정하세요\n   - ✗ \"마케터\" → ✓ \"직원 3명 이하 스마트스토어 운영자\"\n\n2. 문제의 강도를 확인하세요\n   - 이 문제 때문에 돈이나 시간을 이미 쓰고 있는가?\n\n3. 접근 가능성을 확인하세요\n   - 이 사람들이 모이는 곳을 아는가?\n   - 이번 주에 5명을 만날 수 있는가?\n\n4. 하나만 고르세요\n   - 여러 타겟을 동시에 공략하지 마세요\n   - 하나에 집중해서 첫 성공을 만드세요\n\n지금 당신이 생각하는 타겟을 알려주시면 더 좁혀드리겠습니다.`;
    }

    if (msg.includes("중요") || msg.includes("우선") || msg.includes("먼저")) {
      return `지금 가장 중요한 것:\n\n현재 ${completedCount}개 미션을 완료했습니다.\n\n${
        completedCount === 0
          ? "**첫 번째 미션을 시작하세요.** 완벽하게 준비되는 순간은 없습니다. 지금 시작하는 게 가장 중요합니다."
          : completedCount < 3
          ? "**고객과 대화하세요.** 머릿속에서 생각하는 시간을 줄이고, 실제 사람의 반응을 확인하세요."
          : "**다음 실험을 설계하세요.** 이미 좋은 실행을 하고 있습니다. 이제 검증 결과를 바탕으로 다음 가설을 만들어보세요."
      }\n\n기억하세요:\n- 공부보다 실행\n- 완벽보다 속도\n- 아이디어보다 고객 반응`;
    }

    // Default response
    return `좋은 질문입니다.\n\n지금 당신의 상황을 더 구체적으로 알려주시면 맞춤 조언을 드리겠습니다.\n\n예를 들어:\n- 지금 어떤 문제를 풀려고 하나요?\n- 이번 주에 뭘 시도했나요?\n- 가장 막히는 부분이 뭔가요?\n\n혹시 빠른 도움이 필요하시면 아래 버튼을 눌러보세요.`;
  };

  const handleSend = (text?: string) => {
    const messageText = text || input.trim();
    if (!messageText) return;

    const userMsg: ChatMessage = {
      id: crypto.randomUUID(),
      role: "user",
      content: messageText,
      timestamp: new Date().toISOString(),
    };
    addChatMessage({ role: "user", content: messageText });
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      const response = generateCoachResponse(messageText);
      const aiMsg: ChatMessage = {
        id: crypto.randomUUID(),
        role: "assistant",
        content: response,
        timestamp: new Date().toISOString(),
      };
      addChatMessage({ role: "assistant", content: response });
      setMessages((prev) => [...prev, aiMsg]);
      setIsTyping(false);
    }, 800 + Math.random() * 1200);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-3.5rem)]">
      {/* Header */}
      <div className="border-b border-border bg-surface px-4 py-3">
        <div className="mx-auto max-w-3xl flex items-center justify-between">
          <div>
            <h1 className="font-bold flex items-center gap-2">
              🤖 AI 창업 코치
            </h1>
            <p className="text-xs text-muted">
              냉정하고 구체적인 다음 행동을 제안합니다
            </p>
          </div>
          <Link
            href="/dashboard"
            className="rounded-lg border border-border px-3 py-1.5 text-xs text-muted transition hover:bg-surface-2"
          >
            대시보드
          </Link>
        </div>
      </div>

      {/* Messages */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-6">
        <div className="mx-auto max-w-3xl space-y-4">
          {messages.length === 0 && (
            <div className="text-center py-12">
              <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-3xl mb-4">
                🤖
              </div>
              <h2 className="font-bold text-lg mb-2">AI 창업 코치</h2>
              <p className="text-sm text-muted mb-6">
                지금 막힌 곳, 고민, 다음 행동을 물어보세요.
                <br />
                이론이 아니라 실행에 집중합니다.
              </p>
              <div className="grid gap-2 sm:grid-cols-2 max-w-md mx-auto">
                {quickActions.map((action) => (
                  <button
                    key={action.label}
                    onClick={() => handleSend(action.label)}
                    className="flex items-center gap-2 rounded-lg border border-border p-3 text-sm text-left transition hover:border-primary/30 hover:bg-primary/5"
                  >
                    <span>{action.icon}</span>
                    <span>{action.label}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                  msg.role === "user"
                    ? "bg-primary text-white rounded-br-md"
                    : "bg-surface border border-border rounded-bl-md"
                }`}
              >
                <div className="whitespace-pre-wrap">{msg.content}</div>
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="flex justify-start">
              <div className="rounded-2xl rounded-bl-md bg-surface border border-border px-4 py-3 text-sm text-muted">
                생각 중...
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Quick Actions (when messages exist) */}
      {messages.length > 0 && (
        <div className="border-t border-border bg-surface px-4 py-2">
          <div className="mx-auto max-w-3xl flex gap-2 overflow-x-auto">
            {quickActions.slice(0, 4).map((action) => (
              <button
                key={action.label}
                onClick={() => handleSend(action.label)}
                className="flex-shrink-0 rounded-full border border-border px-3 py-1 text-xs transition hover:bg-surface-2"
              >
                {action.icon} {action.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Input */}
      <div className="border-t border-border bg-surface px-4 py-3">
        <div className="mx-auto max-w-3xl flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && handleSend()}
            placeholder="질문이나 고민을 입력하세요..."
            className="flex-1 rounded-xl border border-border bg-background px-4 py-3 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
          />
          <button
            onClick={() => handleSend()}
            disabled={!input.trim()}
            className="rounded-xl bg-primary px-5 py-3 text-sm font-medium text-white transition hover:bg-primary-dark disabled:opacity-50 disabled:cursor-not-allowed"
          >
            보내기
          </button>
        </div>
      </div>
    </div>
  );
}
