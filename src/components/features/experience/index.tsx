import { experiences } from "@/constants/experience";
import Section from "@/components/ui/Section";
import SectionHead from "@/components/ui/SectionHead";
import { Reveal } from "@/components/ui/Reveal";
import ExperienceRow from "@/components/features/experience/ExperienceRow";

export default function Experience() {
  return (
    <Section id="experience" labelledBy="experience-heading" className="pt-0">
      <SectionHead
        id="experience-heading"
        label="Experience"
        title="Where I've worked"
      />

      <Reveal>
        <ol className="border-t border-fg">
          {experiences.map((entry) => (
            <ExperienceRow key={entry.company} entry={entry} />
          ))}
        </ol>
      </Reveal>
    </Section>
  );
}
