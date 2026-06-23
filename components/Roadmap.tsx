const roadmapItems = [
  {
    title: "Founder Testing V5",
    status: "In Progress",
    description: "Enhanced founder-level review with deeper readiness scoring and gap analysis.",
  },
  {
    title: "Live Preview",
    status: "In Progress",
    description: "Real-time application preview as the engine builds each component and flow.",
  },
  {
    title: "Mobile Runtime Experience",
    status: "Planned",
    description: "Full mobile runtime preview and responsive build direction for app-ready products.",
  },
  {
    title: "Launch Readiness Reports",
    status: "Planned",
    description: "Detailed, exportable reports covering completeness, quality, and launch blockers.",
  },
  {
    title: "Multi-Project Workspace",
    status: "Planned",
    description: "Manage multiple product builds simultaneously from a unified workspace.",
  },
  {
    title: "App Deployment Pipeline",
    status: "Planned",
    description: "One-click deployment pipeline from build completion to production environment.",
  },
];

const statusStyles: Record<string, string> = {
  "In Progress": "bg-primary/15 text-primary border-primary/20",
  Planned: "bg-white/[0.04] text-muted border-white/[0.08]",
};

export default function Roadmap() {
  return (
    <section id="roadmap" className="relative py-24 lg:py-32">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />

      <div className="section-container">
        <div className="mx-auto max-w-3xl text-center">
          <span className="section-label">Roadmap</span>
          <h2 className="section-title">What we&apos;re building next</h2>
          <p className="section-desc mx-auto">
            AiDevEngine is evolving rapidly. Here&apos;s a look at what&apos;s
            in progress and what&apos;s coming — shaped by early access feedback.
          </p>
        </div>

        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {roadmapItems.map((item) => (
            <div
              key={item.title}
              className="glow-border glass-card flex flex-col p-6 transition-all hover:border-primary/30 hover:shadow-glow-sm"
            >
              <div className="mb-4 flex items-start justify-between gap-3">
                <h3 className="font-semibold text-white">{item.title}</h3>
                <span
                  className={`shrink-0 rounded-full border px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-wider ${statusStyles[item.status]}`}
                >
                  {item.status}
                </span>
              </div>
              <p className="text-sm leading-relaxed text-muted">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
