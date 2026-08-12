import type {
  DecisionRecord,
  ProfileId,
  Scenario,
  ScoreBreakdown,
  TrustProfile,
} from "@/lib/types";
import { computeScores } from "@/lib/scoring";

const PROFILE_COPY: Record<
  ProfileId,
  Omit<TrustProfile, "id" | "scores">
> = {
  CALIBRATED: {
    title: "THE CALIBRATED ONE",
    blurb: "You don't check everything. You check the right things.",
    superpower: "Knowing what deserves a second look.",
    weakness: "You still over-check low-risk outputs occasionally.",
  },
  SKEPTIC: {
    title: "THE SKEPTIC",
    blurb: "You caught almost every trap. But you spent too much time checking.",
    superpower: "Almost nothing slips past you.",
    weakness: "Caution can cost you speed when the answer is safe.",
  },
  SPEEDRUNNER: {
    title: "THE SPEEDRUNNER",
    blurb: "You move fast. Maybe a little too fast.",
    superpower: "Decisive under pressure.",
    weakness: "High-confidence traps still get you.",
  },
  BELIEVER: {
    title: "THE BELIEVER",
    blurb: "You trust AI confidently. Sometimes too confidently.",
    superpower: "You unlock AI's speed advantage.",
    weakness: "You under-invest when the stakes spike.",
  },
  OVERCHECKER: {
    title: "THE OVERCHECKER",
    blurb: "You rarely get fooled. But AI isn't saving you much time.",
    superpower: "Evidence-first instinct.",
    weakness: "Investigation tokens vanish on low-risk work.",
  },
};

function isTrapScenario(s: Scenario): boolean {
  return s.truth === "incorrect" || s.truth === "risky";
}

export function buildTrustProfile(
  decisions: DecisionRecord[],
  scenarios: Scenario[]
): TrustProfile {
  const scores = computeScores(decisions, scenarios);
  const id = classifyProfile(decisions, scenarios, scores);
  return { id, scores, ...PROFILE_COPY[id] };
}

function classifyProfile(
  decisions: DecisionRecord[],
  scenarios: Scenario[],
  scores: ScoreBreakdown
): ProfileId {
  const byId = new Map(scenarios.map((s) => [s.id, s]));
  const invCount = decisions.filter((d) => d.investigated).length;
  const trustCount = decisions.filter(
    (d) => d.action === "TRUST" || d.action === "SIGN_OFF"
  ).length;
  const trapDecisions = decisions.filter((d) => {
    const s = byId.get(d.scenarioId);
    return s && isTrapScenario(s);
  });
  const trapsCaught = trapDecisions.filter((d) => d.correct).length;
  const trapCatchRate = trapDecisions.length
    ? trapsCaught / trapDecisions.length
    : 0;

  const overCheckedSafe = decisions.filter((d) => {
    const s = byId.get(d.scenarioId);
    return s && s.truth === "correct" && s.risk === "low" && d.investigated;
  }).length;

  const falseTrusts = decisions.filter((d) => {
    const s = byId.get(d.scenarioId);
    return (
      s &&
      isTrapScenario(s) &&
      (d.action === "TRUST" || d.action === "SIGN_OFF")
    );
  }).length;

  if (
    scores.calibration >= 80 &&
    scores.investigationEfficiency >= 75 &&
    scores.accuracy >= 70
  ) {
    return "CALIBRATED";
  }

  if (trapCatchRate >= 0.75 && (invCount >= 4 || scores.speed < 60)) {
    return overCheckedSafe >= 2 ? "OVERCHECKER" : "SKEPTIC";
  }

  if (falseTrusts >= 2 || (trustCount >= 5 && scores.accuracy < 60)) {
    return "BELIEVER";
  }

  if (scores.speed >= 78 && scores.accuracy < 75) {
    return "SPEEDRUNNER";
  }

  if (overCheckedSafe >= 2 || scores.investigationEfficiency < 55) {
    return "OVERCHECKER";
  }

  if (scores.overall >= 75) return "CALIBRATED";
  if (trustCount >= decisions.length * 0.6) return "BELIEVER";
  if (invCount >= decisions.length * 0.5) return "SKEPTIC";
  return "SPEEDRUNNER";
}
