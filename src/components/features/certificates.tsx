import { certificates } from "@/constants/certificates";
import Section from "@/components/ui/Section";
import SectionHead from "@/components/ui/SectionHead";
import { Reveal } from "@/components/ui/Reveal";

function shortDate(date: string) {
  const [month, year] = date.split(" ");
  return year ? `${month.slice(0, 3)} ${year}` : date;
}

export default function Certificates() {
  return (
    <Section
      id="certificates"
      labelledBy="certificates-heading"
      className="pt-0"
    >
      <SectionHead
        id="certificates-heading"
        label="Certificates"
        title="Awards and certificates"
      />

      <Reveal className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {certificates.map(
          ({ title, type, issuer, date, detail, icon: Icon }) => (
            <div
              key={title}
              className="grid content-start gap-2 rounded-[20px] border border-border bg-panel p-[22px]"
            >
              <div className="mb-1.5 grid h-11 w-11 place-items-center rounded-xl bg-accent-soft text-accent">
                <Icon size={22} strokeWidth={1.7} aria-hidden="true" />
              </div>
              <span className="font-mono text-[13px] text-fg-muted">
                {shortDate(date)} · {type}
              </span>
              <h3 className="text-lg leading-tight font-bold tracking-[-0.02em]">
                {title}
              </h3>
              <span className="text-[14.5px] text-fg-muted">{issuer}</span>
              {detail && (
                <span className="font-mono text-[12px] text-fg-muted">
                  {detail}
                </span>
              )}
            </div>
          ),
        )}
      </Reveal>
    </Section>
  );
}
