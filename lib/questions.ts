import type { Pillar, Question, Stage } from "./types";

export const STAGES: Stage[] = [
  { key: "stage1", label: "Pre-revenue or just starting", range: "$0–$100K" },
  { key: "stage2", label: "Getting traction", range: "$100K–$500K" },
  { key: "stage3", label: "Stuck or burning out", range: "$500K–$1M" },
  { key: "stage4", label: "Building the team", range: "$1M–$3M" },
  { key: "stage5", label: "Scaled and compounding", range: "$3M+" },
];

export const PILLARS: Pillar[] = [
  { key: "offer", name: "Offer & Positioning", category: "get" },
  { key: "marketing", name: "Marketing", category: "get" },
  { key: "sales", name: "Sales", category: "get" },
  { key: "onboarding", name: "Onboarding", category: "keep" },
  { key: "delivery", name: "Delivery", category: "keep" },
  { key: "retention", name: "Customer Success & Retention", category: "keep" },
  { key: "team", name: "Team & Leadership", category: "run" },
  { key: "systems", name: "Systems & Automation", category: "run" },
  { key: "reporting", name: "Reporting & Analytics", category: "run" },
  { key: "finance", name: "Finance & Admin", category: "run" },
];

export const QUESTIONS: Question[] = [
  // Offer & Positioning
  { id: 1, pillar: "offer", text: "I can describe my core offer in one sentence and know exactly who it's for." },
  { id: 2, pillar: "offer", text: "My pricing is anchored to the outcome I deliver, not my hourly rate." },

  // Marketing
  { id: 3, pillar: "marketing", text: "I know exactly where my best clients come from and can repeat the channel on demand." },
  { id: 4, pillar: "marketing", text: "My marketing generates qualified inbound leads, not just attention or engagement." },

  // Sales
  { id: 5, pillar: "sales", text: "I know my close rate, average deal size, and sales cycle by number, not by feel." },
  { id: 6, pillar: "sales", text: "My sales process is documented and repeatable, not just stored in my head." },

  // Onboarding
  { id: 7, pillar: "onboarding", text: "My onboarding process is documented and runs the same way for every client." },
  { id: 8, pillar: "onboarding", text: "New clients hit their first win within the first 30 days, every time." },

  // Delivery
  { id: 9, pillar: "delivery", text: "My delivery quality is consistent every time, not dependent on my energy or attention that week." },
  { id: 10, pillar: "delivery", text: "I could double my client load this quarter without delivery quality dropping." },

  // Customer Success & Retention
  { id: 11, pillar: "retention", text: "I know my churn rate and the specific reasons clients leave or stay." },
  { id: 12, pillar: "retention", text: "Past clients refer new business to me without me having to ask." },

  // Team & Leadership
  { id: 13, pillar: "team", text: "The business doesn't grind to a halt when I'm offline for a day." },
  { id: 14, pillar: "team", text: "Most of my week is spent on growth or high-leverage work, not reactive tasks." },

  // Systems & Automation
  { id: 15, pillar: "systems", text: "Repetitive work in my business is handled by software or automation, not by me or my team." },
  { id: 16, pillar: "systems", text: "When a process breaks, we fix the system, not just the symptom." },

  // Reporting & Analytics
  { id: 17, pillar: "reporting", text: "I can pull up my key business metrics in under 5 minutes without asking anyone." },
  { id: 18, pillar: "reporting", text: "Every major decision I make is backed by data, not gut." },

  // Finance & Admin
  { id: 19, pillar: "finance", text: "I review my P&L and cash position weekly and know my margin by service." },
  { id: 20, pillar: "finance", text: "I know my monthly burn and have cash reserves to cover at least 30 days." },
];

export const LIKERT_OPTIONS = [
  { value: 1, label: "Strongly disagree" },
  { value: 2, label: "Disagree" },
  { value: 3, label: "Neutral" },
  { value: 4, label: "Agree" },
  { value: 5, label: "Strongly agree" },
];
