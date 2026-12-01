import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

type SectionHeadProps = {
  id: string;
  label: string;
  title: string;
  aside?: string;
  onBand?: boolean;
};

export default function SectionHead({
  id,
  label,
  title,
  aside,
  onBand = false,
}: SectionHeadProps) {
  return (
    <Reveal className="mb-[clamp(32px,5vw,56px)] flex flex-wrap items-end justify-between gap-5">
      <div>
        <p
          className={cn(
            "mb-3.5 text-[15px] font-semibold",
            onBand ? "text-band-accent" : "text-accent",
          )}
        >
          {label}
        </p>
        <h2
          id={id}
          className="text-[clamp(2.25rem,5.2vw,4.25rem)] leading-[1.05] font-extrabold tracking-[-0.045em] text-balance"
        >
          {title}
        </h2>
      </div>
      {aside && (
        <p
          className={cn(
            "m-0 max-w-[44ch]",
            onBand ? "text-band-muted" : "text-fg-muted",
          )}
        >
          {aside}
        </p>
      )}
    </Reveal>
  );
}
