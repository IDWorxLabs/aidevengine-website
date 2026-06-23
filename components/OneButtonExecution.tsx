const phases = [
  {
    step: "01",
    title: "Capture your idea",
    description: "Describe your product vision in natural language — features, users, and goals.",
  },
  {
    step: "02",
    title: "Engine structures the plan",
    description: "AiDevEngine breaks your idea into architecture, tasks, dependencies, and milestones.",
  },
  {
    step: "03",
    title: "One button to execute",
    description: "Approve the plan and launch execution. The engine builds autonomously from there.",
  },
  {
    step: "04",
    title: "Continuous refinement",
    description: "The engine self-checks, iterates, and improves output until the build meets spec.",
  },
];

export default function OneButtonExecution() {
  return (
    <section className="relative py-24 lg:py-32">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />

      <div className="section-container">
        <div className="mx-auto max-w-3xl text-center">
          <span className="section-label">One-Button Execution</span>
          <h2 className="section-title">From idea to structured build plan — instantly</h2>
          <p className="section-desc mx-auto">
            AiDevEngine transforms your product idea into a fully structured build
            plan, then executes it with a single action. No fragmented tooling, no
            manual orchestration — just intelligent, end-to-end development.
          </p>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {phases.map((phase) => (
            <div
              key={phase.step}
              className="glow-border glass-card group p-6 transition-all hover:border-primary/30 hover:shadow-glow-sm"
            >
              <span className="font-mono text-2xl font-bold text-primary/30 transition-colors group-hover:text-primary/60">
                {phase.step}
              </span>
              <h3 className="mt-4 text-base font-semibold text-white">
                {phase.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {phase.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
