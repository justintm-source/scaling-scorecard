import { NextRequest } from "next/server";
import { supabase, isSupabaseConfigured } from "@/lib/supabase";

interface SubmitBody {
  email: string;
  stage: string;
  overall: number;
  topBottleneck: string;
  pillarScores: { pillar: string; score: number }[];
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as Partial<SubmitBody>;

    if (!body.email || !body.stage) {
      return Response.json(
        { error: "Missing email or stage." },
        { status: 400 }
      );
    }

    if (!/^\S+@\S+\.\S+$/.test(body.email)) {
      return Response.json({ error: "Invalid email." }, { status: 400 });
    }

    // If Supabase isn't configured yet, just log and succeed so the user
    // doesn't hit a broken experience during early testing.
    if (!isSupabaseConfigured || !supabase) {
      console.warn(
        "[scorecard/submit] Supabase not configured. Logging only:",
        body
      );
      return Response.json({ ok: true, persisted: false });
    }

    const { error } = await supabase.from("scorecard_submissions").insert({
      email: body.email,
      stage: body.stage,
      overall_score: body.overall,
      top_bottleneck: body.topBottleneck,
      pillar_scores: body.pillarScores,
    });

    if (error) {
      console.error("[scorecard/submit] Supabase error:", error);
      return Response.json(
        { error: "Could not save your submission." },
        { status: 500 }
      );
    }

    return Response.json({ ok: true, persisted: true });
  } catch (err) {
    console.error("[scorecard/submit] Unexpected error:", err);
    return Response.json({ error: "Unexpected error." }, { status: 500 });
  }
}
