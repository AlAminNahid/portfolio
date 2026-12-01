"use client";

import { useEffect, useState } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";
import { navLinks } from "@/constants/navigation";
import { RESUME_PATH, SITE_NAME } from "@/constants/site";
import { useActiveSection } from "@/hooks/useActiveSection";
import { useTheme } from "@/hooks/useTheme";
import Container from "@/components/ui/Container";

const sectionIds = navLinks.map(({ href }) => href.slice(1));

const iconButton =
  "inline-grid h-10 w-10 place-items-center rounded-[10px] border border-border text-fg transition-colors duration-200 hover:border-border-strong hover:bg-surface";

export default function NavBar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { isDarkMode, toggleDark, mounted } = useTheme();
  const active = useActiveSection(sectionIds);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <header
      id="top"
      className="sticky top-0 z-50 border-b border-border bg-canvas/90 backdrop-blur-md"
    >
      <Container className="flex h-16 items-center gap-5">
        <a
          href="#top"
          aria-label={`${SITE_NAME}, back to top`}
          className="text-[18px] font-extrabold tracking-[-0.04em] whitespace-nowrap text-fg"
        >
          {SITE_NAME}
        </a>

        <nav
          aria-label="Primary"
          className="mx-auto hidden items-center gap-0.5 xl:flex"
        >
          {navLinks.map(({ label, href }) => (
            <a
              key={href}
              href={href}
              aria-current={active === href.slice(1) ? "true" : undefined}
              className="rounded-lg px-3 py-2 text-[14.5px] font-medium text-fg-muted transition-colors duration-200 hover:text-fg aria-[current=true]:bg-fg/[0.07] aria-[current=true]:text-fg"
            >
              {label}
            </a>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2 xl:ml-0">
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
            className="hidden rounded-full bg-fg px-4 py-2 text-sm font-semibold whitespace-nowrap text-canvas transition-colors duration-200 hover:bg-accent hover:text-accent-foreground sm:inline-flex"
          >
            Download CV
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className={`${iconButton} xl:hidden`}
          >
            {menuOpen ? (
              <X size={17} strokeWidth={1.6} aria-hidden="true" />
            ) : (
              <Menu size={17} strokeWidth={1.6} aria-hidden="true" />
            )}
          </button>
        </div>
      </Container>

      {menuOpen && (
        <div id="mobile-menu" className="border-t border-border xl:hidden">
          <Container className="pb-3">
            {navLinks.map(({ label, href }) => (
              <a
                key={href}
                href={href}
                onClick={() => setMenuOpen(false)}
                className="flex min-h-[52px] items-center border-b border-border text-lg font-medium tracking-[-0.01em]"
              >
                {label}
              </a>
            ))}
            <a
              href={RESUME_PATH}
              download
              onClick={() => setMenuOpen(false)}
              className="mt-4 inline-flex rounded-full bg-fg px-5 py-2.5 text-[15px] font-semibold text-canvas sm:hidden"
            >
              Download CV
            </a>
          </Container>
        </div>
      )}
    </header>
  );
}
