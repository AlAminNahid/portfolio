"use client";

import { useEffect, useState } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";
import { navLinks } from "@/constants/navigation";
import { EMAIL, GITHUB_URL, LINKEDIN_URL, RESUME_PATH } from "@/constants/site";
import { useActiveSection } from "@/hooks/useActiveSection";
import { useTheme } from "@/hooks/useTheme";
import Container from "@/components/ui/Container";

const sectionIds = navLinks.map(({ href }) => href.slice(1));

const iconButton =
  "inline-grid h-10 w-10 place-items-center rounded-full border border-border bg-panel text-fg transition-colors duration-200 hover:border-border-strong hover:bg-surface";

export default function NavBar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { isDarkMode, toggleDark, mounted } = useTheme();
  const active = useActiveSection(sectionIds);

  useEffect(() => {
    if (!menuOpen) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    const wide = window.matchMedia("(min-width: 1280px)");
    const onResize = () => wide.matches && setMenuOpen(false);

    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";

    document.addEventListener("keydown", onKey);
    wide.addEventListener("change", onResize);
    return () => {
      document.body.style.overflow = overflow;
      document.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onResize);
    };
  }, [menuOpen]);

  return (
    <>
      <header className="contents">
        <div className="pointer-events-none sticky top-2 z-50 mt-2">
          <Container className="flex h-16 items-center justify-end xl:justify-center">
            <nav
              aria-label="Primary"
              className="pointer-events-auto hidden items-center gap-0.5 rounded-full border border-border bg-panel/85 p-1 shadow-sm backdrop-blur-md xl:flex"
            >
              {navLinks.map(({ label, href }) => (
                <a
                  key={href}
                  href={href}
                  aria-current={active === href.slice(1) ? "true" : undefined}
                  className="rounded-full px-3.5 py-2 text-[14.5px] leading-5 font-medium text-fg-muted transition-colors duration-200 hover:text-fg aria-[current=true]:bg-fg/[0.07] aria-[current=true]:text-fg"
                >
                  {label}
                </a>
              ))}
            </nav>

            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              className={`${iconButton} pointer-events-auto xl:hidden`}
            >
              {menuOpen ? (
                <X size={17} strokeWidth={1.6} aria-hidden="true" />
              ) : (
                <Menu size={17} strokeWidth={1.6} aria-hidden="true" />
              )}
            </button>
          </Container>
        </div>

        <div className="pointer-events-none absolute inset-x-0 top-2 z-40">
          <Container className="flex h-16 items-center justify-end">
            <div className="pointer-events-auto mr-12 flex items-center gap-2 xl:mr-0">
              <button
                type="button"
                onClick={toggleDark}
                aria-label={
                  mounted
                    ? isDarkMode
                      ? "Switch to light theme"
                      : "Switch to dark theme"
                    : "Toggle theme"
                }
                className={iconButton}
              >
                {mounted && isDarkMode ? (
                  <Sun size={17} strokeWidth={1.6} aria-hidden="true" />
                ) : (
                  <Moon size={17} strokeWidth={1.6} aria-hidden="true" />
                )}
              </button>

              <a
                href={RESUME_PATH}
                download
                className="hidden h-10 items-center rounded-full bg-fg px-4 text-sm font-semibold whitespace-nowrap text-canvas transition-colors duration-200 hover:bg-accent hover:text-accent-foreground sm:inline-flex"
              >
                Download CV
              </a>
            </div>
          </Container>
        </div>
      </header>

      {menuOpen && (
        <div
          id="mobile-menu"
          className="fixed inset-0 z-[45] overflow-y-auto overscroll-contain bg-canvas xl:hidden motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-top-2 motion-safe:duration-200"
        >
          <Container className="flex min-h-full flex-col pt-20 pb-8">
            <nav aria-label="Mobile">
              <ul>
                {navLinks.map(({ label, href }) => {
                  const isActive = active === href.slice(1);
                  return (
                    <li key={href} className="border-b border-border">
                      <a
                        href={href}
                        onClick={() => setMenuOpen(false)}
                        aria-current={isActive ? "true" : undefined}
                        className="group flex min-h-[64px] items-center justify-between gap-4 text-[clamp(1.75rem,8vw,2.25rem)] leading-none font-extrabold tracking-[-0.04em] text-fg transition-colors duration-200 active:text-accent aria-[current=true]:text-accent"
                      >
                        {label}
                        <span
                          aria-hidden="true"
                          className="text-xl font-semibold text-fg-muted transition-transform duration-200 group-active:translate-x-1 group-aria-[current=true]:text-accent"
                        >
                          →
                        </span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="mt-auto grid gap-4 pt-8">
              <a
                href={RESUME_PATH}
                download
                onClick={() => setMenuOpen(false)}
                className="inline-flex min-h-12 items-center justify-center rounded-full bg-fg px-5 text-[15px] font-semibold text-canvas transition-colors duration-200 active:bg-accent active:text-accent-foreground sm:hidden"
              >
                Download CV
              </a>
              <div className="flex flex-wrap gap-2">
                <a
                  href={`mailto:${EMAIL}`}
                  className="rounded-full border-[1.5px] border-border px-4 py-2.5 text-[14.5px] font-semibold"
                >
                  Email
                </a>
                <a
                  href={GITHUB_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border-[1.5px] border-border px-4 py-2.5 text-[14.5px] font-semibold"
                >
                  GitHub <span aria-hidden="true">↗</span>
                </a>
                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border-[1.5px] border-border px-4 py-2.5 text-[14.5px] font-semibold"
                >
                  LinkedIn <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
          </Container>
        </div>
      )}
    </>
  );
}
