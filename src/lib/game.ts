import {
  DEMO_SEQUENCE_IDS,
  getScenariosByIds,
  pickScenariosForRole,
} from "@/data/scenarios";
import type {
  FinalAction,
  GameState,
  InvestigationKind,
  Role,
} from "@/lib/types";
import { evaluateDecision, TOTAL_ROUNDS } from "@/lib/scoring";

export const INITIAL_TOKENS = 5;
export const ROUND_TIMER_SECONDS = 45;
export const BOSS_TIMER_SECONDS = 30;

export function createInitialState(): GameState {
  return {
    phase: "landing",
    role: null,
    isDemo: false,
    scenarios: [],
    currentRound: 0,
    investigationTokens: INITIAL_TOKENS,
    decisions: [],
    roundStartTime: 0,
    usedInvestigations: [],
    lastResult: null,
    timerSeconds: ROUND_TIMER_SECONDS,
  };
}

export function startGame(
  state: GameState,
  role: Role,
  isDemo = false
): GameState {
  const scenarios = isDemo
    ? getScenariosByIds(DEMO_SEQUENCE_IDS)
    : pickScenariosForRole(role, TOTAL_ROUNDS);

  return {
    ...state,
    phase: "game",
    role,
    isDemo,
    scenarios,
    currentRound: 1,
    investigationTokens: INITIAL_TOKENS,
    decisions: [],
    roundStartTime: Date.now(),
    usedInvestigations: [],
    lastResult: null,
    timerSeconds: scenarios[0]?.isBoss
      ? BOSS_TIMER_SECONDS
      : ROUND_TIMER_SECONDS,
  };
}

export function currentScenario(state: GameState) {
  return state.scenarios[state.currentRound - 1] ?? null;
}

export function spendInvestigation(
  state: GameState,
  kind: InvestigationKind
): GameState {
  if (state.investigationTokens <= 0) return state;
  if (state.usedInvestigations.includes(kind)) return state;
  return {
    ...state,
    investigationTokens: state.investigationTokens - 1,
    usedInvestigations: [...state.usedInvestigations, kind],
    phase: "investigation",
  };
}

export function commitAction(
  state: GameState,
  action: FinalAction
): GameState {
  const scenario = currentScenario(state);
  if (!scenario) return state;

  const investigated = state.usedInvestigations.length > 0;
  const timeSpentMs = Date.now() - state.roundStartTime;
  const { correct, points } = evaluateDecision(
    scenario,
    action,
    investigated,
    timeSpentMs
  );

  const record = {
    scenarioId: scenario.id,
    action,
    investigated,
    investigationUsed: [...state.usedInvestigations],
    correct,
    points,
    timeSpentMs,
    round: state.currentRound,
  };

  return {
    ...state,
    phase: "result",
    decisions: [...state.decisions, record],
    lastResult: record,
  };
}

export function advanceRound(state: GameState): GameState {
  if (state.currentRound >= state.scenarios.length) {
    return { ...state, phase: "profile" };
  }

  const nextRound = state.currentRound + 1;
  const next = state.scenarios[nextRound - 1];

  return {
    ...state,
    phase: "game",
    currentRound: nextRound,
    roundStartTime: Date.now(),
    usedInvestigations: [],
    lastResult: null,
    timerSeconds: next?.isBoss ? BOSS_TIMER_SECONDS : ROUND_TIMER_SECONDS,
  };
}

export function totalPoints(state: GameState): number {
  return state.decisions.reduce((sum, d) => sum + d.points, 0);
}
