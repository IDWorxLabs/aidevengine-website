const steps = [
  { label: "Human Idea", description: "Your product vision and requirements" },
  { label: "Central Brain", description: "AI interprets intent and context" },
  { label: "Planning", description: "Structured architecture and build plan" },
  { label: "Execution", description: "Autonomous code generation and integration" },
  { label: "Validation", description: "Quality checks at every layer" },
  { label: "Live Preview", description: "See your product as it's built" },
  { label: "Founder Test", description: "One-button launch readiness review" },
  { label: "Launch Ready", description: "Deployment-ready application" },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="relative py-24 lg:py-32">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />

      <div className="section-container">
        <div className="mx-auto max-w-3xl text-center">
          <span className="section-label">How It Works</span>
          <h2 className="section-title">From idea to launch-ready product</h2>
          <p className="section-desc mx-auto">
            AiDevEngine orchestrates every phase of software development in a
            continuous, intelligent loop — so you move from concept to working
            product without friction.
          </p>
        </div>

        <div className="relative mt-16">
          <div className="absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-gradient-to-b from-primary/40 via-accent/20 to-transparent lg:block" />

          <div className="grid gap-4 lg:gap-6">
            {steps.map((step, index) => (
              <div
                key={step.label}
                className={`flex items-center gap-4 lg:gap-8 ${
                  index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
                }`}
              >
                <div className={`flex-1 ${index % 2 === 0 ? "lg:text-right" : "lg:text-left"}`}>
                  <div
                    className={`glow-border glass-card inline-block p-5 lg:max-w-sm ${
                      index % 2 === 0 ? "lg:ml-auto" : "lg:mr-auto"
                    }`}
                  >
                    <span className="font-mono text-xs text-primary">
                      Step {String(index + 1).padStart(2, "0")}
                    </span>
                    <h3 className="mt-1 text-lg font-semibold text-white">
                      {step.label}
                    </h3>
                    <p className="mt-1 text-sm text-muted">{step.description}</p>
                  </div>
                </div>

                <div className="relative z-10 hidden shrink-0 lg:flex">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full border border-primary/40 bg-surface shadow-glow-sm">
                    <div className="h-3 w-3 rounded-full bg-primary" />
                  </div>
                </div>

                <div className="hidden flex-1 lg:block" />
              </div>
            ))}
          </div>
        </div>

        {/* Mobile horizontal flow */}
        <div className="mt-12 overflow-x-auto lg:hidden">
          <div className="flex min-w-max gap-3 pb-4">
            {steps.map((step, index) => (
              <div key={step.label} className="flex items-center gap-3">
                <div className="glow-border glass-card w-40 shrink-0 p-4">
                  <span className="font-mono text-xs text-primary">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-1 text-sm font-semibold text-white">
                    {step.label}
                  </h3>
                </div>
                {index < steps.length - 1 && (
                  <svg className="h-4 w-4 shrink-0 text-primary/40" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                  </svg>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
