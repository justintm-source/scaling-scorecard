---
pillar: reporting
title: The Reporting & Analytics Playbook
subtitle: You can't fix what you can't see. Build the dashboard.
length: ~6 pages, 15-min read
---

# The Reporting & Analytics Playbook

> You can't fix what you can't see. Build the dashboard.

---

## The problem

Most service business owners make every major decision on gut.

Pricing? Gut. Marketing channel allocation? Gut. Hiring decisions? Gut. Whether a client is healthy? Gut. Whether the business is healthy? "It feels okay."

Sometimes gut is right. Often it's the founder's last quarter projected onto next quarter, plus optimism bias.

The reporting pillar is broken when one or more of these is true:

1. You can't pull your key business metrics in under 5 minutes
2. You don't know your gross margin by service line
3. You can't tell which marketing channel actually drives revenue
4. You don't know your client retention rate as a number
5. Major decisions get made based on feelings, not data

If you scored low on Reporting, every other pillar in this scorecard becomes a guess. This is the most leverage-rich pillar for almost every service business under $3M.

This playbook is the fix.

---

## How it shows up at each stage

**Stage 1 ($0-100K).** You don't track anything. Revenue is whatever Stripe says. Costs are whatever the credit card statement says. Margins are a hope.

**Stage 2 ($100K-500K).** You have a bookkeeper or Quickbooks running. P&L exists but nobody reads it. Pipeline lives in a CRM you check occasionally. Decisions are still mostly intuitive.

**Stage 3 ($500K-1M).** You realize you need to know more. You start tracking some things. The numbers don't agree across tools. You're not sure which version to trust.

**Stage 4 ($1M-3M).** You have multiple dashboards. None of them tell a coherent story. The numbers don't match between tools. You spend hours each week reconciling instead of deciding.

**Stage 5 ($3M+).** Data is now strategic. The companies that scale past $5M run on real data. The ones that don't, miss the early warning signs of problems that compound.

---

## The diagnostic

Answer these in writing.

1. **What are your 5 most important business metrics**, and can you look them up in under 5 minutes right now?
2. **What's your gross margin** by service line for the last 90 days?
3. **What's your cost per acquired customer** by marketing channel?
4. **What's your average client lifetime value** by source or service type?
5. **What was the last business decision you made** that was backed by data, not gut?

If you can't answer 3 of those 5, you're not running a business. You're driving with no dashboard.

---

## The fix

Foundation first, then stage moves.

### Foundation (everyone does these — week 1)

**1. Pick the 5 numbers.**

Not the 50 numbers. Five.

The five numbers should tell you whether the business is healthy in one glance.

A good Stage 2-3 service business dashboard:
1. Monthly recurring revenue (or revenue trailing 30 days)
2. Pipeline value (open deals × win probability)
3. Client count and churn rate
4. Cash on hand and burn rate
5. Gross margin

Different businesses have different right answers. The discipline is to pick five and commit. Not ten. Not twenty. Five.

**2. Build a 5-minute dashboard.**

Wherever those numbers live, build a single view that surfaces them in 5 minutes or less.

Options:
- A spreadsheet you update Friday afternoon (totally fine at Stage 1-2)
- A Notion page with embedded views from your CRM and accounting tool
- A BI tool (Sigma, Mode, Hex, Metabase) for Stage 3+
- A custom dashboard built in Retool or similar for Stage 4+

The "5 minute" part matters. If looking at the dashboard requires logging into 4 tools and reconciling differences, you won't do it. Weekly. Every Friday. Same time. Same view.

**3. Review weekly.**

The dashboard exists to drive decisions. The decision happens at a weekly review.

30-45 minutes. Same time every week. Solo at Stage 1-2, with your leadership team at Stage 3+.

Look at the numbers. Ask three questions:
- Which number is trending in the wrong direction?
- What's the most likely cause?
- What's the one action this week to address it?

That's it. Don't try to fix five things. Pick one.

---

### Stage 1 ($0-100K): Track the basics

You don't need a dashboard. You need a habit.

**The move:** Track 5 numbers in a spreadsheet, updated weekly.

- Revenue (this week)
- Costs (this week)
- Cash position (right now)
- Pipeline (open deals and dollar value)
- New leads (this week)

Friday afternoon, 15 minutes. Update the sheet. Look at the trend.

That's the entire reporting function for Stage 1. Don't buy a dashboard tool. Don't hire a bookkeeper yet (Quickbooks Self-Employed is fine). Just the habit.

The discipline of looking at the numbers weekly is the foundation everything else builds on. If you can't do it for 13 weeks straight, no tool will save you later.

---

### Stage 2 ($100K-500K): Real bookkeeping + sales pipeline

The business is real. The financials need to be real too.

**The move:** Hire a bookkeeper (or use a service like Bench, Pilot, or Bookkeeper360). Get the CRM running.

