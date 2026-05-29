import { readFile } from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";
import { PILLARS } from "./questions";
import type { PillarKey } from "./types";

export interface PlaybookMeta {
  pillar: PillarKey;
  title: string;
  subtitle: string;
  length: string;
}

export interface Playbook extends PlaybookMeta {
  content: string;
}

const FILE_MAP: Record<PillarKey, string> = {
  offer: "offer.md",
  marketing: "marketing.md",
  sales: "sales.md",
  onboarding: "onboarding.md",
  delivery: "delivery.md",
  retention: "retention.md",
  team: "team.md",
  systems: "systems.md",
  reporting: "reporting.md",
  finance: "finance.md",
};

export async function getPlaybook(
  pillar: PillarKey
): Promise<Playbook | null> {
  const filename = FILE_MAP[pillar];
  if (!filename) return null;

  const filePath = path.join(
    process.cwd(),
    "content",
    "playbooks",
    filename
  );

  try {
    const raw = await readFile(filePath, "utf-8");
    const { data, content } = matter(raw);
    return {
      pillar,
      title: data.title ?? PILLARS.find((p) => p.key === pillar)?.name ?? "",
      subtitle: data.subtitle ?? "",
      length: data.length ?? "",
      content,
    };
  } catch (err) {
    console.error(`[playbooks] could not load ${pillar}:`, err);
    return null;
  }
}

export function listPlaybooks(): PillarKey[] {
  return PILLARS.map((p) => p.key);
}

export function isValidPillar(value: string): value is PillarKey {
  return PILLARS.some((p) => p.key === value);
}
