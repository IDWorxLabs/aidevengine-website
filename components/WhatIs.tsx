export default function WhatIs() {
  const capabilities = [
    {
      title: "AI-Driven Planning",
      description:
        "Translates your product vision into structured architecture, features, and build phases.",
      icon: (
        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      ),
    },
    {
      title: "Continuous Validation",
      description:
        "Validates requirements, architecture, and output quality at every stage of the build.",
      icon: (
        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      ),
    },
    {
      title: "Autonomous Execution",
      description:
        "Executes the build plan end-to-end — code generation, integration, and refinement.",
      icon: (
        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
    },
    {
      title: "Launch Readiness",
      description:
        "Prepares your product for real-world deployment with founder-level quality checks.",
      icon: (
        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
        </svg>
      ),
    },
  ];

  return (
    <section id="what-is" className="relative py-24 lg:py-32">
      <div className="section-container">
        <div className="mx-auto max-w-3xl text-center">
          <span className="section-label">What AiDevEngine Is</span>
          <h2 className="section-title">
            An autonomous engine that builds software from idea to launch
          </h2>
          <p className="section-desc mx-auto">
            AiDevEngine is an autonomous software development engine that turns
            detailed product ideas into working applications through AI-driven
            planning, validation, execution, and launch readiness. Describe what
            you want to build — the engine handles the rest.
          </p>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2">
          {capabilities.map((item) => (
            <div key={item.title} className="glow-border glass-card p-6 transition-all hover:border-primary/30 hover:shadow-glow-sm">
              <div className="mb-4 inline-flex rounded-xl bg-primary/10 p-3 text-primary">
                {item.icon}
              </div>
              <h3 className="text-lg font-semibold text-white">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
