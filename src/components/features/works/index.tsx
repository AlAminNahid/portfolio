"use client";

import { useState, type KeyboardEvent } from "react";
import { projects } from "@/constants/projects";
import { GITHUB_REPOS_URL } from "@/constants/site";
import { type Project } from "@/types";
import Container from "@/components/ui/Container";
import SectionHead from "@/components/ui/SectionHead";
import { Reveal } from "@/components/ui/Reveal";

const featured = projects.filter((p) => p.featured !== false);

const MAX_HIGHLIGHTS = 4;

function ProjectBody({ project }: { project: Project }) {
  return (
    <>
      <p className="text-[17px] text-pretty text-band-soft">
        {project.summary}
      </p>
      <ul className="mt-4 grid gap-2.5">
        {project.highlights.slice(0, MAX_HIGHLIGHTS).map((item) => (
          <li
            key={item}
            className="grid grid-cols-[22px_minmax(0,1fr)] text-[15px] text-band-soft"
          >
            <span aria-hidden="true" className="font-semibold text-band-accent">
              →
            </span>
            {item}
          </li>
        ))}
      </ul>
      <ul className="mt-[18px] flex flex-wrap gap-1.5">
        {project.tags.map((tag) => (
          <li
            key={tag}
            className="rounded-full border border-band-line px-2.5 py-1 font-mono text-[12.5px] whitespace-nowrap text-band-soft"
          >
            {tag}
          </li>
        ))}
      </ul>
      <div className="mt-6 flex flex-wrap gap-2.5">
        {project.links.map(({ label, href }, i) => (
          <a
            key={href}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className={
              i === 0
                ? "inline-flex rounded-full border-[1.5px] border-band-fg bg-band-fg px-[18px] py-2.5 text-[14.5px] font-semibold text-band transition-colors duration-200 hover:border-band-accent hover:bg-band-accent"
                : "inline-flex rounded-full border-[1.5px] border-band-line-strong px-[18px] py-2.5 text-[14.5px] font-semibold text-band-fg transition-colors duration-200 hover:border-band-accent"
            }
          >
            {label} <span aria-hidden="true">&nbsp;↗</span>
          </a>
        ))}
      </div>
    </>
  );
}

export default function Works() {
  const [selected, setSelected] = useState(0);

  function onKeyDown(e: KeyboardEvent<HTMLButtonElement>, i: number) {
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
    e.preventDefault();
    const step = e.key === "ArrowDown" ? 1 : -1;
    const next = (i + step + featured.length) % featured.length;
    setSelected(next);
    document.getElementById(`project-tab-${next}`)?.focus();
  }

  function onHover(i: number) {
    if (window.matchMedia("(min-width: 1024px)").matches) setSelected(i);
  }

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="scroll-mt-16 bg-band py-[clamp(64px,10vw,128px)] text-band-fg"
    >
      <Container>
        <SectionHead
          id="projects-heading"
          label="Projects"
          title="Things I've built"
          aside="Pick a project to open it."
          onBand
        />

        <Reveal className="grid items-start gap-[clamp(28px,5vw,72px)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
          <ul
            role="tablist"
            aria-label="Projects"
            aria-orientation="vertical"
            className="border-t border-band-line"
          >
            {featured.map((p, i) => {
              const isSelected = i === selected;
              return (
                <li key={p.title} className="border-b border-band-line">
                  <button
                    type="button"
                    role="tab"
                    id={`project-tab-${i}`}
                    aria-selected={isSelected}
                    aria-controls={`project-panel-${i}`}
                    tabIndex={isSelected ? 0 : -1}
                    onClick={() => setSelected(i)}
                    onMouseEnter={() => onHover(i)}
                    onKeyDown={(e) => onKeyDown(e, i)}
                    className={`grid w-full grid-cols-[minmax(0,1fr)_auto] items-center gap-4 py-5 text-left transition-[color,padding] duration-300 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-band-accent ${
                      isSelected
                        ? "pl-4 text-band-fg"
                        : "pl-1 text-band-dim hover:text-band-fg"
                    }`}
                  >
                    <span className="text-[clamp(1.875rem,3.8vw,3.25rem)] leading-none font-extrabold tracking-[-0.045em]">
                      {p.title}
                    </span>
                    <span
                      className={`text-right font-mono text-[13px] ${
                        isSelected ? "text-band-accent" : ""
                      }`}
                    >
                      {p.category}
                    </span>
                  </button>

                  {isSelected && (
                    <div className="px-1 pb-6 lg:hidden">
                      <ProjectBody project={p} />
                    </div>
                  )}
                </li>
              );
            })}
          </ul>

          <div className="sticky top-24 hidden rounded-3xl border border-band-line bg-band-panel p-[clamp(22px,3vw,36px)] lg:grid">
            {featured.map((p, i) => {
              const isSelected = i === selected;
              return (
                <div
                  key={p.title}
                  id={`project-panel-${i}`}
                  role="tabpanel"
                  aria-labelledby={`project-tab-${i}`}
                  aria-hidden={!isSelected}
                  inert={!isSelected}
                  className={`[grid-area:1/1] transition duration-300 ${
                    isSelected
                      ? "translate-y-0 opacity-100"
                      : "pointer-events-none translate-y-2 opacity-0"
                  }`}
                >
                  {(p.role || p.status) && (
                    <div className="flex flex-wrap gap-1.5">
                      {[p.status, p.role].filter(Boolean).map((t) => (
                        <span
                          key={t}
                          className="rounded-full bg-band-tag px-[11px] py-[3px] text-[13px] font-semibold text-band-tag-fg"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  )}
                  <h3 className="mt-4 mb-3 text-[clamp(1.875rem,3.2vw,2.625rem)] leading-none font-extrabold tracking-[-0.045em]">
                    {p.title}
                  </h3>
                  <ProjectBody project={p} />
                </div>
              );
            })}
          </div>
        </Reveal>

        <div className="mt-[clamp(32px,4vw,48px)] flex justify-center">
          <a
            href={GITHUB_REPOS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-band-line-strong px-6 py-[13px] text-[15px] font-semibold text-band-fg transition-colors duration-200 hover:border-band-fg hover:bg-band-fg hover:text-band"
          >
            See more projects <span aria-hidden="true">→</span>
          </a>
        </div>
      </Container>
    </section>
  );
}
