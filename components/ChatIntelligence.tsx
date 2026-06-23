const chatFeatures = [
  {
    title: "Asks clarifying questions",
    description:
      "Probes gaps in your requirements before building — so nothing critical gets missed.",
  },
  {
    title: "Understands product intent",
    description:
      "Goes beyond keywords to grasp what you're actually trying to achieve and who it's for.",
  },
  {
    title: "Improves weak requirements",
    description:
      "Strengthens vague or incomplete specs into precise, build-ready definitions.",
  },
  {
    title: "Guides the build",
    description:
      "Stays with you throughout development — answering questions and steering direction.",
  },
];

export default function ChatIntelligence() {
  return (
    <section className="relative py-24 lg:py-32">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />

      <div className="section-container">
        <div className="mx-auto max-w-3xl text-center">
          <span className="section-label">Chat Intelligence</span>
          <h2 className="section-title">An intelligent layer that understands your product</h2>
          <p className="section-desc mx-auto">
            AiDevEngine&apos;s chat intelligence doesn&apos;t just take orders — it
            thinks with you. It asks the right questions, sharpens your vision,
            and keeps the entire build aligned with your product intent.
          </p>
        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-2">
          <div className="glow-border glass-card p-6">
            <div className="space-y-4">
              <div className="flex justify-end">
                <div className="max-w-[80%] rounded-2xl rounded-tr-sm bg-primary/15 px-4 py-3">
                  <p className="text-sm text-white">
                    I want to build a marketplace for freelance designers with
                    portfolios and booking.
                  </p>
                </div>
              </div>
              <div className="flex justify-start">
                <div className="max-w-[80%] rounded-2xl rounded-tl-sm border border-white/[0.06] bg-white/[0.03] px-4 py-3">
                  <p className="text-sm text-muted">
                    Great direction. A few clarifications: Should designers set
                    their own rates, or will you use fixed pricing tiers? Also,
                    do you need payment processing built in at launch, or is
                    that a later phase?
                  </p>
                </div>
              </div>
              <div className="flex justify-end">
                <div className="max-w-[80%] rounded-2xl rounded-tr-sm bg-primary/15 px-4 py-3">
                  <p className="text-sm text-white">
                    Designers set their own rates. Payment processing at launch.
                  </p>
                </div>
              </div>
              <div className="flex justify-start">
                <div className="max-w-[80%] rounded-2xl rounded-tl-sm border border-white/[0.06] bg-white/[0.03] px-4 py-3">
                  <p className="text-sm text-primary">
                    ✓ Requirements strengthened. Build plan updated with
                    payment integration and flexible pricing model.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            {chatFeatures.map((feature) => (
              <div
                key={feature.title}
                className="glow-border glass-card p-5 transition-all hover:border-primary/30"
              >
                <h3 className="font-semibold text-white">{feature.title}</h3>
                <p className="mt-1 text-sm text-muted">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
