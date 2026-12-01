import {
  aboutGreeting,
  aboutParagraphs,
  aboutStatement,
  education,
} from "@/constants/about";
import Container from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

export default function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="scroll-mt-16 py-[clamp(64px,10vw,128px)]"
    >
      <Container className="grid items-start gap-[clamp(32px,6vw,96px)] lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
        <Reveal>
          <p className="mb-3.5 text-[15px] font-semibold text-accent">About</p>
          <h2
            id="about-heading"
            className="text-[clamp(2.25rem,5.2vw,4.25rem)] leading-[1.05] font-extrabold tracking-[-0.045em]"
          >
            {aboutGreeting}
          </h2>
          <p className="mt-[18px] text-[clamp(1.75rem,3.4vw,2.75rem)] leading-[1.15] font-bold tracking-[-0.035em] text-balance">
            {aboutStatement.before}
            <em className="text-accent not-italic">
              {aboutStatement.emphasis}
            </em>
            {aboutStatement.after}
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          {aboutParagraphs.map((text) => (
            <p
              key={text}
              className="mb-3.5 text-[17px] leading-relaxed text-pretty text-fg-secondary"
            >
              {text}
            </p>
          ))}

          <div className="mt-[22px] flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-panel px-[18px] py-4 text-[15px]">
            <div>
              <p className="font-semibold">{education.degree}</p>
              <p className="text-fg-muted">{education.school}</p>
              <p className="text-sm whitespace-nowrap text-fg-muted">
                {education.period}
              </p>
            </div>
            <p className="whitespace-nowrap">
              <b className="text-[28px] font-extrabold tracking-[-0.04em] text-accent">
                {education.grade}
              </b>
              <span className="text-fg-muted"> {education.scale}</span>
            </p>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
