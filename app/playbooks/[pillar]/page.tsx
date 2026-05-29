import { notFound } from "next/navigation";
import Link from "next/link";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { getPlaybook, isValidPillar, listPlaybooks } from "@/lib/playbooks";
import { PILLARS } from "@/lib/questions";
import Wordmark from "@/components/Wordmark";

interface PageProps {
  params: Promise<{ pillar: string }>;
}

export async function generateStaticParams() {
  return listPlaybooks().map((pillar) => ({ pillar }));
}

export async function generateMetadata({ params }: PageProps) {
  const { pillar } = await params;
  if (!isValidPillar(pillar)) return {};
  const playbook = await getPlaybook(pillar);
  if (!playbook) return {};
  return {
    title: `${playbook.title} | ABO`,
    description: playbook.subtitle,
  };
}

export default async function PlaybookPage({ params }: PageProps) {
  const { pillar } = await params;
  if (!isValidPillar(pillar)) {
    notFound();
  }

  const playbook = await getPlaybook(pillar);
  if (!playbook) {
    notFound();
  }

  return (
    <main className="min-h-screen flex flex-col">
      <header className="w-full border-b border-border">
        <div className="max-w-3xl mx-auto px-6 py-5 flex items-center justify-between">
          <Link href="/" aria-label="ABO home">
            <Wordmark />
          </Link>
          <Link
            href="/playbooks"
            className="text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            All playbooks →
          </Link>
        </div>
      </header>

      <article className="flex-1 max-w-3xl mx-auto w-full px-6 py-16">
        <div className="text-xs font-semibold uppercase tracking-widest text-accent mb-4">
          Playbook · {playbook.length}
        </div>
        <div className="prose-custom">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>
            {playbook.content}
          </ReactMarkdown>
        </div>

        <div className="mt-20 pt-8 border-t border-border">
          <div className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-4">
            Other playbooks
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {PILLARS.filter((p) => p.key !== pillar).map((p) => (
              <Link
                key={p.key}
                href={`/playbooks/${p.key}`}
                className="bg-muted border border-border rounded-lg p-4 hover:border-accent transition-colors group"
              >
                <div className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-1">
                  {p.category === "get"
                    ? "Get Clients"
                    : p.category === "keep"
                    ? "Keep Clients"
                    : "Run the Business"}
                </div>
                <div className="text-sm font-medium group-hover:text-accent transition-colors">
                  {p.name}
                </div>
              </Link>
            ))}
          </div>
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/scorecard"
            className="inline-flex items-center justify-center bg-accent text-accent-foreground px-6 py-3 rounded-md font-semibold hover:opacity-90 transition-opacity"
          >
            Take the Scorecard
          </Link>
        </div>
      </article>

      <footer className="border-t border-border">
        <div className="max-w-3xl mx-auto px-6 py-6 text-xs text-muted-foreground flex items-center justify-between gap-4 flex-wrap">
          <div>
            © {new Date().getFullYear()} Apex Business Operations. Diagnose
            bottlenecks. Build systems that scale.
          </div>
          <div className="font-mono uppercase tracking-widest">
            scalewithapex.io
          </div>
        </div>
      </footer>
    </main>
  );
}
