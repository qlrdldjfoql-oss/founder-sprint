import type {
  User,
  AssessmentAnswer,
  AssessmentResult,
  FounderStage,
  UserTrack,
  UserMission,
  Artifact,
  ArtifactType,
  Reflection,
  ChatMessage,
  TrackId,
} from "./types";

const STORAGE_KEY = "founder-sprint";

interface AppState {
  user: User | null;
  assessment: AssessmentResult | null;
  activeTrack: UserTrack | null;
  artifacts: Artifact[];
  chatHistory: ChatMessage[];
  onboardingAnswers: AssessmentAnswer[];
}

function getDefaultState(): AppState {
  return {
    user: null,
    assessment: null,
    activeTrack: null,
    artifacts: [],
    chatHistory: [],
    onboardingAnswers: [],
  };
}

function loadState(): AppState {
  if (typeof window === "undefined") return getDefaultState();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : getDefaultState();
  } catch {
    return getDefaultState();
  }
}

function saveState(state: AppState) {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

// ─── Public API ───

export function getState(): AppState {
  return loadState();
}

export function setUser(user: User) {
  const s = loadState();
  s.user = user;
  saveState(s);
}

export function setAssessment(result: AssessmentResult) {
  const s = loadState();
  s.assessment = result;
  saveState(s);
}

export function setOnboardingAnswers(answers: AssessmentAnswer[]) {
  const s = loadState();
  s.onboardingAnswers = answers;
  saveState(s);
}

export function startTrack(trackId: TrackId) {
  const s = loadState();
  s.activeTrack = {
    trackId,
    currentWeek: 1,
    startedAt: new Date().toISOString(),
    missions: {},
    reflections: [],
  };
  saveState(s);
}

export function updateMission(missionId: string, data: Partial<UserMission>) {
  const s = loadState();
  if (!s.activeTrack) return;
  const existing = s.activeTrack.missions[missionId] || {
    missionId,
    status: "available" as const,
  };
  s.activeTrack.missions[missionId] = { ...existing, ...data };
  saveState(s);
}

export function completeMission(missionId: string, submission?: string, aiFeedback?: string) {
  updateMission(missionId, {
    status: "completed",
    submission,
    aiFeedback,
    completedAt: new Date().toISOString(),
  });
}

export function advanceWeek() {
  const s = loadState();
  if (!s.activeTrack) return;
  s.activeTrack.currentWeek += 1;
  saveState(s);
}

export function addReflection(reflection: Reflection) {
  const s = loadState();
  if (!s.activeTrack) return;
  s.activeTrack.reflections.push(reflection);
  saveState(s);
}

export function addArtifact(artifact: Omit<Artifact, "id" | "createdAt" | "updatedAt" | "version">) {
  const s = loadState();
  const newArtifact: Artifact = {
    ...artifact,
    id: crypto.randomUUID(),
    version: 1,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  s.artifacts.push(newArtifact);
  saveState(s);
  return newArtifact;
}

export function updateArtifact(id: string, content: string) {
  const s = loadState();
  const idx = s.artifacts.findIndex((a) => a.id === id);
  if (idx === -1) return;
  s.artifacts[idx].content = content;
  s.artifacts[idx].version += 1;
  s.artifacts[idx].updatedAt = new Date().toISOString();
  saveState(s);
}

export function addChatMessage(msg: Omit<ChatMessage, "id" | "timestamp">) {
  const s = loadState();
  s.chatHistory.push({
    ...msg,
    id: crypto.randomUUID(),
    timestamp: new Date().toISOString(),
  });
  saveState(s);
}

export function clearChatHistory() {
  const s = loadState();
  s.chatHistory = [];
  saveState(s);
}

export function resetAll() {
  if (typeof window === "undefined") return;
  localStorage.removeItem(STORAGE_KEY);
}

// ─── Assessment Logic ───

export function calculateAssessment(answers: AssessmentAnswer[]): AssessmentResult {
  const answerMap: Record<string, string> = {};
  answers.forEach((a) => {
    answerMap[a.questionId] = String(a.value);
  });

  let stage: FounderStage = "explorer";
  const stageVal = answerMap["stage"];
  if (stageVal === "no-idea") stage = "explorer";
  else if (stageVal === "has-idea") stage = "validator";
  else if (stageVal === "validated") stage = "builder";
  else if (stageVal === "has-product") stage = "seller";
  else if (stageVal === "has-customers") stage = "seller";
  else if (stageVal === "pivoting") stage = "pivoting";

  let trackId: TrackId = "idea-validation";
  if (stage === "explorer") trackId = "idea-validation";
  else if (stage === "validator") trackId = "idea-validation";
  else if (stage === "builder") trackId = "mvp-design";
  else if (stage === "seller") trackId = "first-customer";
  else if (stage === "pivoting") trackId = "idea-validation";

  const blocker = answerMap["blocker"];
  if (blocker === "no-customers" || blocker === "no-revenue") trackId = "first-customer";
  if (blocker === "no-build") trackId = "mvp-design";

  const strengths: string[] = [];
  const risks: string[] = [];

  const skill = answerMap["skill"];
  if (skill === "developer") strengths.push("빠르게 프로토타입을 만들 수 있습니다");
  if (skill === "designer") strengths.push("시각적 MVP를 빠르게 만들 수 있습니다");
  if (skill === "marketer") strengths.push("고객 확보에 강점이 있습니다");
  if (skill === "creator") strengths.push("AI 도구와 콘텐츠 제작에 강합니다");
  if (skill === "non-tech") strengths.push("수동 서비스형 MVP로 시작하기 좋습니다");

  if (answerMap["experience"] === "first") risks.push("첫 창업이라 고객 인터뷰가 어색할 수 있습니다");
  if (parseInt(answerMap["time"]) <= 5) risks.push("시간이 부족해 주당 목표를 줄여야 합니다");
  if (blocker === "no-idea") risks.push("아이디어 선택에 너무 오래 머물 수 있습니다");

  const firstWeekActions: Record<TrackId, string> = {
    "idea-validation": "이번 주에 문제 후보 10개를 적고, 하나를 선택하세요",
    "mvp-design": "이번 주에 MVP의 핵심 장면 하나를 묘사하세요",
    "first-customer": "이번 주에 잠재 고객 50명 리스트를 만드세요",
  };

  return {
    founderStage: stage,
    recommendedTrackId: trackId,
    strengths: strengths.length ? strengths : ["자기만의 독특한 관점이 있습니다"],
    risks: risks.length ? risks : ["꾸준한 실행이 가장 중요합니다"],
    firstWeekAction: firstWeekActions[trackId],
    scoreBreakdown: {
      ideaClarity: stageVal === "no-idea" ? 20 : stageVal === "has-idea" ? 50 : 80,
      customerUnderstanding: stageVal === "has-customers" ? 80 : 30,
      buildCapability: skill === "developer" ? 90 : skill === "designer" ? 70 : 40,
      salesReadiness: blocker === "no-revenue" ? 20 : blocker === "no-customers" ? 30 : 50,
    },
  };
}

// ─── Progress Helpers ───

export function getTrackProgress(userTrack: UserTrack | null): {
  completedMissions: number;
  totalMissions: number;
  percentage: number;
} {
  if (!userTrack) return { completedMissions: 0, totalMissions: 0, percentage: 0 };
  const completed = Object.values(userTrack.missions).filter(
    (m) => m.status === "completed"
  ).length;
  // Count from tracks data
  const { tracks } = require("./data/tracks");
  const track = tracks.find((t: { id: string }) => t.id === userTrack.trackId);
  const total = track
    ? track.weeks.reduce((sum: number, w: { missions: unknown[] }) => sum + w.missions.length, 0)
    : 0;
  return {
    completedMissions: completed,
    totalMissions: total,
    percentage: total > 0 ? Math.round((completed / total) * 100) : 0,
  };
}
