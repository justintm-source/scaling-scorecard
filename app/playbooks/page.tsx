import Link from "next/link";
import { PILLARS } from "@/lib/questions";
import Wordmark from "@/components/Wordmark";

export const metadata = {
  title: "The Bottleneck Playbooks | ABO",
  description:
    "Ten playbooks for the ten pillars every service business runs on. Each one is the operator's guide to fixing a specific bottleneck at your stage.",
};

const categoryNames = {
  get: "Get Clients",
  keep: "Keep Clients",
  run: "Run the Business",
};

export default function PlaybooksIndex() {
  return (
    <main className="min-h-screen flex flex-col">
      <header className="w-full border-b border-border">
        <div className="max-w-4xl mx-auto px-6 py-5 flex items-center justify-between">
          <Link href="/" aria-label="ABO home">
            <Wordmark />
          </Link>
          <Link
            href="/scorecard"
            className="text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            Take the Scorecard →
          </Link>
        </div>
      </header>

      <section className="flex-1 max-w-4xl mx-auto w-full px-6 py-16">
        <div className="text-xs font-semibold uppercase tracking-widest text-accent mb-4">
          The Bottleneck Playbooks
        </div>
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight leading-[1.1]">
          Ten playbooks. Ten pillars. The operator's guide.
        </h1>
        <p className="mt-6 text-lg text-muted-foreground max-w-2xl">
          Every service business runs on the same ten areas. Each playbook is a
          stage-aware guide to fixing one of them. Don't know where to start?
          Take the scorecard first.
        </p>

        <div className="mt-12 space-y-12">
          {(["get", "keep", "run"] as const).map((category) => {
            const pillars = PILLARS.filter((p) => p.category === category);
            return (
              <div key={category}>
                <div className="text-xs font-semibold uppercase tracking-widest text-accent mb-4">
                  {categoryNames[category]}
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {pillars.map((p) => (
                    <Link
                      key={p.key}
                      href={`/playbooks/${p.key}`}
                      className="bg-muted border border-border rounded-lg p-5 hover:border-accent transition-colors group"
                    >
                      <div className="text-base font-semibold mb-1 group-hover:text-accent transition-colors">
                        {p.name}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        Open playbook →
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-20 pt-8 border-t border-border text-center">
          <p className="text-muted-foreground mb-4">
            Not sure which playbook applies to you?
          </p>
          <Link
            href="/scorecard"
            className="inline-flex items-center justify-center bg-accent text-accent-foreground px-6 py-3 rounded-md font-semibold hover:opacity-90 transition-opacity"
          >
            Take the 5-Minute Scorecard
          </Link>
        </div>
      </section>

      <footer className="border-t border-border">
        <div className="max-w-4xl mx-auto px-6 py-6 text-xs text-muted-foreground flex items-center justify-between gap-4 flex-wrap">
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
