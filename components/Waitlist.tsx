"use client";

import { FormEvent, useState } from "react";

type FormState = "idle" | "loading" | "success" | "error";

export default function Waitlist() {
  const [formState, setFormState] = useState<FormState>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setFormState("loading");
    setErrorMessage("");

    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.get("name"),
          email: formData.get("email"),
          projectIdea: formData.get("projectIdea"),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setErrorMessage(data.error || "Something went wrong.");
        setFormState("error");
        return;
      }

      setFormState("success");
      form.reset();
    } catch {
      setErrorMessage("Network error. Please try again.");
      setFormState("error");
    }
  }

  return (
    <section id="early-access" className="relative py-24 lg:py-32">
      <div className="section-container">
        <div className="glow-border mx-auto max-w-2xl overflow-hidden">
          <div className="glass-card p-8 sm:p-12">
            <div className="text-center">
              <span className="section-label">Early Access</span>
              <h2 className="section-title">Join the waitlist</h2>
              <p className="section-desc mx-auto">
                Be among the first to experience AiDevEngine. Tell us about
                yourself and what you want to build — we&apos;ll reach out when
                early access opens.
              </p>
            </div>

            {formState === "success" ? (
              <div className="mt-10 rounded-xl border border-primary/20 bg-primary/5 p-6 text-center">
                <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-primary/15">
                  <svg className="h-6 w-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <p className="font-semibold text-white">You&apos;re on the list!</p>
                <p className="mt-1 text-sm text-muted">
                  We&apos;ll be in touch when early access opens.
                </p>
                <button
                  type="button"
                  onClick={() => setFormState("idle")}
                  className="mt-4 text-sm text-primary hover:underline"
                >
                  Submit another response
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-10 space-y-5">
                <div>
                  <label htmlFor="name" className="mb-2 block text-sm font-medium text-white">
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    placeholder="Your name"
                    className="w-full rounded-xl border border-white/[0.08] bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-muted/60 transition-colors focus:border-primary/40 focus:outline-none focus:ring-1 focus:ring-primary/20"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="mb-2 block text-sm font-medium text-white">
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder="you@company.com"
                    className="w-full rounded-xl border border-white/[0.08] bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-muted/60 transition-colors focus:border-primary/40 focus:outline-none focus:ring-1 focus:ring-primary/20"
                  />
                </div>

                <div>
                  <label htmlFor="projectIdea" className="mb-2 block text-sm font-medium text-white">
                    Project idea
                  </label>
                  <textarea
                    id="projectIdea"
                    name="projectIdea"
                    rows={4}
                    placeholder="What do you want to build with AiDevEngine?"
                    className="w-full resize-none rounded-xl border border-white/[0.08] bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-muted/60 transition-colors focus:border-primary/40 focus:outline-none focus:ring-1 focus:ring-primary/20"
                  />
                </div>

                {formState === "error" && errorMessage && (
                  <p className="text-sm text-red-400">{errorMessage}</p>
                )}

                <button
                  type="submit"
                  disabled={formState === "loading"}
                  className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {formState === "loading" ? "Submitting..." : "Request Early Access"}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
