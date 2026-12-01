"use client";

import { Mail } from "lucide-react";
import { useContactForm } from "@/hooks/useContactForm";
import { EMAIL, GITHUB_URL, LINKEDIN_URL } from "@/constants/site";
import Container from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

const field =
  "w-full rounded-xl border border-border bg-panel px-3.5 py-3 text-base text-fg placeholder:text-fg-subtle transition-shadow focus:border-accent focus:ring-2 focus:ring-accent/30 focus:outline-none";

const pill =
  "rounded-full border-[1.5px] border-border px-4 py-[9px] text-[14.5px] font-semibold transition-colors duration-200 hover:border-fg";

export default function Contact() {
  const { form, handleChange, handleSubmit, isSubmitting, feedback } =
    useContactForm();

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-16 pb-[clamp(64px,10vw,128px)]"
    >
      <Container>
        <Reveal className="relative grid gap-[clamp(28px,5vw,64px)] overflow-hidden rounded-[clamp(24px,3vw,36px)] border border-border bg-panel p-[clamp(28px,5vw,64px)] lg:grid-cols-2">
          <span
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-[5px] bg-linear-to-r from-accent to-accent/30"
          />

          <div>
            <h2
              id="contact-heading"
              className="text-[clamp(2.5rem,6vw,5rem)] leading-[1.05] font-extrabold tracking-[-0.05em]"
            >
              Let&apos;s talk<span className="text-accent">.</span>
            </h2>
            <p className="mt-[18px] mb-6 max-w-[36ch] text-lg text-fg-secondary">
              Have a role, a project or a question? Email is the quickest way to
              reach me.
            </p>
            <a
              href={`mailto:${EMAIL}`}
              className="inline-flex items-center gap-3 rounded-[14px] bg-accent-soft px-[18px] py-3.5 text-[clamp(1.0625rem,1.9vw,1.375rem)] font-bold break-all text-accent transition-colors duration-200 hover:bg-accent hover:text-accent-foreground"
            >
              <Mail
                size={20}
                strokeWidth={1.8}
                aria-hidden="true"
                className="flex-none"
              />
              {EMAIL}
            </a>
            <div className="mt-[22px] flex flex-wrap gap-2">
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={pill}
              >
                GitHub <span aria-hidden="true">↗</span>
              </a>
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={pill}
              >
                LinkedIn <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="grid content-start gap-3 rounded-[22px] border border-border bg-canvas p-[clamp(18px,2.6vw,28px)]"
          >
            <label
              htmlFor="contact-name"
              className="grid gap-1.5 text-sm font-semibold"
            >
              Name
              <input
                id="contact-name"
                type="text"
                name="name"
                autoComplete="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Your name"
                className={field}
              />
            </label>

            <label
              htmlFor="contact-email"
              className="grid gap-1.5 text-sm font-semibold"
            >
              Email
              <input
                id="contact-email"
                type="email"
                name="email"
                autoComplete="email"
                value={form.email}
                onChange={handleChange}
                placeholder="your@email.com"
                className={field}
              />
            </label>

            <div className="grid gap-1.5">
              <div className="flex items-baseline justify-between">
                <label
                  htmlFor="contact-message"
                  className="text-sm font-semibold"
                >
                  Message
                </label>
                <span className="font-mono text-xs text-fg-muted tabular-nums">
                  {form.message.length} / 1000
                </span>
              </div>
              <textarea
                id="contact-message"
                name="message"
                value={form.message}
                onChange={handleChange}
                rows={5}
                maxLength={1000}
                placeholder="Tell me about what you're building..."
                className={`${field} min-h-[120px] resize-y`}
              />
            </div>

            <div aria-hidden="true" className="hidden">
              <label htmlFor="contact-website">Website</label>
              <input
                id="contact-website"
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                value={form.website}
                onChange={handleChange}
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="justify-self-start rounded-full bg-fg px-[22px] py-[13px] text-[15px] font-semibold text-canvas transition-colors duration-200 hover:bg-accent hover:text-accent-foreground disabled:opacity-60"
            >
              {isSubmitting ? "Sending..." : "Send message"}
            </button>

            <p
              role="status"
              aria-live="polite"
              className={`text-sm ${
                !feedback
                  ? "text-fg-muted"
                  : feedback.type === "error"
                    ? "text-danger"
                    : "text-success"
              }`}
            >
              {feedback?.message ?? "Goes straight to my inbox."}
            </p>
          </form>
        </Reveal>
      </Container>
    </section>
  );
}
