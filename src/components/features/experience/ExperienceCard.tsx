"use client";

import { ChevronDown, MapPin } from "lucide-react";
import { type ExperienceEntry } from "@/types";
import { cn } from "@/lib/utils";

type ExperienceCardProps = {
  entry: ExperienceEntry;
  open: boolean;
  onToggle: () => void;
};

export default function ExperienceCard({
  entry,
  open,
  onToggle,
}: ExperienceCardProps) {
  const panelId = `experience-${entry.company.replace(/\W+/g, "-").toLowerCase()}`;

  return (
    <article
      className={cn(
        "relative flex flex-col md:pt-10",
        "md:before:absolute md:before:top-0.5 md:before:left-0 md:before:h-4 md:before:w-4 md:before:rounded-full md:before:border-2",
        entry.current
          ? "md:before:border-accent md:before:bg-accent md:before:shadow-[0_0_0_6px] md:before:shadow-accent/20"
          : "md:before:border-fg-muted md:before:bg-canvas",
      )}
    >
      <div className="flex flex-1 flex-col rounded-[20px] border border-border bg-panel p-[clamp(20px,2.6vw,30px)]">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="font-mono text-[13px] text-fg-muted">{entry.period}</p>
          {entry.current && (
            <span className="rounded-full bg-success/15 px-2.5 py-0.5 text-[12.5px] font-semibold text-success">
              Current
            </span>
          )}
        </div>
        <h3 className="mt-2 text-[26px] leading-tight font-bold tracking-[-0.03em]">
          {entry.role}
        </h3>
        <a
          href={entry.link.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${entry.company} website`}
          className="inline-flex w-fit gap-1 border-b-[1.5px] border-transparent font-semibold text-accent transition-colors duration-200 hover:border-current"
        >
          {entry.company}
          <span aria-hidden="true">↗</span>
        </a>
        <p className="mt-1.5 flex items-center gap-1.5 text-sm text-fg-muted">
          <MapPin size={14} strokeWidth={1.8} aria-hidden="true" />
          {entry.location}
        </p>

        <p className="mt-3.5 text-pretty text-fg-secondary">{entry.summary}</p>

        {!open && (
          <ul className="mt-4 flex flex-wrap gap-1.5">
            {entry.items.map(({ title }) => (
              <li
                key={title}
                className="rounded-lg bg-accent-soft px-2.5 py-1 text-[13.5px] font-medium text-accent"
              >
                {title}
              </li>
            ))}
          </ul>
        )}

        <div
          id={panelId}
          inert={!open}
          className={cn(
            "grid transition-[grid-template-rows] duration-400 ease-out",
            open ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
          )}
        >
          <div className="min-h-0 overflow-hidden">
            <ul className="grid gap-3 pt-4">
              {entry.items.map(({ title, text }) => (
                <li
                  key={title}
                  className="grid grid-cols-[22px_minmax(0,1fr)] text-[15px] text-fg-secondary"
                >
                  <span
                    aria-hidden="true"
                    className="font-semibold text-accent"
                  >
                    →
                  </span>
                  <span>
                    <b className="font-semibold text-fg">{title}:</b> {text}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-auto grid gap-3.5 pt-5">
          <div className="border-t border-border" />
          <ul className="flex flex-wrap gap-1.5">
            {entry.tags.slice(0, open ? undefined : 4).map((tag) => (
              <li
                key={tag}
                className="rounded-full border border-border px-2.5 py-1 font-mono text-[12.5px] whitespace-nowrap text-fg-secondary"
              >
                {tag}
              </li>
            ))}
            {!open && entry.tags.length > 4 && (
              <li className="px-1 py-1 font-mono text-[12.5px] text-fg-muted">
                +{entry.tags.length - 4}
              </li>
            )}
          </ul>
          <button
            type="button"
            aria-expanded={open}
            aria-controls={panelId}
            onClick={onToggle}
            className="inline-flex w-fit items-center gap-1.5 rounded-full border-[1.5px] border-border px-3.5 py-1.5 text-sm font-semibold whitespace-nowrap transition-colors duration-200 hover:border-fg"
          >
            {open ? "Show less" : "Show details"}
            <ChevronDown
              size={16}
              strokeWidth={2}
              aria-hidden="true"
              className={cn(
                "transition-transform duration-300",
                open && "rotate-180",
              )}
            />
          </button>
        </div>
      </div>
    </article>
  );
}
