"use client";

import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
} from "recharts";
import type { PillarResult } from "@/lib/types";

interface Props {
  pillars: PillarResult[];
}

export default function PillarRadar({ pillars }: Props) {
  // Shorten names for chart labels.
  const labelMap: Record<string, string> = {
    "Offer & Positioning": "Offer",
    Marketing: "Marketing",
    Sales: "Sales",
    Onboarding: "Onboarding",
    Delivery: "Delivery",
    "Customer Success & Retention": "Retention",
    "Team & Leadership": "Team",
    "Systems & Automation": "Systems",
    "Reporting & Analytics": "Reporting",
    "Finance & Admin": "Finance",
  };

  const data = pillars.map((p) => ({
    pillar: labelMap[p.name] ?? p.name,
    score: p.score,
  }));

  return (
    <div className="w-full h-[400px] md:h-[480px]">
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart data={data} outerRadius="75%">
          <PolarGrid stroke="#262626" />
          <PolarAngleAxis
            dataKey="pillar"
            tick={{ fill: "#a3a3a3", fontSize: 12 }}
          />
          <PolarRadiusAxis
            domain={[0, 100]}
            tick={false}
            axisLine={false}
          />
          <Radar
            dataKey="score"
            stroke="#e85d26"
            fill="#e85d26"
            fillOpacity={0.3}
            strokeWidth={2}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}
