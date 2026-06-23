const loopSteps = [
  {
    title: "Plan",
    description: "Architects the full build from your requirements — features, stack, and sequence.",
  },
  {
    title: "Validate",
    description: "Checks plans and outputs against product intent and quality standards.",
  },
  {
    title: "Execute",
    description: "Generates code, integrates components, and assembles the application.",
  },
  {
    title: "Self-Check",
    description: "Runs automated quality checks — functionality, consistency, and completeness.",
  },
  {
    title: "Improve",
    description: "Identifies weaknesses and iterates the build loop until standards are met.",
  },
];

export default function AutonomousDevelopment() {
  return (
    <section className="relative py-24 lg:py-32">
      <div className="section-container">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <span className="section-label">Autonomous Development</span>
            <h2 className="section-title">
              A self-improving build loop that never stops refining
            </h2>
            <p className="section-desc">
              AiDevEngine doesn&apos;t just execute once — it runs a continuous
              autonomous loop of planning, validation, execution, self-checking,
              and improvement until your product meets launch standards.
            </p>
          </div>

          <div className="relative">
            <div className="glow-border glass-card p-8">
              <div className="relative mx-auto h-64 w-64">
                {/* Circular loop visualization */}
                <svg
                  viewBox="0 0 200 200"
                  className="h-full w-full animate-[spin_30s_linear_infinite]"
                  aria-hidden
                >
                  <circle
                    cx="100"
                    cy="100"
                    r="80"
                    fill="none"
                    stroke="rgba(0, 240, 209, 0.15)"
                    strokeWidth="1"
                    strokeDasharray="8 4"
                  />
                </svg>

                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="mx-auto mb-2 h-12 w-12 rounded-full bg-primary/20 shadow-glow-sm">
                      <div className="flex h-full items-center justify-center">
                        <div className="h-4 w-4 rounded-full bg-primary" />
                      </div>
                    </div>
                    <p className="font-mono text-xs text-primary">ENGINE CORE</p>
                  </div>
                </div>

                {loopSteps.map((step, index) => {
                  const angle = (index * 72 - 90) * (Math.PI / 180);
                  const x = 50 + 42 * Math.cos(angle);
                  const y = 50 + 42 * Math.sin(angle);
                  return (
                    <div
                      key={step.title}
                      className="absolute"
                      style={{
                        left: `${x}%`,
                        top: `${y}%`,
                        transform: "translate(-50%, -50%)",
                      }}
                    >
                      <div className="rounded-lg border border-primary/20 bg-panel px-2 py-1 text-center">
                        <p className="text-[10px] font-semibold text-primary">
                          {step.title}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {loopSteps.map((step) => (
                  <div key={step.title} className="rounded-lg bg-white/[0.02] p-3">
                    <p className="text-xs font-semibold text-white">{step.title}</p>
                    <p className="mt-0.5 text-[11px] text-muted">{step.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
