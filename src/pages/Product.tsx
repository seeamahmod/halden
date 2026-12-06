import { Navigate, useLocation } from "react-router-dom";
import type { ComponentType, SVGProps } from "react";
import PageHero from "../components/PageHero";
import { ButtonLink, Container, SectionHeader } from "../components/ui";
import {
  BankingMobileOutline18,
  CalendarCheckOutline18,
  ChartPieOutline18,
  ClockOutline18,
  CoinsOutline18,
  CreditCardOutline18,
  HeadsetOutline18,
  LockOutline18,
  MobileSignalOutline18,
  ReceiptOutline18,
  ShieldCheckOutline18,
  SparkleOutline18,
  UsersOutline18,
} from "../components/icons";
import { CountUp, Parallax, Reveal } from "../lib/motion";
import { productPages } from "../data/site";
import { usePageMeta } from "../lib/meta";
import { DeadlineChip, TaxPotCard } from "../sections/TaxPots";
import { Cta, Faq, Journal, MemberStories } from "../sections/Closing";
import { Security, WhoItsFor } from "../sections/Proof";

const icons: Record<string, ComponentType<SVGProps<SVGSVGElement>>> = {
  bank: BankingMobileOutline18,
  card: CreditCardOutline18,
  pie: ChartPieOutline18,
  users: UsersOutline18,
  clock: ClockOutline18,
  receipt: ReceiptOutline18,
  sparkle: SparkleOutline18,
  lock: LockOutline18,
  coins: CoinsOutline18,
  calendar: CalendarCheckOutline18,
  mobile: MobileSignalOutline18,
  shield: ShieldCheckOutline18,
  headset: HeadsetOutline18,
};

export default function Product() {
  const slug = useLocation().pathname.replace(/^\//, "");
  const page = productPages[slug];
  usePageMeta(page ? `${page.eyebrow}` : "Not found", page?.intro);
  if (!page) return <Navigate to="/404" replace />;

  return (
    <>
      <PageHero
        eyebrow={page.eyebrow}
        title={page.title}
        accent={page.accent}
        intro={<p>{page.intro}</p>}
        img={page.img}
        imgAlt={page.imgAlt}
        actions={
          <>
            <ButtonLink to="/signup" arrow>
              Open a free account
            </ButtonLink>
            <ButtonLink to="/pricing" variant="light">
              Compare plans
            </ButtonLink>
          </>
        }
      />

      {/* Stats strip */}
      <section className="border-y border-line bg-cream">
        <Container className="grid divide-y divide-line sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {page.stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 90} className="flex flex-col gap-2 py-8 sm:px-8 sm:first:pl-0 lg:py-12">
              <span className="font-display text-[40px] font-medium tracking-[-0.02em] lg:text-[48px]">
                <CountUp value={s.value} />
              </span>
              <span className="max-w-[260px] text-[15px] leading-[1.5] text-muted">{s.label}</span>
            </Reveal>
          ))}
        </Container>
      </section>

      {/* Feature grid */}
      <section className="section-y bg-white">
        <Container className="flex flex-col gap-10 lg:gap-12">
          <SectionHeader eyebrow="What you get" title={`Everything ${page.eyebrow.toLowerCase()} should do for you`} />
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {page.features.map((f, i) => {
              const Icon = icons[f.icon] ?? SparkleOutline18;
              return (
                <Reveal
                  as="li"
                  key={f.title}
                  delay={i * 80}
                  className="group flex flex-col gap-4 rounded-[20px] bg-cream p-7 transition-colors duration-500 hover:bg-peach"
                >
                  <span className="flex size-12 items-center justify-center rounded-full bg-white transition-transform duration-500 group-hover:-rotate-6">
                    <Icon width={22} height={22} aria-hidden="true" />
                  </span>
                  <h3 className="font-display text-[22px] leading-[1.15] font-semibold tracking-[-0.01em]">{f.title}</h3>
                  <p className="text-[15px] leading-[1.55] text-muted">{f.body}</p>
                </Reveal>
              );
            })}
          </ul>
        </Container>
      </section>

      {/* How it works */}
      <section className="section-y bg-cream">
        <Container className="flex flex-col gap-12 lg:flex-row lg:items-center lg:gap-20">
          <div className="flex flex-1 flex-col gap-10">
            <SectionHeader eyebrow="How it works" title="Up and running before your next coffee" titleClass="max-w-[520px]" />
            <ol className="flex flex-col">
              {page.steps.map((s, i) => (
                <Reveal as="li" key={s.title} delay={i * 90} className="flex gap-6 border-t border-line py-6">
                  <span className="font-display w-12 shrink-0 text-[30px] font-medium text-orange">0{i + 1}</span>
                  <span className="flex flex-col gap-1.5">
                    <span className="text-[18px] font-semibold">{s.title}</span>
                    <span className="max-w-[440px] text-[15px] leading-[1.55] text-muted">{s.body}</span>
                  </span>
                </Reveal>
              ))}
            </ol>
          </div>
          <Reveal
            delay={120}
            className="relative flex h-[560px] items-center justify-center overflow-hidden rounded-[20px] bg-peach px-4 lg:h-[600px] lg:w-[560px] lg:shrink-0"
          >
            <TaxPotCard />
            <Parallax speed={0.35} className="absolute top-6 right-4 sm:top-12 sm:right-7">
              <DeadlineChip />
            </Parallax>
          </Reveal>
        </Container>
      </section>

      {slug === "business-account" || slug === "switch" ? <WhoItsFor /> : <MemberStories />}
      {slug === "tap-to-pay" || slug === "business-account" ? <Security /> : null}
      <Faq />
      <Journal />
      <Cta />
    </>
  );
}
