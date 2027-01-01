import { Fragment } from "react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import { SiLeetcode } from "react-icons/si";
import { ctaLinks, hero } from "@/constants/hero";
import { GITHUB_URL, LEETCODE_URL, LINKEDIN_URL } from "@/constants/site";
import Container from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

function highlight(text: string, phrases: readonly string[]) {
  if (phrases.length === 0) return text;
  const escaped = phrases.map((p) => p.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  const parts = text.split(new RegExp(`(${escaped.join("|")})`));
  return parts.map((part, i) =>
    phrases.includes(part) ? (
      <b key={i} className="font-semibold text-fg">
        {part}
      </b>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    ),
  );
}

const socials = [
  { label: "GitHub profile", href: GITHUB_URL, Icon: FaGithub },
  { label: "LinkedIn profile", href: LINKEDIN_URL, Icon: FaLinkedinIn },
  { label: "LeetCode profile", href: LEETCODE_URL, Icon: SiLeetcode },
];

export default function Header() {
  const [primary, secondary] = ctaLinks;

  return (
    <section
      aria-labelledby="hero-heading"
      className="pt-[clamp(48px,8vw,104px)]"
    >
      <Container>
        <Reveal>
          <p className="flex items-baseline gap-2.5 font-medium text-fg-secondary">
            <span
              aria-hidden="true"
              className="h-[9px] w-[9px] flex-none -translate-y-px rounded-full bg-success shadow-[0_0_0_4px] shadow-success/20"
            />
            <span className="text-balance">{hero.status}</span>
          </p>
          <h1
            id="hero-heading"
            className="mt-[22px] text-[clamp(3.25rem,10.5vw,9.25rem)] leading-[0.9] font-extrabold tracking-[-0.055em] text-fg"
          >
            {hero.nameLines[0]}
            <br />
            {hero.nameLines[1]}
          </h1>
        </Reveal>

        <Reveal
          delay={0.1}
          className="mt-[clamp(28px,4vw,48px)] grid items-end gap-x-12 gap-y-6 border-b border-border pb-[clamp(40px,6vw,72px)] md:grid-cols-[minmax(0,1fr)_auto]"
        >
          <div>
            <p className="m-0 max-w-[40ch] text-balance text-[clamp(1.125rem,1.8vw,1.375rem)] leading-[1.45] text-fg-secondary">
              {highlight(hero.intro, hero.introHighlights)}
            </p>
            <ul className="mt-6 flex gap-2.5">
              {socials.map(({ label, href, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    title={label}
                    className="grid h-11 w-11 place-items-center rounded-full border-[1.5px] border-border text-fg transition duration-200 hover:-translate-y-0.5 hover:border-accent hover:bg-accent hover:text-accent-foreground"
                  >
                    <Icon size={19} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <a
              href={primary.href}
              className="inline-flex items-center rounded-full border-[1.5px] border-fg bg-fg px-5 py-[11px] text-[15px] font-semibold whitespace-nowrap text-canvas transition-colors duration-200 hover:border-accent hover:bg-accent hover:text-accent-foreground"
            >
              {primary.label}
            </a>
            <a
              href={secondary.href}
              className="inline-flex items-center rounded-full border-[1.5px] border-fg px-5 py-[11px] text-[15px] font-semibold whitespace-nowrap text-fg transition-colors duration-200 hover:bg-fg hover:text-canvas"
            >
              {secondary.label}
            </a>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
