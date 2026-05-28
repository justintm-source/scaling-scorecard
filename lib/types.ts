export type PillarKey =
  | "offer"
  | "marketing"
  | "sales"
  | "onboarding"
  | "delivery"
  | "retention"
  | "team"
  | "systems"
  | "reporting"
  | "finance";

export type StageKey = "stage1" | "stage2" | "stage3" | "stage4" | "stage5";

export type CategoryKey = "get" | "keep" | "run";

export interface Stage {
  key: StageKey;
  label: string;
  range: string;
}

export interface Pillar {
  key: PillarKey;
  name: string;
  category: CategoryKey;
}

export interface Question {
  id: number;
  pillar: PillarKey;
  text: string;
}

export type Answers = Record<number, number>; // questionId -> 1-5

export interface PillarResult {
  pillar: PillarKey;
  name: string;
  category: CategoryKey;
  score: number; // 0-100
  tier: "critical" | "weak" | "functional" | "strong";
  weight: number; // 1-3 based on stage
  opportunity: number; // weight * (100 - score)
}

export interface ScoreResult {
  stage: StageKey;
  overall: number; // 0-100, stage-weighted
  overallTier: "pre-foundation" | "stuck" | "scaling" | "scaled";
  pillars: PillarResult[];
  topBottleneck: PillarResult;
  topThreeFixes: PillarResult[];
}
