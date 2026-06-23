const features = [
  {
    title: "Simulates founder review",
    description:
      "Runs your product through a rigorous founder-level review process — catching issues a real stakeholder would flag before launch.",
  },
  {
    title: "Checks product readiness",
    description:
      "Evaluates completeness, UX coherence, and functional coverage against your original product intent.",
  },
  {
    title: "Tests gaps before launch",
    description:
      "Identifies missing flows, edge cases, and weak points so you ship with confidence, not surprises.",
  },
  {
    title: "Launch-readiness report",
    description:
      "Delivers a clear, actionable report outlining what's ready, what needs attention, and recommended next steps.",
  },
];

export default function FounderTesting() {
  return (
    <section className="relative py-24 lg:py-32">
      <div className="section-container">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <span className="section-label">Founder Testing</span>
            <h2 className="section-title">One-button founder review</h2>
            <p className="section-desc">
              Before you launch, AiDevEngine puts your product through Founder
              Testing — a one-button review that simulates how a founder would
              evaluate readiness, quality, and completeness.
            </p>

            <ul className="mt-8 space-y-4">
              {features.map((feature) => (
                <li key={feature.title} className="flex gap-3">
                  <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary">
                    <svg className="h-3 w-3" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </span>
                  <div>
                    <p className="font-medium text-white">{feature.title}</p>
                    <p className="mt-0.5 text-sm text-muted">{feature.description}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="glow-border glass-card p-8">
            <div className="mb-6 flex items-center justify-between">
              <span className="font-mono text-xs text-muted">FOUNDER TEST v5</span>
              <span className="rounded-full bg-primary/15 px-3 py-1 text-xs font-medium text-primary">
                Ready to run
              </span>
            </div>

            <button
              type="button"
              className="w-full rounded-xl bg-gradient-to-r from-primary to-accent py-4 text-sm font-bold text-surface shadow-glow transition-all hover:shadow-glow-lg"
              tabIndex={-1}
            >
              Run Founder Test
            </button>

            <div className="mt-6 space-y-3">
              {[
                { label: "Product completeness", score: 94 },
                { label: "UX coherence", score: 91 },
                { label: "Launch readiness", score: 88 },
              ].map((metric) => (
                <div key={metric.label}>
                  <div className="mb-1 flex justify-between text-xs">
                    <span className="text-muted">{metric.label}</span>
                    <span className="font-mono text-primary">{metric.score}%</span>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-white/[0.06]">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-accent to-primary"
                      style={{ width: `${metric.score}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
