"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { LIKERT_OPTIONS, PILLARS, QUESTIONS, STAGES } from "@/lib/questions";
import { calculateScore, isQualifiedLead } from "@/lib/scoring";
import { DIAGNOSIS, ACTION_LINE, OVERALL_HERO } from "@/lib/diagnoses";
import type { Answers, StageKey } from "@/lib/types";
import PillarRadar from "@/components/RadarChart";

type Step = "intake" | "questions" | "results";

export default function ScorecardPage() {
  const [step, setStep] = useState<Step>("intake");
  const [stage, setStage] = useState<StageKey | null>(null);
  const [answers, setAnswers] = useState<Answers>({});
  const [email, setEmail] = useState("");
  const [emailSubmitted, setEmailSubmitted] = useState(false);
  const [emailLoading, setEmailLoading] = useState(false);
  const [emailError, setEmailError] = useState<string | null>(null);

  const result = useMemo(() => {
    if (!stage) return null;
    return calculateScore(stage, answers);
  }, [stage, answers]);

  const allAnswered = QUESTIONS.every((q) => answers[q.id] !== undefined);

  function handleAnswer(qid: number, value: number) {
    setAnswers((prev) => ({ ...prev, [qid]: value }));
  }

  async function submitEmail(e: React.FormEvent) {
    e.preventDefault();
    setEmailLoading(true);
    setEmailError(null);
    try {
      const res = await fetch("/api/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          stage,
          overall: result?.overall,
          topBottleneck: result?.topBottleneck.pillar,
          pillarScores: result?.pillars.map((p) => ({
            pillar: p.pillar,
            score: p.score,
          })),
        }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error ?? "Failed to submit");
      }
      setEmailSubmitted(true);
    } catch (err) {
      setEmailError(
        err instanceof Error ? err.message : "Something went wrong."
      );
    } finally {
      setEmailLoading(false);
    }
  }

  return (
    <main className="min-h-screen flex flex-col">
      <header className="w-full border-b border-border">
        <div className="max-w-5xl mx-auto px-6 py-5 flex items-center justify-between">
          <Link href="/" className="text-sm font-mono tracking-tight">
            <span className="text-foreground">justin</span>
            <span className="text-accent">scales</span>
          </Link>
          <div className="text-xs font-mono uppercase tracking-widest text-muted-foreground">
            {step === "intake" && "Step 1 of 3"}
            {step === "questions" && "Step 2 of 3"}
            {step === "results" && "Your results"}
          </div>
        </div>
      </header>

      <div className="flex-1 max-w-3xl mx-auto w-full px-6 py-12 md:py-16">
        {step === "intake" && (
          <IntakeStep
            onSelect={(s) => {
              setStage(s);
              setStep("questions");
            }}
          />
        )}

        {step === "questions" && (
          <QuestionsStep
            answers={answers}
            onAnswer={handleAnswer}
            onSubmit={() => setStep("results")}
            allAnswered={allAnswered}
          />
        )}

        {step === "results" && result && (
          <ResultsStep
            result={result}
            email={email}
            setEmail={setEmail}
            submitEmail={submitEmail}
            emailSubmitted={emailSubmitted}
            emailLoading={emailLoading}
            emailError={emailError}
          />
        )}
      </div>
    </main>
  );
}

