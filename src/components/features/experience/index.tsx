"use client";

import { useState } from "react";
import { experiences } from "@/constants/experience";
import Section from "@/components/ui/Section";
import SectionHead from "@/components/ui/SectionHead";
import { Reveal } from "@/components/ui/Reveal";
import ExperienceCard from "@/components/features/experience/ExperienceCard";

const timeline = [...experiences].reverse();

export default function Experience() {
  const [open, setOpen] = useState(false);

  return (
    <Section id="experience" labelledBy="experience-heading" className="pt-0">
      <SectionHead
        id="experience-heading"
        label="Experience"
        title="Where I've worked"
      />

      <Reveal className="relative grid items-stretch gap-5 md:grid-cols-2 md:before:absolute md:before:inset-x-0 md:before:top-[9px] md:before:h-0.5 md:before:bg-linear-to-r md:before:from-border md:before:to-accent">
        {timeline.map((entry) => (
          <ExperienceCard
            key={entry.company}
            entry={entry}
            open={open}
            onToggle={() => setOpen((o) => !o)}
          />
        ))}
      </Reveal>
    </Section>
  );
}
