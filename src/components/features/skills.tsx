import { skillGroups } from "@/constants/skills";
import Section from "@/components/ui/Section";
import SectionHead from "@/components/ui/SectionHead";
import { Reveal } from "@/components/ui/Reveal";

export default function Skills() {
  return (
    <Section id="skills" labelledBy="skills-heading" className="pt-0">
      <SectionHead
        id="skills-heading"
        label="Skills"
        title="What I work with"
      />

      <Reveal className="border-t border-fg">
        {skillGroups.map(({ label, skills }) => (
          <div
            key={label}
            className="group grid items-baseline gap-x-12 gap-y-3 border-b border-border py-[26px] transition-[padding] duration-300 md:grid-cols-[minmax(0,300px)_minmax(0,1fr)] md:hover:pl-3"
          >
            <h3 className="text-[clamp(1.25rem,2vw,1.5rem)] font-bold tracking-[-0.025em] transition-colors duration-200 group-hover:text-accent">
              {label}
            </h3>
            <ul className="flex flex-wrap gap-x-[30px] gap-y-2 text-base text-fg-secondary md:text-[17px]">
              {skills.map((skill) => (
                <li key={skill} className="whitespace-nowrap">
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </Reveal>
    </Section>
  );
}