function IntakeStep({ onSelect }: { onSelect: (s: StageKey) => void }) {
  return (
    <div>
      <div className="text-xs font-mono uppercase tracking-widest text-accent mb-4">
        Stage Intake
      </div>
      <h1 className="text-3xl md:text-4xl font-semibold tracking-tight leading-tight">
        Where is your business right now?
      </h1>
      <p className="mt-4 text-muted-foreground">
        We use this to weight your results. A broken pillar at $100K is a
        different fix than the same broken pillar at $2M.
      </p>

      <div className="mt-10 space-y-3">
        {STAGES.map((s) => (
          <button
            key={s.key}
            onClick={() => onSelect(s.key)}
            className="w-full text-left bg-muted border border-border rounded-lg p-5 hover:border-accent transition-colors group"
          >
            <div className="flex items-center justify-between gap-4">
              <div>
                <div className="text-xs font-mono uppercase tracking-widest text-accent mb-1">
                  {s.range}
                </div>
                <div className="text-base font-medium">{s.label}</div>
              </div>
              <div className="text-muted-foreground group-hover:text-accent transition-colors">
                →
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

function QuestionsStep({
  answers,
  onAnswer,
  onSubmit,
  allAnswered,
}: {
  answers: Answers;
  onAnswer: (qid: number, value: number) => void;
  onSubmit: () => void;
  allAnswered: boolean;
}) {
  const answeredCount = Object.keys(answers).length;
  const progress = (answeredCount / QUESTIONS.length) * 100;

  return (
    <div>
      <div className="text-xs font-mono uppercase tracking-widest text-accent mb-4">
        20 Questions
      </div>
      <h1 className="text-3xl md:text-4xl font-semibold tracking-tight leading-tight">
        Rate each statement honestly.
      </h1>
      <p className="mt-4 text-muted-foreground">
        Higher = healthier. There's no benefit to gaming this; the diagnosis is
        only useful if it's accurate.
      </p>

      {/* Progress */}
      <div className="mt-8 sticky top-0 bg-background py-3 z-10 -mx-6 px-6 border-b border-border">
        <div className="flex items-center justify-between text-xs font-mono text-muted-foreground mb-2">
          <span>
            {answeredCount} of {QUESTIONS.length} answered
          </span>
          <span>{Math.round(progress)}%</span>
        </div>
        <div className="h-1 bg-muted rounded-full overflow-hidden">
          <div
            className="h-full bg-accent transition-all"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <div className="mt-12 space-y-12">
        {PILLARS.map((pillar) => {
          const pillarQuestions = QUESTIONS.filter(
            (q) => q.pillar === pillar.key
          );
          return (
            <div key={pillar.key}>
              <div className="text-xs font-mono uppercase tracking-widest text-accent mb-3">
                {pillar.name}
              </div>
              <div className="space-y-6">
                {pillarQuestions.map((q) => (
                  <QuestionRow
                    key={q.id}
                    qid={q.id}
                    text={q.text}
                    value={answers[q.id]}
                    onChange={onAnswer}
                  />
                ))}
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-16 flex flex-col items-start gap-3">
        <button
          onClick={onSubmit}
          disabled={!allAnswered}
          className="inline-flex items-center justify-center bg-accent text-accent-foreground px-6 py-3.5 rounded-md font-medium hover:opacity-90 transition-opacity disabled:opacity-30 disabled:cursor-not-allowed"
        >
          Get my results
        </button>
        {!allAnswered && (
          <div className="text-sm text-muted-foreground">
            Answer all {QUESTIONS.length} questions to see your results.
          </div>
        )}
      </div>
    </div>
  );
}

function QuestionRow({
  qid,
  text,
  value,
  onChange,
}: {
  qid: number;
  text: string;
  value: number | undefined;
  onChange: (qid: number, value: number) => void;
}) {
  return (
    <div className="bg-muted border border-border rounded-lg p-5">
      <div className="flex items-start gap-3 mb-4">
        <div className="text-xs font-mono text-muted-foreground mt-0.5">
          Q{qid}
        </div>
        <div className="text-base leading-relaxed">{text}</div>
      </div>
      <div className="grid grid-cols-5 gap-2">
        {LIKERT_OPTIONS.map((opt) => {
          const selected = value === opt.value;
          return (
            <button
              key={opt.value}
              onClick={() => onChange(qid, opt.value)}
              className={`text-xs py-2.5 px-2 rounded-md border transition-all ${
                selected
                  ? "bg-accent text-accent-foreground border-accent"
                  : "bg-background border-border text-muted-foreground hover:border-accent/50 hover:text-foreground"
              }`}
            >
              <div className="font-mono text-sm font-semibold">
                {opt.value}
              </div>
              <div className="text-[10px] mt-0.5 leading-tight">
                {opt.label}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function ResultsStep({
  result,
  email,
  setEmail,
  submitEmail,
  emailSubmitted,
  emailLoading,
  emailError,
}: {
  result: ReturnType<typeof calculateScore>;
  email: string;
  setEmail: (v: string) => void;
  submitEmail: (e: React.FormEvent) => Promise<void>;
  emailSubmitted: boolean;
  emailLoading: boolean;
  emailError: string | null;
}) {
  const hero = OVERALL_HERO[result.overallTier];
  const showCTA = isQualifiedLead(result);
  const stageLabel = STAGES.find((s) => s.key === result.stage)?.range;

  return (
    <div>
      {/* Hero */}
      <div className="mb-12">
        <div className="text-xs font-mono uppercase tracking-widest text-accent mb-3">
          Your Bottleneck Scorecard · {stageLabel}
        </div>
        <h1 className="text-3xl md:text-5xl font-semibold tracking-tight leading-[1.1]">
          {hero.title}
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">{hero.subtitle}</p>

        <div className="mt-8 grid grid-cols-2 gap-4">
          <div className="bg-muted border border-border rounded-lg p-5">
            <div className="text-xs font-mono uppercase tracking-widest text-muted-foreground mb-2">
              Overall Score
            </div>
            <div className="text-4xl font-semibold tabular-nums">
              {result.overall}
              <span className="text-xl text-muted-foreground">/100</span>
            </div>
          </div>
          <div className="bg-muted border border-border rounded-lg p-5">
            <div className="text-xs font-mono uppercase tracking-widest text-muted-foreground mb-2">
              Top Bottleneck
            </div>
            <div className="text-xl font-semibold text-accent leading-tight">
              {result.topBottleneck.name}
            </div>
            <div className="text-xs text-muted-foreground mt-1">
              Score: {result.topBottleneck.score}/100
            </div>
          </div>
        </div>
      </div>

      {/* Radar */}
      <div className="mb-12 bg-muted border border-border rounded-lg p-4 md:p-6">
        <div className="text-xs font-mono uppercase tracking-widest text-muted-foreground mb-3">
          Your 10 Pillars
        </div>
        <PillarRadar pillars={result.pillars} />
      </div>

      {/* Diagnosis */}
      <div className="mb-12 border-l-2 border-accent pl-5">
        <div className="text-xs font-mono uppercase tracking-widest text-accent mb-3">
          The Diagnosis
        </div>
        <p className="text-lg leading-relaxed text-foreground/95">
          {DIAGNOSIS[result.topBottleneck.pillar]}
        </p>
      </div>

      {/* Top 3 fixes */}
      <div className="mb-12">
        <div className="text-xs font-mono uppercase tracking-widest text-accent mb-4">
          Top 3 Fixes (ranked by opportunity)
        </div>
        <div className="space-y-3">
          {result.topThreeFixes.map((p, idx) => (
            <div
              key={p.pillar}
              className="bg-muted border border-border rounded-lg p-5"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="text-xs font-mono text-accent">
                      #{idx + 1}
                    </div>
                    <div className="text-base font-semibold">{p.name}</div>
                    <div className="text-xs font-mono text-muted-foreground">
                      {p.score}/100
                    </div>
                  </div>
                  <div className="text-sm text-muted-foreground leading-relaxed">
                    {ACTION_LINE[p.pillar]}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Pillar breakdown */}
      <div className="mb-12">
        <div className="text-xs font-mono uppercase tracking-widest text-muted-foreground mb-4">
          Full Breakdown
        </div>
        <div className="bg-muted border border-border rounded-lg overflow-hidden">
          {result.pillars.map((p, idx) => (
            <div
              key={p.pillar}
              className={`flex items-center justify-between gap-4 p-4 ${
                idx !== result.pillars.length - 1
                  ? "border-b border-border"
                  : ""
              }`}
            >
              <div className="flex-1">
                <div className="text-sm font-medium">{p.name}</div>
                <div className="text-xs text-muted-foreground capitalize">
                  {p.tier}
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-24 h-1.5 bg-background rounded-full overflow-hidden">
                  <div
                    className="h-full transition-all"
                    style={{
                      width: `${p.score}%`,
                      backgroundColor:
                        p.tier === "critical"
                          ? "#ef4444"
                          : p.tier === "weak"
                          ? "#f59e0b"
                          : p.tier === "functional"
                          ? "#84cc16"
                          : "#10b981",
                    }}
                  />
                </div>
                <div className="text-sm font-mono tabular-nums w-12 text-right">
                  {p.score}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Email gate */}
      <div className="mb-12 bg-muted border border-border rounded-lg p-6 md:p-8">
        <div className="text-xs font-mono uppercase tracking-widest text-accent mb-3">
          Free Playbook
        </div>
        {!emailSubmitted ? (
          <>
            <h2 className="text-2xl font-semibold mb-2">
              Get the {result.topBottleneck.name} Playbook
            </h2>
            <p className="text-muted-foreground mb-6">
              A 7-page operator's guide to fixing {result.topBottleneck.name}{" "}
              at your stage. The exact moves, in order. Real examples from
              service businesses. Free.
            </p>
            <form
              onSubmit={submitEmail}
              className="flex flex-col sm:flex-row gap-3"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@yourbusiness.com"
                className="flex-1 bg-background border border-border rounded-md px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-accent transition-colors"
              />
              <button
                type="submit"
                disabled={emailLoading}
                className="inline-flex items-center justify-center bg-accent text-accent-foreground px-6 py-3 rounded-md font-medium hover:opacity-90 transition-opacity disabled:opacity-50"
              >
                {emailLoading ? "Sending..." : "Send it to me"}
              </button>
            </form>
            {emailError && (
              <div className="text-sm text-red-400 mt-3">{emailError}</div>
            )}
          </>
        ) : (
          <>
            <h2 className="text-2xl font-semibold mb-2">
              Your playbook is ready.
            </h2>
            <p className="text-muted-foreground mb-6">
              The {result.topBottleneck.name} Playbook covers the exact moves,
              in order, for fixing this at your stage. Open it now. We've also
              saved your email so we can send the next playbook when you're
              ready.
            </p>
            <Link
              href={`/playbooks/${result.topBottleneck.pillar}`}
              className="inline-flex items-center justify-center bg-accent text-accent-foreground px-6 py-3 rounded-md font-medium hover:opacity-90 transition-opacity"
            >
              Open the {result.topBottleneck.name} Playbook →
            </Link>
          </>
        )}
      </div>

      {/* Qualified-lead CTA */}
      {showCTA && (
        <div className="mb-12 bg-background border-2 border-accent rounded-lg p-6 md:p-8">
          <div className="text-xs font-mono uppercase tracking-widest text-accent mb-3">
            One-on-one
          </div>
          <h2 className="text-2xl font-semibold mb-2">
            Want a real diagnostic instead of a scorecard?
          </h2>
          <p className="text-muted-foreground mb-6 leading-relaxed">
            30 minutes with me. I pull the actual numbers, look at the real
            workflows, and tell you exactly which 2-3 fixes will move the
            business in the next 90 days. No pitch. No course.
          </p>
          <a
            href="https://cal.com/justinscales"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center bg-accent text-accent-foreground px-6 py-3 rounded-md font-medium hover:opacity-90 transition-opacity"
          >
            Book a call →
          </a>
        </div>
      )}

      <div className="text-center pt-8 border-t border-border">
        <Link
          href="/"
          className="text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          ← Back to home
        </Link>
      </div>
    </div>
  );
}
