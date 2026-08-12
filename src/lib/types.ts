export type Role =
  | "Marketing"
  | "Finance"
  | "Sales"
  | "HR"
  | "Engineering"
  | "Operations";

export type TrapType =
  | "OUTDATED_SOURCE"
  | "OVERGENERALIZATION"
  | "WRONG_INTERPRETATION"
  | "CITATION_TRAP"
  | "MISSING_CONTEXT"
  | "CONFIDENCE_TRAP"
  | "CORRECT_BUT_RISKY"
  | "CORRECT_AND_SAFE";

export type TruthStatus = "correct" | "incorrect" | "risky";

export type Action = "TRUST" | "INVESTIGATE" | "REJECT";

export type FinalAction = "TRUST" | "REJECT" | "SIGN_OFF" | "CHECK_AGAIN";

export type InvestigationKind = "OPEN_SOURCE" | "ASK_SECOND_AI" | "CHECK_CONTEXT";

export interface InvestigationOption {
  id: InvestigationKind;
  title: string;
  result: string;
  hint?: string;
}

export interface Scenario {
  id: string;
  role: Role;
  title: string;
  task: string;
  aiAnswer: string;
  confidence: number;
  truth: TruthStatus;
  trapType: TrapType;
  risk: "low" | "medium" | "high";
  source: string;
  evidence: string;
  investigationOptions: InvestigationOption[];
  correctAction: Action | "CHECK_AGAIN";
  explanation: string;
  isBoss?: boolean;
}

export interface DecisionRecord {
  scenarioId: string;
  action: FinalAction;
  investigated: boolean;
  investigationUsed: InvestigationKind[];
  correct: boolean;
  points: number;
  timeSpentMs: number;
  round: number;
}

export interface ScoreBreakdown {
  accuracy: number;
  speed: number;
  calibration: number;
  investigationEfficiency: number;
  overall: number;
}

export type ProfileId =
  | "CALIBRATED"
  | "SKEPTIC"
  | "SPEEDRUNNER"
  | "BELIEVER"
  | "OVERCHECKER";

export interface TrustProfile {
  id: ProfileId;
  title: string;
  blurb: string;
  superpower: string;
  weakness: string;
  scores: ScoreBreakdown;
}

export type AppPhase =
  | "landing"
  | "role"
  | "game"
  | "result"
  | "investigation"
  | "profile";

export interface GameState {
  phase: AppPhase;
  role: Role | null;
  isDemo: boolean;
  scenarios: Scenario[];
  currentRound: number;
  investigationTokens: number;
  decisions: DecisionRecord[];
  roundStartTime: number;
  usedInvestigations: InvestigationKind[];
  lastResult: DecisionRecord | null;
  timerSeconds: number;
}
