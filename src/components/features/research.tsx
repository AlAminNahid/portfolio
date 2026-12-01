import { researchPapers, SELF_AUTHOR } from "@/constants/research";
import Section from "@/components/ui/Section";
import SectionHead from "@/components/ui/SectionHead";
import { Reveal } from "@/components/ui/Reveal";

export default function Research() {
  return (
    <Section id="research" labelledBy="research-heading">
      <SectionHead id="research-heading" label="Research" title="Papers" />

      <Reveal className="grid gap-5 md:grid-cols-2">
        {researchPapers.map((paper) => {
          const [main] = paper.links;
          return (
            <article
              key={paper.title}
              className="flex flex-col gap-3 rounded-[22px] border border-border bg-panel p-[clamp(22px,2.6vw,32px)] transition duration-300 hover:-translate-y-1 hover:border-accent"
            >
              <div className="flex flex-wrap items-center justify-between gap-2.5">
                <span className="text-[15px] font-bold">
                  {paper.conference} · {paper.location.split(",")[0]}
                </span>
                <span
                  className={`rounded-full px-[11px] py-[3px] text-[13px] font-semibold whitespace-nowrap ${
                    paper.status === "Published"
                      ? "bg-success/15 text-success"
                      : "bg-accent-soft text-accent"
                  }`}
                >
                  {paper.status}
                </span>
              </div>

              <h3 className="text-xl leading-[1.3] font-bold tracking-[-0.02em] text-pretty">
                {paper.title}
              </h3>

              <p className="text-sm text-fg-muted">
                {paper.authors.map((author, i) => (
                  <span key={author}>
                    {author === SELF_AUTHOR ? (
                      <b className="font-semibold text-fg">{author}</b>
                    ) : (
                      author
                    )}
                    {i < paper.authors.length - 1 ? ", " : ""}
                  </span>
                ))}
              </p>

              <p className="text-[15px] text-pretty text-fg-secondary">
                {paper.abstract}
              </p>

              {main && (
                <a
                  href={main.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto w-fit pt-1.5 font-semibold text-accent hover:underline hover:underline-offset-4"
                >
                  {main.label} <span aria-hidden="true">↗</span>
                </a>
              )}
            </article>
          );
        })}
      </Reveal>
    </Section>
  );
}
