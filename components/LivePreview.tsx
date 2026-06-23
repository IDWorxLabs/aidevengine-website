export default function LivePreview() {
  return (
    <section className="relative py-24 lg:py-32">
      <div className="section-container">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="order-2 lg:order-1">
            <div className="glow-border glass-card overflow-hidden">
              {/* Browser chrome */}
              <div className="flex items-center gap-2 border-b border-white/[0.06] bg-slate/50 px-4 py-3">
                <div className="flex gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-red-500/60" />
                  <span className="h-2.5 w-2.5 rounded-full bg-yellow-500/60" />
                  <span className="h-2.5 w-2.5 rounded-full bg-green-500/60" />
                </div>
                <div className="ml-3 flex-1 rounded-md bg-white/[0.04] px-3 py-1">
                  <span className="font-mono text-xs text-muted">
                    preview.aidevengine.io
                  </span>
                </div>
                <span className="rounded-full bg-primary/15 px-2 py-0.5 text-[10px] font-medium text-primary">
                  LIVE
                </span>
              </div>

              {/* Preview content mockup */}
              <div className="p-6">
                <div className="mb-4 h-3 w-1/3 rounded bg-white/[0.08]" />
                <div className="mb-2 h-2 w-2/3 rounded bg-white/[0.05]" />
                <div className="mb-6 h-2 w-1/2 rounded bg-white/[0.05]" />
                <div className="grid grid-cols-3 gap-3">
                  {[1, 2, 3].map((i) => (
                    <div
                      key={i}
                      className="aspect-square rounded-lg border border-primary/10 bg-gradient-to-br from-primary/5 to-transparent"
                    />
                  ))}
                </div>
                <div className="mt-4 flex gap-2">
                  <div className="h-8 w-24 rounded-lg bg-primary/20" />
                  <div className="h-8 w-24 rounded-lg bg-white/[0.04]" />
                </div>
              </div>

              {/* Mobile preview strip */}
              <div className="border-t border-white/[0.06] bg-slate/30 px-6 py-4">
                <div className="flex items-center gap-4">
                  <div className="mx-auto h-24 w-14 rounded-xl border-2 border-primary/20 bg-panel">
                    <div className="mx-auto mt-2 h-1 w-6 rounded-full bg-white/10" />
                    <div className="mt-2 space-y-1.5 px-2">
                      <div className="h-1.5 rounded bg-primary/20" />
                      <div className="h-1.5 rounded bg-white/[0.06]" />
                      <div className="h-1.5 w-2/3 rounded bg-white/[0.06]" />
                    </div>
                  </div>
                  <p className="text-xs text-muted">
                    Mobile-ready preview direction included
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <span className="section-label">Live Preview</span>
            <h2 className="section-title">Watch your product take shape in real time</h2>
            <p className="section-desc">
              Preview your application while AiDevEngine builds it. See pages,
              flows, and interactions come together live — with web and
              mobile-ready direction so you always know exactly what you&apos;re
              getting before launch.
            </p>

            <div className="mt-8 space-y-4">
              {[
                "Real-time preview as the engine executes each build phase",
                "Web application preview with interactive UI components",
                "Mobile runtime direction for responsive, app-ready experiences",
                "Instant feedback loop — see changes as requirements evolve",
              ].map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <span className="mt-0.5 text-primary">→</span>
                  <p className="text-sm text-muted">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
