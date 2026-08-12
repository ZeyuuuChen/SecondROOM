"use client";

import { ActionButtons } from "@/components/ActionButtons";
import { GameCard } from "@/components/GameCard";
import { HowItWorks } from "@/components/HowItWorks";
import { InvestigationPanel } from "@/components/InvestigationPanel";
import { Landing } from "@/components/Landing";
import { ResultReveal } from "@/components/ResultReveal";
import { RoleSelector } from "@/components/RoleSelector";
import { RoomMode } from "@/components/RoomMode";
import { ScoreBar } from "@/components/ScoreBar";
import { TrustProfile } from "@/components/TrustProfile";
import { ROLES } from "@/data/scenarios";
import {
  advanceRound,
  commitAction,
  createInitialState,
  currentScenario,
  spendInvestigation,
  startGame,
} from "@/lib/game";
import { buildTrustProfile } from "@/lib/profiles";
import { TOTAL_ROUNDS } from "@/lib/scoring";
import type { FinalAction, InvestigationKind, Role } from "@/lib/types";
import { useCallback, useEffect, useMemo, useState } from "react";

export function GameApp() {
  const [state, setState] = useState(createInitialState);
  const [selectedRole, setSelectedRole] = useState<Role | null>(null);
  const [howOpen, setHowOpen] = useState(false);
  const [roomOpen, setRoomOpen] = useState(false);

  const scenario = currentScenario(state);
  const inPlay = state.phase === "game" || state.phase === "investigation";

  const finish = useCallback((action: FinalAction) => {
    setState((s) => commitAction(s, action));
  }, []);

  const openInvestigate = useCallback(() => {
    setState((s) => {
      if (s.investigationTokens <= 0) return s;
      return { ...s, phase: "investigation" };
    });
  }, []);

  const checkAgain = useCallback(() => {
    setState((s) => {
      if (s.phase === "investigation" || s.usedInvestigations.length > 0) {
        return commitAction(s, "CHECK_AGAIN");
      }
      if (s.investigationTokens <= 0) {
        return commitAction(s, "CHECK_AGAIN");
      }
      return { ...s, phase: "investigation" };
    });
  }, []);

  const onKey = useCallback(
    (e: KeyboardEvent) => {
      if (!inPlay || !scenario) return;
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;

      if (scenario.isBoss) {
        if (e.key === "ArrowRight") finish("SIGN_OFF");
        if (e.key === "ArrowLeft" || e.key === "ArrowDown") checkAgain();
        return;
      }

      if (state.phase === "investigation") {
        if (e.key === "ArrowLeft") finish("REJECT");
        if (e.key === "ArrowRight") finish("TRUST");
        return;
      }

      if (e.key === "ArrowLeft") finish("REJECT");
      if (e.key === "ArrowRight") finish("TRUST");
      if (e.key === "ArrowDown") openInvestigate();
    },
    [checkAgain, finish, inPlay, openInvestigate, scenario, state.phase]
  );

  useEffect(() => {
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onKey]);

  const profile = useMemo(() => {
    if (state.phase !== "profile") return null;
    return buildTrustProfile(state.decisions, state.scenarios);
  }, [state.decisions, state.phase, state.scenarios]);

  const beginWithRole = (role: Role, demo = false) => {
    setSelectedRole(role);
    setState((s) => startGame(s, role, demo));
  };

  if (state.phase === "landing") {
    return (
      <>
        <Landing
          onStart={() => setState((s) => ({ ...s, phase: "role" }))}
          onDemo={() => beginWithRole("Marketing", true)}
          onHowItWorks={() => setHowOpen(true)}
        />
        <HowItWorks open={howOpen} onClose={() => setHowOpen(false)} />
      </>
    );
  }

  if (state.phase === "role") {
    return (
      <RoleSelector
        selected={selectedRole}
        onSelect={setSelectedRole}
        onStart={() => {
          if (selectedRole) beginWithRole(selectedRole);
        }}
        onSurprise={() => {
          const role = ROLES[Math.floor(Math.random() * ROLES.length)];
          beginWithRole(role);
        }}
        onBack={() => setState(createInitialState())}
      />
    );
  }

  if (state.phase === "result" && scenario && state.lastResult) {
    return (
      <div className="min-h-[100dvh] py-6">
        <ScoreBar
          round={state.currentRound}
          totalRounds={state.scenarios.length || TOTAL_ROUNDS}
          durationSeconds={state.timerSeconds}
          roundStartTime={state.roundStartTime}
          tokens={state.investigationTokens}
          isDemo={state.isDemo}
          live={false}
        />
        <ResultReveal
          scenario={scenario}
          result={state.lastResult}
          onContinue={() => setState((s) => advanceRound(s))}
        />
      </div>
    );
  }

  if (state.phase === "profile" && profile) {
    return (
      <TrustProfile
        profile={profile}
        role={state.role}
        onPlayAgain={() => {
          if (state.role) beginWithRole(state.role, state.isDemo);
          else setState(createInitialState());
        }}
        onTryAnotherRole={() => {
          setState({ ...createInitialState(), phase: "role" });
          setSelectedRole(null);
        }}
      />
    );
  }

  if (!scenario) {
    return (
      <div className="flex min-h-[100dvh] items-center justify-center">
        <p>Loading scenarios…</p>
      </div>
    );
  }

  const roleLabel = scenario.isBoss
    ? `${state.role ?? "Executive"} · Sign-off`
    : scenario.role;

  return (
    <div className="flex min-h-[100dvh] flex-col pb-10">
      <ScoreBar
        round={state.currentRound}
        totalRounds={state.scenarios.length || TOTAL_ROUNDS}
        durationSeconds={state.timerSeconds}
        roundStartTime={state.roundStartTime}
        tokens={state.investigationTokens}
        isDemo={state.isDemo}
        live={inPlay}
      />

      <div className="mx-auto mb-4 flex w-full max-w-6xl justify-end px-4 md:px-6">
        <button
          type="button"
          onClick={() => setRoomOpen(true)}
          className="focus-ring rounded-full border border-white/10 px-4 py-2 text-xs tracking-[0.18em] text-[var(--muted)] hover:text-white"
        >
          ASK THE ROOM
        </button>
      </div>

      {state.phase === "investigation" ? (
        <InvestigationPanel
          scenario={scenario}
          tokensLeft={state.investigationTokens}
          used={state.usedInvestigations}
          bossMode={scenario.isBoss}
          onInvestigate={(kind: InvestigationKind) =>
            setState((s) => spendInvestigation(s, kind))
          }
          onTrust={() => finish(scenario.isBoss ? "SIGN_OFF" : "TRUST")}
          onReject={() =>
            finish(scenario.isBoss ? "CHECK_AGAIN" : "REJECT")
          }
        />
      ) : (
        <>
          <div className="flex flex-1 items-center px-4 py-4">
            <GameCard
              scenario={scenario}
              roleLabel={roleLabel}
              round={state.currentRound}
              onSwipe={(intent) => {
                if (scenario.isBoss) {
                  if (intent === "TRUST") finish("SIGN_OFF");
                  else checkAgain();
                  return;
                }
                if (intent === "INVESTIGATE") openInvestigate();
                else finish(intent);
              }}
            />
          </div>
          <ActionButtons
            bossMode={scenario.isBoss}
            investigateDisabled={state.investigationTokens <= 0}
            onReject={() =>
              scenario.isBoss ? checkAgain() : finish("REJECT")
            }
            onInvestigate={openInvestigate}
            onTrust={() =>
              finish(scenario.isBoss ? "SIGN_OFF" : "TRUST")
            }
          />
          <p className="mt-4 text-center text-xs tracking-[0.18em] text-[var(--muted)]">
            ← REJECT · ↓ INVESTIGATE · → TRUST
          </p>
        </>
      )}

      <RoomMode open={roomOpen} onClose={() => setRoomOpen(false)} />
    </div>
  );
}
