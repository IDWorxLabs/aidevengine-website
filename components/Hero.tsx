import Logo from "./Logo";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center pt-20"
    >
      <div className="section-container py-20 lg:py-32">
        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-8 flex justify-center">
            <div className="relative">
              <div className="absolute inset-0 animate-pulse-glow rounded-full bg-primary/20 blur-3xl" />
              <Logo variant="hero" size={280} />
            </div>
          </div>

          <p className="section-label">Artificial Intelligence Developer Engine</p>

          <h1 className="text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
            AiDev<span className="text-primary">Engine</span>
          </h1>

          <p className="mt-6 text-xl font-medium text-white/90 sm:text-2xl">
            Idea to Launch. Engineered.
          </p>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            Transform detailed product ideas into working applications through
            AI-driven planning, validation, execution, and launch readiness —
            all from a single intelligent engine.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a href="#early-access" className="btn-primary min-w-[200px]">
              Join Early Access
            </a>
            <a href="#how-it-works" className="btn-secondary min-w-[200px]">
              See How It Works
            </a>
          </div>

          <div className="mt-16 grid grid-cols-3 gap-6 border-t border-white/[0.06] pt-10 sm:gap-12">
            {[
              { value: "Plan", label: "Structured AI planning" },
              { value: "Build", label: "Autonomous execution" },
              { value: "Launch", label: "Readiness validated" },
            ].map((stat) => (
              <div key={stat.value}>
                <p className="font-mono text-lg font-semibold text-primary sm:text-xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-xs text-muted sm:text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
