import { useRef, useState } from "react";
import { AvatarStack, Container, Eyebrow } from "../components/ui";
import { useScrollProgress, Reveal } from "../lib/motion";
import { img } from "../data/site";

const logos = [
  { text: "The Solo Review", className: "font-serif text-[27px]" },
  { text: "LEDGERLINE", className: "font-sans text-[17px] font-semibold tracking-[0.14em]" },
  { text: "margin.", className: "font-display text-[26px] font-semibold tracking-[-0.03em]" },
  { text: "Northern Daily", className: "font-serif text-[27px] italic" },
  { text: "CITY&CO", className: "font-display text-[21px] font-medium tracking-[0.06em]" },
  { text: "the brief", className: "font-sans text-[22px] font-medium tracking-[-0.02em]" },
];

/** 02 Press strip [marquee] */
export function PressStrip() {
  const row = (hidden?: boolean) => (
    <ul className="flex shrink-0 items-center gap-16 pr-16 lg:gap-[88px] lg:pr-[88px]" aria-hidden={hidden || undefined}>
      {logos.map((l) => (
        <li key={l.text} className={`whitespace-nowrap text-ink/55 ${l.className}`}>
          {l.text}
        </li>
      ))}
    </ul>
  );
  return (
    <section aria-label="As featured in" className="border-y border-line bg-cream py-10">
      <Container className="flex items-center gap-8 lg:gap-12">
        <p className="shrink-0 text-[14px] text-muted">As featured in</p>
        <div className="marquee relative flex-1 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
          <div className="marquee-track flex w-max">
            {row()}
            {row(true)}
          </div>
        </div>
      </Container>
    </section>
  );
}

const leadText = "Freelancing is brilliant. The admin isn’t. Halden brings your";
const restText =
  "business account, invoices, receipts and tax into one app — so the money side quietly runs itself while you get on with the work you actually love.";

/** 03 Statement [split-reveal]: grey words light up as you scroll through */
export function Statement() {
  const words = restText.split(" ");
  const ref = useRef<HTMLParagraphElement>(null);
  const [lit, setLit] = useState(0);
  useScrollProgress(ref, (p) => setLit(Math.round(p * words.length)));

  return (
    <section className="section-y bg-cream">
      <Container className="flex flex-col gap-8 lg:flex-row lg:gap-10">
        <div className="shrink-0 pt-3.5 lg:w-[280px]">
          <Eyebrow>Why Halden</Eyebrow>
        </div>
        <div className="flex flex-1 flex-col gap-10">
          <p
            ref={ref}
            className="font-display max-w-[960px] text-[28px] leading-[1.24] font-medium tracking-[-0.015em] sm:text-[36px] lg:text-[44px]"
          >
            <span>{leadText} </span>
            {words.map((w, i) => (
              <span
                key={i}
                className="transition-colors duration-500"
                style={{ color: i < lit ? "var(--color-ink)" : "var(--color-ghost)" }}
              >
                {w}{" "}
              </span>
            ))}
          </p>
          <Reveal className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <AvatarStack srcs={img.statementAvatars} alt="Freelancers from our research sessions" />
            <p className="max-w-[350px] text-[15px] text-muted">
              Shaped with 400+ freelancers in our London, Manchester and Bristol research sessions
            </p>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
