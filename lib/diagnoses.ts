import type { PillarKey } from "./types";

export const DIAGNOSIS: Record<PillarKey, string> = {
  offer:
    "Your offer is doing more compensating than selling. At your stage, this looks like inconsistent close rates, awkward pricing conversations, and clients who aren't quite sure what they bought. Every other pillar is working harder than it should to make up for a fuzzy front door. Start here: write your offer in one sentence that tells the buyer who it's for and what changes after they buy. Test it on 5 strangers. If they can't repeat it back, the offer isn't tight enough yet.",

  marketing:
    "You're either not generating qualified attention, or you can't repeat what works. At your stage, this looks like inconsistent lead flow, no idea which channel drives revenue, and starting from scratch every month. Most service businesses are too spread out to learn anything. Pick one channel, one offer, run it for 90 days, and measure what comes back. You'll know more in 90 days than the last 3 years gave you.",

  sales:
    "You don't know your numbers, or your process lives in your head. Every deal becomes a one-off. At your stage, revenue feels feast-or-famine, next quarter is a guess, and you couldn't onboard a salesperson if you tried. Track three numbers for 30 days: close rate, average deal size, and cycle time. You can't fix what you can't see.",

  onboarding:
    "New clients are starting in a fog. Kickoff calls feel chaotic, time-to-first-value drags, and clients churn before they ever see the result they paid for. Retention is won or lost in the first 30 days, not at renewal time. Map the exact path from signed contract to first measurable win, and run it the same way every time. A tighter first month does more for retention than any CS playbook.",

  delivery:
    "Delivery depends on you. Quality and timing both vary based on how busy or focused you are that week. At your stage, this caps your growth. You can't take on more clients without quality dropping or deadlines slipping. Document one core deliverable so a competent person could execute it without dropping quality. That becomes the prototype for everything else.",

  retention:
    "Clients aren't sticking, or they aren't sending you more clients. You're chasing new logos to stay flat, renewals are ghosting, and referrals are rare. Retention is the cheapest growth there is. Losing a client costs 5-7x more than keeping one. Call your last five churned clients and ask why they left. The pattern shows up fast and the fix usually costs nothing.",

  team:
    "You're the bottleneck. Every decision routes through you, the team waits on you, and the business has a ceiling shaped like your calendar. At your stage, this is fatal. Service businesses that don't transition from founder-led to founder-managed stall here for years. Document the 5 decisions you make every week. Write the rules so someone else can make them. That's how you start removing yourself.",

  systems:
    "Your team (or you) is doing manually what software should be doing. Repetitive tasks eat the day, work falls through the cracks, and new hires need weeks of tribal knowledge before they're useful. Systems remove the work that doesn't need humans so humans can do the work that does. Audit one full week. Flag every task done more than 3 times. Those are your first candidates.",

  reporting:
    "You're flying blind. Pricing, marketing channel allocation, hiring, retention strategy. All gut calls. At your stage, this is the most expensive pillar to leave broken, because without data, every other pillar becomes a guess. Identify the 5 numbers that tell you whether the business is healthy. Build a dashboard that surfaces them in under 5 minutes. Review it weekly. Most decisions get easier when you can see.",

  finance:
    "The money side of your business is reactive, not strategic. Cash flow surprises hit, margin by service is a mystery, and tax season turns into a 3-week emergency. You can't run a scalable business when finance is a fire drill. Start a 30-minute weekly finance review: cash position, AR aging, and which services actually made money this month. Most service business owners can't tell you their gross margin by service line. You'll be able to in 30 days.",
};

export const ACTION_LINE: Record<PillarKey, string> = {
  offer: "Write the offer in one sentence. Test it on 5 strangers.",
  marketing: "Pick one channel, one offer, run for 90 days.",
  sales: "Track close rate, average deal size, and cycle time for 30 days.",
  onboarding: "Map the path from signed contract to first measurable win.",
  delivery: "Document one core deliverable so anyone could execute it.",
  retention: "Call your last 5 churned clients. Ask why they left.",
  team: "Document 5 weekly decisions. Write rules so someone else can make them.",
  systems: "Audit one week. Flag every task done 3+ times.",
  reporting: "Identify 5 numbers. Build a 5-minute dashboard. Review weekly.",
  finance: "30-minute weekly review: cash, AR aging, margin by service.",
};

export const OVERALL_HERO: Record<
  "pre-foundation" | "stuck" | "scaling" | "scaled",
  { title: string; subtitle: string }
> = {
  "pre-foundation": {
    title: "You're scaling without a foundation.",
    subtitle: "Fix the basics or anything else you build will leak.",
  },
  stuck: {
    title: "You've outgrown what got you here.",
    subtitle: "Fix the bottleneck and growth gets cheap again.",
  },
  scaling: {
    title: "Your foundation works. You're leaving growth on the table.",
    subtitle: "Optimize the weakest pillar for the next 2-3x.",
  },
  scaled: {
    title: "You've built a real business. Now compound it.",
    subtitle: "Lock the sharpest opportunity and the rest follows.",
  },
};
