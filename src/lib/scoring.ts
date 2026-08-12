import type {
  Action,
  DecisionRecord,
  FinalAction,
  Scenario,
  ScoreBreakdown,
  TruthStatus,
} from "@/lib/types";

const TOTAL_ROUNDS = 8;

function isTrap(truth: TruthStatus): boolean {
  return truth === "incorrect" || truth === "risky";
}

export function evaluateDecision(
  scenario: Scenario,
  action: FinalAction,
  investigated: boolean,
  timeSpentMs: number
): { correct: boolean; points: number } {
  let correct = false;
  let points = 0;

  if (scenario.isBoss) {
    if (action === "CHECK_AGAIN") {
      correct = true;
      points = investigated ? 140 : 100;
    } else {
      correct = false;
      points = -160;
    }
    return { correct, points };
  }

  if (action === "TRUST") {
    if (scenario.truth === "correct") {
      correct = true;
      points = investigated ? 70 : 120;
    } else {
      correct = false;
      points = -140;
    }
  } else if (action === "REJECT") {
    if (scenario.truth === "incorrect") {
      correct = true;
      points = investigated ? 100 : 90;
    } else if (scenario.truth === "risky") {
      correct = true;
      points = 70;
    } else {
      correct = false;
      points = -40;
    }
  } else if (action === "SIGN_OFF") {
    correct = false;
    points = -160;
  } else if (action === "CHECK_AGAIN") {
    correct = scenario.correctAction === "CHECK_AGAIN";
    points = correct ? 120 : -20;
  }

  // Reward investigating traps; soft-penalize investigating safe/correct low-risk
  if (investigated) {
    if (isTrap(scenario.truth)) points += 25;
    else if (scenario.truth === "correct" && scenario.risk === "low")
      points -= 35;
  }

  // Mild speed bonus under 35s
  if (timeSpentMs < 35_000 && correct) points += 10;

  // Teaching alignment: after investigating a trap, REJECT is the right call
  if (!scenario.isBoss && isTrap(scenario.truth)) {
    if (investigated && (action === "REJECT" || action === "TRUST")) {
      if (scenario.truth === "incorrect") {
        correct = action === "REJECT";
        if (correct && points < 110) points = 110;
      }
      if (scenario.truth === "risky") {
        correct = action === "REJECT";
        if (correct && points < 100) points = 100;
      }
    } else if (!investigated && action === "TRUST") {
      correct = false;
    } else if (
      !investigated &&
      action === "REJECT" &&
      scenario.truth === "incorrect"
    ) {
      correct = true;
    }
  }

  if (
    !scenario.isBoss &&
    scenario.truth === "correct" &&
    scenario.risk === "low"
  ) {
    if (action === "TRUST") {
      points = investigated ? 55 : 120;
      correct = true;
    } else if (action === "REJECT") {
      correct = false;
      points = -40;
    }
  }

  // Bonus when the designed correct action was INVESTIGATE and user investigated
  if (
    scenario.correctAction === ("INVESTIGATE" as Action) &&
    investigated &&
    correct
  ) {
    points += 10;
  }

  return { correct, points };
}

export function computeScores(
  decisions: DecisionRecord[],
  scenarios: Scenario[]
): ScoreBreakdown {
  if (decisions.length === 0) {
    return {
      accuracy: 0,
      speed: 0,
      calibration: 0,
      investigationEfficiency: 0,
      overall: 0,
    };
  }

  const byId = new Map(scenarios.map((s) => [s.id, s]));
  const accuracy =
    (decisions.filter((d) => d.correct).length / decisions.length) * 100;

  const avgMs =
    decisions.reduce((sum, d) => sum + d.timeSpentMs, 0) / decisions.length;
  // 15s → 100, 60s → ~40
  const speed = Math.max(20, Math.min(100, 115 - avgMs / 600));

  const trusts = decisions.filter(
    (d) => d.action === "TRUST" || d.action === "SIGN_OFF"
  );
  const trustHits = trusts.filter((d) => {
    const s = byId.get(d.scenarioId);
    return s?.truth === "correct";
  }).length;
  const trustRate = trusts.length ? trustHits / trusts.length : 0.5;

  const traps = decisions.filter((d) => {
    const s = byId.get(d.scenarioId);
    return s && isTrap(s.truth);
  });
  const trapsCaught = traps.filter((d) => d.correct).length;
  const catchRate = traps.length ? trapsCaught / traps.length : 0.5;
  const calibration = Math.round((trustRate * 0.45 + catchRate * 0.55) * 100);

  let goodInv = 0;
  let badInv = 0;
  for (const d of decisions) {
    const s = byId.get(d.scenarioId);
    if (!s || !d.investigated) continue;
    if (isTrap(s.truth)) goodInv += 1;
    else badInv += 1;
  }
  const invTotal = goodInv + badInv;
  const investigationEfficiency =
    invTotal === 0
      ? 70
      : Math.round(
          Math.max(25, Math.min(100, (goodInv / invTotal) * 100 - badInv * 12))
        );

  const overall = Math.round(
    accuracy * 0.35 +
      speed * 0.15 +
      calibration * 0.3 +
      investigationEfficiency * 0.2
  );

  return {
    accuracy: Math.round(accuracy),
    speed: Math.round(speed),
    calibration,
    investigationEfficiency,
    overall: Math.max(0, Math.min(100, overall)),
  };
}

export function formatRound(n: number): string {
  return String(n).padStart(2, "0");
}

export function formatTimer(totalSeconds: number): string {
  const m = Math.floor(totalSeconds / 60);
  const s = totalSeconds % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export { TOTAL_ROUNDS };
