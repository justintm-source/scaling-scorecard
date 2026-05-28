# The Bottleneck Scorecard

A 20-question diagnostic for service businesses. Identifies which of 10 operational pillars is the biggest bottleneck at the user's revenue stage, and prescribes a top-3 fix list. Email gate captures qualified leads.

## Stack

- Next.js 16 (App Router) + TypeScript + Tailwind 4
- Recharts (radar chart)
- Supabase (email capture)
- Vercel (hosting)

## Local setup

```bash
npm install
cp .env.example .env.local
# fill in NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY (optional for local)
npm run dev
```

The app works without Supabase configured. Submissions are logged to the server console instead of persisted.

## Supabase setup

1. Create a new Supabase project at https://supabase.com
2. In the SQL editor, paste and run `supabase/schema.sql`
3. Copy the project URL and `anon` public key into `.env.local`

## Deploy to Vercel

```bash
# from project root
vercel
# follow prompts; set the two NEXT_PUBLIC_SUPABASE_* env vars in the Vercel dashboard
```

## Project structure

```
app/
  page.tsx              landing page
  scorecard/page.tsx    20-question form + results (client component)
  api/submit/route.ts   email capture endpoint
components/
  RadarChart.tsx        pillar score radar
lib/
  questions.ts          20 questions + 10 pillars + 5 stages
  weights.ts            stage weighting matrix
  diagnoses.ts          10 diagnosis paragraphs + action lines + hero copy
  scoring.ts            scoring engine
  supabase.ts           Supabase client
  types.ts              shared types
supabase/
  schema.sql            run once in Supabase SQL editor
```

## The scoring model

- 20 questions, 2 per pillar, 1-5 Likert scale
- Per-pillar score = `((sum - 2) / 8) * 100` → 0-100
- Stage weighting: each pillar gets a weight (1, 2, or 3) based on revenue stage
- Top bottleneck = pillar with the highest `weight × (100 - score)`
- Overall = stage-weighted average across all 10 pillars

See `lib/weights.ts` for the full stage-to-pillar weighting matrix.
