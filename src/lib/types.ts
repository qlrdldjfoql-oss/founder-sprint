// ─── User & Assessment ───
export type FounderStage =
  | "explorer"
  | "validator"
  | "builder"
  | "seller"
  | "pivoting"
  | "pitching";

export type BusinessGoal = "side" | "full" | "investment" | "unsure";

export type SkillProfile =
  | "developer"
  | "designer"
  | "marketer"
  | "creator"
  | "generalist"
  | "non-tech";

export interface User {
  id: string;
  name: string;
  email: string;
  founderStage: FounderStage;
  businessGoal: BusinessGoal;
  skillProfile: SkillProfile;
  timeCommitment: number; // hours per week
  industry: string;
  createdAt: string;
}

export interface AssessmentAnswer {
  questionId: string;
  value: string | number;
}

export interface AssessmentResult {
  founderStage: FounderStage;
  recommendedTrackId: string;
  strengths: string[];
  risks: string[];
  firstWeekAction: string;
  scoreBreakdown: Record<string, number>;
}

// ─── Track & Mission ───
export type TrackId = "idea-validation" | "mvp-design" | "first-customer";

export interface Track {
  id: TrackId;
  name: string;
  nameKo: string;
  description: string;
  descriptionKo: string;
  duration: number; // weeks
  targetStage: FounderStage[];
  icon: string;
  color: string;
  weeks: Week[];
}

export interface Week {
  number: number;
  title: string;
  titleKo: string;
  objective: string;
  objectiveKo: string;
  missions: Mission[];
}

export interface Mission {
  id: string;
  title: string;
  titleKo: string;
  description: string;
  descriptionKo: string;
  successCriteria: string[];
  estimatedMinutes: number;
  type: "action" | "reflection" | "artifact" | "interview";
  artifactType?: ArtifactType;
  tips: string[];
  commonMistakes: string[];
}

// ─── User Progress ───
export type MissionStatus = "locked" | "available" | "in_progress" | "completed";

export interface UserMission {
  missionId: string;
  status: MissionStatus;
  submission?: string;
  aiFeedback?: string;
  completedAt?: string;
}

export interface UserTrack {
  trackId: TrackId;
  currentWeek: number;
  startedAt: string;
  missions: Record<string, UserMission>;
  reflections: Reflection[];
}

// ─── Artifacts ───
export type ArtifactType =
  | "problem-statement"
  | "interview-questions"
  | "value-proposition"
  | "landing-copy"
  | "outreach-messages"
  | "customer-persona"
  | "mvp-spec"
  | "pricing-plan"
  | "pitch-script"
  | "action-plan";

export interface Artifact {
  id: string;
  type: ArtifactType;
  title: string;
  content: string;
  version: number;
  createdAt: string;
  updatedAt: string;
}

// ─── Reflection ───
export interface Reflection {
  week: number;
  wins: string;
  blockers: string;
  learnings: string;
  nextAction: string;
  metrics: ReflectionMetrics;
  aiFeedback?: string;
  submittedAt: string;
  // ── YC Weekly Update Format (optional, new) ──
  weeklyGoal?: string;
  goalAchieved?: "hit" | "partial" | "miss";
  biggestBlocker?: string;
  tasksAndImpact?: string;
  stage?: string; // stage id from stageOKRs
  fakeProgressHours?: number; // time spent on "fake progress" activities
}

export interface ReflectionMetrics {
  interviewsDone: number;
  messagesSent: number;
  landingPageReady: boolean;
  firstSaleAttempted: boolean;
  revenue: number;
}

// ─── AI Coach ───
export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
  actionButtons?: ActionButton[];
}

export interface ActionButton {
  label: string;
  action: string;
  icon?: string;
}

// ─── Experiment ───
export interface Experiment {
  id: string;
  hypothesis: string;
  method: string;
  metric: string;
  duration: string;
  result?: string;
  nextStep?: string;
  status: "planned" | "running" | "completed";
}

// ─── Onboarding Questions ───
export interface OnboardingQuestion {
  id: string;
  question: string;
  questionKo: string;
  type: "single" | "multi" | "scale" | "text";
  options?: { value: string; label: string; labelKo: string }[];
  min?: number;
  max?: number;
}
