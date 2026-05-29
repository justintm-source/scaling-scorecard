import Link from "next/link";
import Wordmark from "@/components/Wordmark";

export default function LandingPage() {
  return (
    <main className="min-h-screen flex flex-col">
      {/* Top nav */}
      <header className="w-full border-b border-border">
        <div className="max-w-5xl mx-auto px-6 py-5 flex items-center justify-between">
          <Wordmark />
          <Link
            href="/scorecard"
            className="text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            Start →
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section className="flex-1 flex items-center">
        <div className="max-w-3xl mx-auto px-6 py-20 md:py-28">
          <div className="text-xs font-semibold uppercase tracking-widest text-accent mb-6">
            The Bottleneck Scorecard
          </div>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight leading-[1.05]">
            Diagnose the bottleneck holding your service business back.
          </h1>
          <p className="mt-6 text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl">
            20 questions. 5 minutes. See which of 10 areas is blocking your
            growth and what to fix first, based on your revenue stage.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row gap-3">
            <Link
              href="/scorecard"
              className="inline-flex items-center justify-center bg-accent text-accent-foreground px-6 py-3.5 rounded-md font-semibold hover:opacity-90 transition-opacity"
            >
              Start the Scorecard
            </Link>
            <div className="inline-flex items-center px-2 text-sm text-muted-foreground">
              Free. No signup until your results are ready.
            </div>
          </div>

          {/* What you get */}
          <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-px bg-border rounded-lg overflow-hidden">
            {[
              {
                t: "01",
                h: "Your weakest pillar",
                p: "Score 10 operational areas across Get Clients, Keep Clients, and Run the Business.",
              },
              {
                t: "02",
                h: "Stage-weighted diagnosis",
                p: "A broken pillar at $100K looks different than $2M. Results adjust to your revenue stage.",
              },
              {
                t: "03",
                h: "The first move to fix it",
                p: "Top 3 fixes ranked by what actually moves the business next, not generic advice.",
              },
            ].map((card) => (
              <div key={card.t} className="bg-background p-6">
                <div className="font-mono text-xs text-accent mb-3">
                  {card.t}
                </div>
                <h3 className="text-base font-semibold mb-2">{card.h}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {card.p}
                </p>
              </div>
            ))}
          </div>

          {/* The 10 areas */}
          <div className="mt-16">
            <div className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-4">
              The 10 areas you'll score
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div>
                <div className="text-xs uppercase tracking-wider text-accent font-semibold mb-2">
                  Get Clients
                </div>
                <ul className="space-y-1.5 text-sm text-foreground/90">
                  <li>Offer & Positioning</li>
                  <li>Marketing</li>
                  <li>Sales</li>
                </ul>
              </div>
              <div>
                <div className="text-xs uppercase tracking-wider text-accent font-semibold mb-2">
                  Keep Clients
                </div>
                <ul className="space-y-1.5 text-sm text-foreground/90">
                  <li>Onboarding</li>
                  <li>Delivery</li>
                  <li>Customer Success & Retention</li>
                </ul>
              </div>
              <div>
                <div className="text-xs uppercase tracking-wider text-accent font-semibold mb-2">
                  Run the Business
                </div>
                <ul className="space-y-1.5 text-sm text-foreground/90">
                  <li>Team & Leadership</li>
                  <li>Systems & Automation</li>
                  <li>Reporting & Analytics</li>
                  <li>Finance & Admin</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-16">
            <Link
              href="/scorecard"
              className="inline-flex items-center justify-center bg-accent text-accent-foreground px-6 py-3.5 rounded-md font-semibold hover:opacity-90 transition-opacity"
            >
              Start the Scorecard
            </Link>
          </div>
        </div>
      </section>

      <footer className="border-t border-border">
        <div className="max-w-5xl mx-auto px-6 py-6 text-xs text-muted-foreground flex items-center justify-between gap-4 flex-wrap">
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
