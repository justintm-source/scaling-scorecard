import type {
  Answers,
  PillarKey,
  PillarResult,
  ScoreResult,
  StageKey,
} from "./types";
import { PILLARS, QUESTIONS } from "./questions";
import { STAGE_WEIGHTS } from "./weights";

function tierFor(score: number): PillarResult["tier"] {
  if (score <= 40) return "critical";
  if (score <= 60) return "weak";
  if (score <= 80) return "functional";
  return "strong";
}

function overallTierFor(score: number): ScoreResult["overallTier"] {
  if (score <= 40) return "pre-foundation";
  if (score <= 60) return "stuck";
  if (score <= 80) return "scaling";
  return "scaled";
}

export function calculateScore(stage: StageKey, answers: Answers): ScoreResult {
  const weights = STAGE_WEIGHTS[stage];

  // Compute pillar scores: sum of 2 questions (range 2-10), rescaled to 0-100.
  const pillars: PillarResult[] = PILLARS.map((pillar) => {
    const questionIds = QUESTIONS.filter((q) => q.pillar === pillar.key).map(
      (q) => q.id
    );
    const sum = questionIds.reduce(
      (acc, qid) => acc + (answers[qid] ?? 1),
      0
    );
    const rawScore = ((sum - 2) / 8) * 100;
    const score = Math.max(0, Math.min(100, Math.round(rawScore)));
    const weight = weights[pillar.key];
    const opportunity = weight * (100 - score);

    return {
      pillar: pillar.key,
      name: pillar.name,
      category: pillar.category,
      score,
      tier: tierFor(score),
      weight,
      opportunity,
    };
  });

  // Stage-weighted overall: Σ(score × weight) / Σ(weights)
  const totalWeight = pillars.reduce((acc, p) => acc + p.weight, 0);
  const weightedSum = pillars.reduce((acc, p) => acc + p.score * p.weight, 0);
  const overall = Math.round(weightedSum / totalWeight);

  // Sort by opportunity descending for top 3 fixes.
  const sortedByOpportunity = [...pillars].sort(
    (a, b) => b.opportunity - a.opportunity
  );

  return {
    stage,
    overall,
    overallTier: overallTierFor(overall),
    pillars,
    topBottleneck: sortedByOpportunity[0],
    topThreeFixes: sortedByOpportunity.slice(0, 3),
  };
}

export function isQualifiedLead(result: ScoreResult): boolean {
  // Show "book a call" only for Stage 3+ with overall < 60.
  const qualifiedStages: StageKey[] = ["stage3", "stage4", "stage5"];
  return qualifiedStages.includes(result.stage) && result.overall < 60;
}
