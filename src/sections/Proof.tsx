import { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowLeftOutline18,
  ArrowRightOutline18,
  ChatBubbleContentOutline18,
  LockOutline18,
  ScanOutline18,
  ShieldCheckOutline18,
} from "../components/icons";
import { ButtonLink, Container, Eyebrow, SectionHeader, cx } from "../components/ui";
import { CountUp, ParallaxImage, Reveal } from "../lib/motion";
import { img, people } from "../data/site";

/** 06 Who it's for [horizontal-scroll] */
export function WhoItsFor() {
  const track = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  const update = useCallback(() => {
    const el = track.current;
    if (!el) return;
    setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8 });
  }, []);

  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [update]);

  const go = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector("li");
    const step = card ? card.getBoundingClientRect().width + 16 : el.clientWidth;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  return (
    <section className="section-y overflow-hidden bg-white">
      <Container className="flex flex-col gap-10 lg:gap-12">
        <SectionHeader
          eyebrow="Who it’s for"
          title="Business accounts for illustrators, photographers, developers and makers"
          titleClass="max-w-[971px]"
          aside={
            <div className="flex gap-2.5">
              <button
                type="button"
                aria-label="Previous stories"
                disabled={edge.start}
                onClick={() => go(-1)}
                className="flex size-[52px] items-center justify-center rounded-full border border-line bg-white transition-[opacity,background-color] hover:bg-cream disabled:opacity-40"
              >
                <ArrowLeftOutline18 width={20} height={20} aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label="Next stories"
                disabled={edge.end}
                onClick={() => go(1)}
                className="flex size-[52px] items-center justify-center rounded-full bg-ink text-white transition-[opacity,background-color] hover:bg-[#2a2820] disabled:opacity-40"
              >
                <ArrowRightOutline18 width={20} height={20} aria-hidden="true" />
              </button>
            </div>
          }
        />
        <Reveal>
          <ul
            ref={track}
            onScroll={update}
            className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth px-5 sm:-mx-8 sm:px-8 lg:mx-0 lg:px-0"
            aria-label="Halden member stories"
          >
            {people.map((p) => (
              <li
                key={p.name}
                className="w-[78%] shrink-0 snap-start sm:w-[calc((100%-16px)/2)] lg:w-[calc((100%-48px)/4)]"
              >
                <ParallaxImage
                  src={p.img}
                  alt={`${p.name}, ${p.role}`}
                  speed={0.1}
                  className="group flex h-[440px] flex-col justify-end rounded-[20px] lg:h-[480px]"
                  imgClassName="transition-[filter] duration-700 group-hover:brightness-105"
                >
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-b from-[rgba(20,18,13,0)] from-40% to-[rgba(20,18,13,0.82)]"
                  />
                  <div className="relative flex flex-col items-start gap-3 p-6">
                    <span className="rounded-full bg-white/18 px-3 py-1.5 text-[12px] font-medium text-white backdrop-blur-sm">
                      {p.role}
                    </span>
                    <p className="font-display text-[26px] font-medium tracking-[-0.01em] text-white">{p.name}</p>
                    <p className="max-w-[240px] text-[14px] leading-[1.45] text-white/85">“{p.quote}”</p>
                  </div>
                </ParallaxImage>
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </section>
  );
}

/** 07 Halden in numbers [count-up] */
export function Numbers() {
  const stats = [
    { value: "212,000+", text: "freelancers and sole traders banking with Halden across the UK" },
    { value: "9 days", text: "faster average payment on invoices with auto-reminders switched on" },
    { value: "4.8 / 5", text: "from 18,400 reviews on the App Store and Google Play" },
  ];
  return (
    <section className="section-y bg-cream">
      <Container className="flex flex-col gap-12 lg:flex-row lg:gap-20">
        <Reveal className="flex flex-col justify-between gap-10 lg:w-[560px] lg:shrink-0">
          <Eyebrow>Halden in numbers</Eyebrow>
          <div className="flex flex-col gap-5">
            <p className="font-display text-[84px] leading-none font-medium tracking-[-0.03em] sm:text-[104px] lg:text-[120px]">
              <CountUp value="£1.4bn" />
            </p>
            <p className="max-w-[460px] text-[16px] leading-[1.55] text-muted sm:text-[17px]">
              invoiced by Halden members in 2026 — and 87% of it was paid on or before the due date.
            </p>
          </div>
        </Reveal>
        <ul className="flex flex-1 flex-col">
          {stats.map((s, i) => (
            <Reveal
              as="li"
              key={s.value}
              delay={i * 100}
              className={cx("flex flex-col gap-2 py-7 sm:flex-row sm:items-center sm:gap-6", i > 0 && "border-t border-line")}
            >
              <span className="font-display shrink-0 text-[40px] font-medium tracking-[-0.02em] sm:w-[230px] lg:text-[44px]">
                <CountUp value={s.value} />
              </span>
              <span className="max-w-[300px] text-[15px] leading-[1.5] text-muted">{s.text}</span>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}

/** 08 Security */
export function Security({ withCta = true }: { withCta?: boolean }) {
  const trust = [
    { Icon: ShieldCheckOutline18, title: "FSCS protected to £85,000", body: "Held with Thamesbridge Bank plc, authorised by the PRA." },
    { Icon: LockOutline18, title: "Freeze your card in one tap", body: "Unfreeze it just as fast when it turns up in your coat." },
    { Icon: ScanOutline18, title: "Face ID and 3D Secure", body: "Every login and online payment is verified as you." },
    { Icon: ChatBubbleContentOutline18, title: "UK support, 7 days a week", body: "Real people in Manchester — median reply under 4 minutes." },
  ];
  return (
    <section className="section-y bg-ink">
      <Container className="flex flex-col gap-12 lg:flex-row lg:items-center lg:gap-20">
        <Reveal className="w-full lg:w-[500px] lg:shrink-0">
          <ParallaxImage
            src={img.securityCard}
            alt="Halden metal card and a phone on dark slate"
            speed={0.15}
            className="h-[420px] rounded-[20px] sm:h-[560px] lg:h-[620px]"
          />
        </Reveal>
        <div className="flex flex-1 flex-col gap-7">
          <Reveal className="flex flex-col gap-7">
            <Eyebrow tone="white">Security</Eyebrow>
            <h2 className="h-section max-w-[580px] text-white">Bank-grade security for your business money</h2>
            <p className="max-w-[540px] text-[16px] leading-[1.55] text-white/65 sm:text-[17px]">
              Your Halden balance sits with a UK-authorised bank, every payment is verified and you can lock things down from
              your pocket in a second.
            </p>
          </Reveal>
          <ul className="grid gap-8 pt-2 sm:grid-cols-2">
            {trust.map(({ Icon, title, body }, i) => (
              <Reveal as="li" key={title} delay={i * 80} className="flex flex-col gap-3">
                <span className="flex size-11 items-center justify-center rounded-full bg-white/8 text-orange">
                  <Icon width={20} height={20} aria-hidden="true" />
                </span>
                <p className="text-[17px] font-semibold text-white">{title}</p>
                <p className="max-w-[260px] text-[14px] leading-[1.5] text-white/60">{body}</p>
              </Reveal>
            ))}
          </ul>
          {withCta && (
            <div className="pt-2">
              <ButtonLink to="/security" variant="orange" arrow>
                Read how we keep you safe
              </ButtonLink>
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
