import Logo from "./Logo";

const footerLinks = [
  { label: "Home", href: "#hero" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Roadmap", href: "#roadmap" },
  { label: "Early Access", href: "#early-access" },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.06] bg-slate/30">
      <div className="section-container py-12 lg:py-16">
        <div className="flex flex-col items-center justify-between gap-8 md:flex-row">
          <div className="text-center md:text-left">
            <Logo size={32} showWordmark />
            <p className="mt-3 text-sm text-muted">
              Product of{" "}
              <span className="text-white/80">Asgard Dynamics</span>
            </p>
          </div>

          <nav>
            <ul className="flex flex-wrap items-center justify-center gap-6">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-muted transition-colors hover:text-primary"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-10 border-t border-white/[0.04] pt-8 text-center">
          <p className="text-xs text-muted/60">
            © {new Date().getFullYear()} Asgard Dynamics. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