- Move from Quickbooks Self-Employed to Quickbooks Online (or Xero)
- Hire a fractional bookkeeper (~$300-800/month)
- They produce a monthly P&L, balance sheet, and cash flow
- You review it within 7 days of month-end
- Get the CRM clean: every open deal has a stage, dollar value, expected close date
- Build a basic dashboard (still a spreadsheet is fine) showing the 5 numbers plus monthly P&L summary

Expand the metrics:
- Gross margin (revenue minus direct costs of delivery)
- Customer acquisition cost (marketing spend / new clients)
- Average deal size
- Sales cycle time
- Client count and churn

The weekly review evolves into a monthly business review with the bookkeeper or accountant present.

---

### Stage 3 ($500K-1M): Unify the data

Multiple tools. Multiple views. Numbers don't agree. Time to unify.

**The move:** Build a single source of truth for operational metrics.

Options:
- Pull data from your tools into a Google Sheet (manual, but workable)
- Use a no-code tool like Coupler.io, Whalesync, or Census to pipe data into a central place
- Stand up a lightweight data warehouse + BI tool (Hex, Metabase, or Sigma + a small Postgres or Snowflake)

You don't need a data engineer at this stage. You need someone (probably your ops lead or a contractor) who can wire up the pipes and own the dashboards.

Metrics to track at this stage:
- All Stage 2 metrics, plus:
- NPS / CSAT by client cohort
- Pipeline conversion rate by stage
- Delivery margin by service line
- Time-to-first-value by client cohort
- Employee utilization

Run a real weekly business review with your leadership team. 60 minutes. Each function head presents their metrics. Decisions get made on data.

---

### Stage 4 ($1M-3M): Real BI + cohort analysis

You're large enough that data drives decisions, not anecdotes.

**The move:** Build a real BI function. Cohort analysis becomes table stakes.

- Hire (or contract) a data analyst or BI lead
- Pick a real BI tool (Hex, Sigma, Mode, or Looker)
- Build cohort dashboards: clients by start month, retention by source, LTV by segment, etc.
- Build forecasting models (revenue, hiring, cash) that update with real data, not gut
- Tie metrics to compensation where appropriate (sales reps to pipeline + close rate, CS to retention, delivery to NPS + margin)

Quarterly business reviews now happen with real cohort data. You stop debating opinions and start debating analyses.

Common Stage 4 metrics:
- LTV / CAC by segment
- Net revenue retention
- Cohort retention curves (month 1 retention vs. month 12)
- Delivery cost per engagement type
- Pipeline by source, stage, segment
- Employee productivity by team

The decisions get sharper. The strategy gets clearer. The business gets predictable.

---

### Stage 5 ($3M+): Data as competitive advantage

At this scale, data is no longer reporting. It's strategy.

**The move:** Build a data function. Predictive models. Real-time decisions.

- VP of Data or Head of Analytics
- Data engineers + analysts
- Modern data stack: warehouse (Snowflake, BigQuery), transformation (dbt), BI (Looker, Hex), pipeline (Fivetran, custom)
- Predictive models for churn, expansion, hiring needs, capacity planning
- Real-time dashboards for execs and function heads
- Data-driven product or service decisions (which services to expand, which to sunset, which to reposition)

At this scale, the gap between data-rich businesses and data-poor businesses widens fast. The ones that have predictive models for retention catch churn 90 days earlier. The ones that don't see it after it's already happened.

Data also becomes a competitive moat: you know your unit economics, your CAC, your LTV by segment, and you can place bigger and smarter bets than competitors who don't.

---

## What good looks like

**Stage 1:** 5 numbers in a sheet. Weekly review habit. 13 weeks of consistent data.

**Stage 2:** Real bookkeeping. Monthly P&L reviewed within 7 days. Dashboard with 8-10 metrics.

**Stage 3:** Unified data layer. Weekly leadership business review on real data. NPS and unit economics tracked.

**Stage 4:** Real BI function. Cohort analysis. Forecasting models. Compensation tied to metrics where appropriate.

**Stage 5:** Modern data stack. Predictive models. Data as a board-level discipline.

---

## Common mistakes

1. **Tracking 30 metrics.** You'll look at none of them. Pick 5.
2. **Buying BI tools before having a measurement habit.** The habit is the foundation. The tool is the lever.
3. **Letting numbers disagree between tools.** Force reconciliation. Don't trust averages of averages.
4. **Not reviewing weekly.** A dashboard you don't look at is a powerpoint. Make the review a non-negotiable.
5. **Confusing vanity metrics with business metrics.** Followers, page views, and likes don't pay invoices. Track the ones that do.

---

## The next move

This week: pick your 5 numbers. Write them on a sheet. Look at them Friday.

If you're Stage 1-2: do that for 13 weeks. No tool upgrade until you've done the habit.

If you're Stage 3: unify the data layer. Hire or contract the person who can do it.

If you're Stage 4-5: audit your dashboards. Are they driving decisions or producing reports nobody reads? Cut the noise.

Reporting is the substrate underneath every other pillar. Without it, you're guessing. With it, every other fix in this scorecard gets sharper.

---

*Want the playbook for your second-biggest opportunity score? Reply to the email this came in with the word "next" and I'll send it.*

*— Justin*
