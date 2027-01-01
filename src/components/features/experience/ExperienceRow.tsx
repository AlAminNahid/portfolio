"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { type ExperienceEntry } from "@/types";
import { cn } from "@/lib/utils";

export default function ExperienceRow({ entry }: { entry: ExperienceEntry }) {
  const [open, setOpen] = useState(false);
  const panelId = `experience-${entry.company.replace(/\W+/g, "-").toLowerCase()}`;

  return (
    <li className="border-b border-border">
      <div className="group relative grid grid-cols-[minmax(0,1fr)_auto] gap-x-5 gap-y-3 py-7 md:grid-cols-[minmax(0,220px)_minmax(0,1fr)_auto] md:gap-x-12 md:py-8 lg:grid-cols-[minmax(0,300px)_minmax(0,1fr)_auto]">
        <div className="col-span-full flex flex-wrap items-center gap-x-3 gap-y-2 self-start md:col-span-1 md:pt-1.5">
          <p className="font-mono text-[13px] text-fg-muted">{entry.period}</p>
          {entry.current && (
            <span className="rounded-full bg-success/15 px-2.5 py-0.5 text-[12.5px] font-semibold text-success">
              Current
            </span>
          )}
        </div>

        <div>
          <h3 className="text-[clamp(1.375rem,2.2vw,1.75rem)] leading-tight font-bold tracking-[-0.03em]">
            <button
              type="button"
              aria-expanded={open}
              aria-controls={panelId}
              onClick={() => setOpen((o) => !o)}
              className="cursor-pointer text-left transition-colors duration-200 group-hover:text-accent after:absolute after:inset-0"
            >
              {entry.role}
            </button>
          </h3>
          <p className="mt-1.5 flex flex-wrap items-center gap-x-2 text-[15px] text-fg-muted">
            <a
              href={entry.link.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${entry.company} website`}
              className="relative z-10 border-b-[1.5px] border-transparent font-semibold text-accent transition-colors duration-200 hover:border-current"
            >
              {entry.company} <span aria-hidden="true">↗</span>
            </a>
            <span aria-hidden="true" className="max-sm:hidden">
              ·
            </span>
            <span>{entry.location}</span>
          </p>
          <p className="mt-3 max-w-[62ch] text-pretty text-fg-secondary">
            {entry.summary}
          </p>
        </div>

        <span
          aria-hidden="true"
          className={cn(
            "grid h-10 w-10 place-items-center rounded-full border border-border transition-colors duration-200 group-hover:border-fg group-hover:bg-fg group-hover:text-canvas",
            open && "border-fg bg-fg text-canvas",
          )}
        >
          <Plus
            size={18}
            strokeWidth={1.8}
            className={cn(
              "transition-transform duration-300",
              open && "rotate-45",
            )}
          />
        </span>
      </div>

      <div
        id={panelId}
        inert={!open}
        className={cn(
          "grid transition-[grid-template-rows,opacity] duration-400 ease-out motion-reduce:transition-none",
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
        )}
      >
        <div className="min-h-0 overflow-hidden">
          <div className="pb-9 md:pl-[268px] lg:pl-[348px]">
            <ul className="grid gap-x-10 gap-y-6 sm:grid-cols-2">
              {entry.items.map(({ title, text }) => (
                <li key={title}>
                  <h4 className="font-semibold">{title}</h4>
                  <p className="mt-1 text-[15px] text-pretty text-fg-secondary">
                    {text}
                  </p>
                </li>
              ))}
            </ul>
            <ul
              aria-label="Technologies"
              className="mt-7 flex flex-wrap gap-1.5"
            >
              {entry.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-full border border-border px-2.5 py-1 font-mono text-[12.5px] whitespace-nowrap text-fg-secondary"
                >
                  {tag}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </li>
  );
}
