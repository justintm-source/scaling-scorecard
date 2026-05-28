-- Schema for scorecard email capture.
-- Run this in the Supabase SQL editor once.

create table if not exists scorecard_submissions (
  id uuid primary key default gen_random_uuid(),
  email text not null,
  stage text not null,
  overall_score int,
  top_bottleneck text,
  pillar_scores jsonb,
  created_at timestamptz not null default now()
);

create index if not exists scorecard_submissions_email_idx
  on scorecard_submissions (email);

create index if not exists scorecard_submissions_created_at_idx
  on scorecard_submissions (created_at desc);

-- Allow anonymous inserts from the web app, but no reads/updates/deletes.
alter table scorecard_submissions enable row level security;

create policy "anon can insert submissions"
  on scorecard_submissions
  for insert
  to anon
  with check (true);
