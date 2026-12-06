import { useState } from "react";
import { Link } from "react-router-dom";
import {
  AndroidGlyph32,
  AppleGlyph32,
  ArrowUpRightOutline18,
  ChatBubbleContentOutline18,
  StarGlyph18,
} from "../components/icons";
import { ButtonLink, CheckItem, Container, Eyebrow, SectionHeader, Tag, TextLink, cx } from "../components/ui";
import { ParallaxImage, Reveal } from "../lib/motion";
import { articles, faqs, img, plans, type Article } from "../data/site";

/* ---------------------------------- Pricing ---------------------------------- */

export function BillingToggle({ annual, onChange }: { annual: boolean; onChange: (v: boolean) => void }) {
  return (
    <div role="radiogroup" aria-label="Billing period" className="flex w-fit gap-1 rounded-full bg-cream p-1">
      {[
        { v: false, label: "Monthly" },
        { v: true, label: "Annual · 2 months free" },
      ].map((o) => (
        <button
          key={o.label}
          type="button"
          role="radio"
          aria-checked={annual === o.v}
          onClick={() => onChange(o.v)}
          className={cx(
            "rounded-full px-[18px] py-2.5 text-[14px] font-medium whitespace-nowrap transition-colors duration-300",
            annual === o.v ? "bg-ink text-white" : "text-ink hover:bg-line/60",
          )}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

export const planPrice = (monthly: number, annual: boolean) => {
  if (!annual || monthly === 0) return `£${monthly}`;
  const v = (monthly * 10) / 12;
  return `£${Number.isInteger(v) ? v : v.toFixed(2)}`;
};

export function PlanRows({ annual }: { annual: boolean }) {
  return (
    <div className="flex flex-col gap-3">
      {plans.map((p, i) => (
        <Reveal
          key={p.id}
          delay={i * 90}
          className={cx(
            "grid grid-cols-1 items-center gap-6 rounded-[20px] py-7 pr-6 pl-6 sm:py-8 sm:pr-8 sm:pl-9 md:grid-cols-[1fr_auto] lg:grid-cols-[300px_1fr_170px_210px] lg:gap-10",
            p.highlight ? "border-[1.5px] border-orange bg-white shadow-[var(--shadow-glow)]" : "bg-cream",
          )}
        >
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2.5">
              <h3 className="font-display text-[30px] font-medium tracking-[-0.01em]">{p.name}</h3>
              {p.highlight && <Tag tone="orange">Most popular</Tag>}
            </div>
            <p className="max-w-[280px] text-[15px] text-muted">{p.blurb}</p>
          </div>
          <ul className="flex flex-col gap-2.5 md:order-3 md:col-span-2 lg:order-none lg:col-span-1">
            {p.includes.map((x) => (
              <CheckItem key={x}>{x}</CheckItem>
            ))}
          </ul>
          <p className="flex items-baseline gap-1.5 md:justify-self-end lg:justify-self-start">
            <span className="font-display text-[48px] font-medium tracking-[-0.02em] tabular-nums">{planPrice(p.monthly, annual)}</span>
            <span className="text-[15px] text-muted">/month</span>
          </p>
          <div className="md:order-4 md:col-span-2 lg:order-none lg:col-span-1 lg:justify-self-end">
            <ButtonLink
              to={`/signup?plan=${p.id}`}
              variant={p.highlight ? "dark" : "light"}
              arrow={p.highlight}
              className="w-full sm:w-auto"
            >
              {p.cta}
            </ButtonLink>
          </div>
        </Reveal>
      ))}
    </div>
  );
}

export function Pricing() {
  const [annual, setAnnual] = useState(false);
  return (
    <section className="section-y bg-white">
      <Container className="flex flex-col gap-10 lg:gap-12">
        <SectionHeader
          eyebrow="Pricing"
          title="Simple pricing for sole traders and limited companies"
          aside={
            <div className="flex flex-col gap-3 lg:items-end">
              <BillingToggle annual={annual} onChange={setAnnual} />
              <p className="text-[13px] text-muted">
                {annual ? "Billed yearly · prices exclude VAT" : "Prices exclude VAT · cancel any time"}
              </p>
            </div>
          }
        />
        <PlanRows annual={annual} />
      </Container>
    </section>
  );
}

/* ------------------------------- Member stories ------------------------------- */

export function MemberStories() {
  const more = [
    { quote: "Opened my account on the tram and got paid for my first invoice before my stop.", name: "Kofi Adeyemi", role: "Motion designer · Manchester", avatar: img.avKofi },
    { quote: "Switching from my high-street bank took twelve minutes — including the coffee.", name: "Rohan Mehta", role: "Photographer · Islington", avatar: img.avRohan },
  ];
  return (
    <section className="section-y bg-cream">
      <Container className="flex flex-col gap-12 lg:flex-row lg:gap-16">
        <Reveal className="w-full lg:w-[500px] lg:shrink-0">
          <ParallaxImage
            src={img.storyTom}
            alt="Tom Hardcastle in his Sheffield joinery workshop"
            speed={0.12}
            className="h-[460px] rounded-[20px] sm:h-[600px] lg:h-[660px]"
          />
        </Reveal>
        <div className="flex flex-1 flex-col justify-between gap-12">
          <Reveal className="flex flex-col gap-7">
            <Eyebrow>Member stories</Eyebrow>
            <div className="flex gap-1 text-orange" role="img" aria-label="Rated 5 out of 5">
              {Array.from({ length: 5 }, (_, i) => (
                <StarGlyph18 key={i} aria-hidden="true" />
              ))}
            </div>
            <blockquote className="font-display max-w-[640px] text-[28px] leading-[1.24] font-medium tracking-[-0.015em] sm:text-[34px] lg:text-[38px]">
              “I used to lose a Sunday every month to receipts. Now Halden files them while I’m still in the workshop — and my
              accountant gets a clean export.”
            </blockquote>
            <div className="flex flex-col gap-1">
              <p className="text-[17px] font-semibold">Tom Hardcastle</p>
              <p className="text-[14px] text-muted">Hardcastle Joinery, Sheffield · Pro member since 2024</p>
            </div>
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-2">
            {more.map((m, i) => (
              <Reveal key={m.name} delay={i * 100} className="flex flex-col gap-5 rounded-[20px] bg-white p-6">
                <p className="text-[15px] leading-[1.55]">{m.quote}</p>
                <div className="flex items-center gap-3">
                  <img src={m.avatar} alt="" width={40} height={40} loading="lazy" className="size-10 rounded-full" />
                  <div className="flex flex-col gap-0.5">
                    <p className="text-[14px] font-semibold">{m.name}</p>
                    <p className="text-[13px] text-muted">{m.role}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

/* ------------------------------------ FAQ ------------------------------------ */

export function SupportCard() {
  return (
    <Link
      to="/contact"
      className="group flex w-fit items-center gap-3.5 rounded-[20px] bg-cream p-5 transition-colors hover:bg-line/60"
    >
      <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-white transition-transform group-hover:scale-105">
        <ChatBubbleContentOutline18 width={20} height={20} aria-hidden="true" />
      </span>
      <span className="flex flex-col gap-0.5">
        <span className="text-[15px] font-semibold">Still stuck? Chat to our team</span>
        <span className="text-[13px] text-muted">Manchester-based · 8am–10pm, 7 days</span>
      </span>
    </Link>
  );
}

export function Faq() {
  return (
    <section className="section-y bg-white">
      <Container className="flex flex-col gap-12 lg:flex-row lg:gap-12">
        <Reveal className="flex flex-col gap-6 lg:w-[506px] lg:shrink-0">
          <Eyebrow>FAQ</Eyebrow>
          <h2 className="h-section">Freelancer banking questions, answered</h2>
          <p className="max-w-[476px] text-[16px] leading-[1.55] text-muted sm:text-[17px]">
            Straight answers about opening a UK business account, tax pots and getting paid.
          </p>
          <SupportCard />
        </Reveal>
        <dl className="grid flex-1 gap-x-6 gap-y-10 sm:grid-cols-2">
          {faqs.map((f, i) => (
            <Reveal key={f.q} delay={(i % 2) * 90} className="flex flex-col gap-2.5 border-t border-line pt-6">
              <dt className="text-[18px] leading-[1.35] font-semibold">{f.q}</dt>
              <dd className="text-[15px] leading-[1.6] text-muted">{f.a}</dd>
            </Reveal>
          ))}
        </dl>
      </Container>
    </section>
  );
}

/* ---------------------------------- Journal ---------------------------------- */

export function ArticleCard({ a, delay = 0 }: { a: Article; delay?: number }) {
  return (
    <Reveal delay={delay} className="h-full">
      <Link
        to={`/journal/${a.slug}`}
        className="group flex h-full flex-col overflow-hidden rounded-[20px] bg-white transition-shadow duration-500 hover:shadow-[var(--shadow-float)]"
      >
        <ParallaxImage
          src={a.img}
          alt=""
          speed={0.08}
          className="h-[250px] shrink-0"
          imgClassName="transition-[scale] duration-700 ease-[var(--ease-out-soft)] group-hover:scale-[1.04]"
        />
        <div className="flex flex-1 flex-col gap-3.5 px-6 pt-6 pb-7">
          <div className="flex items-center gap-2.5">
            <Tag>{a.tag}</Tag>
            <span className="text-[13px] text-muted">
              {a.minutes} min read · {a.date}
            </span>
          </div>
          <h3 className="font-display max-w-[340px] text-[23px] leading-[1.22] font-medium tracking-[-0.008em]">{a.title}</h3>
          <span className="mt-auto inline-flex items-center gap-1.5 text-[14px] font-semibold">
            <span className="link-underline">Read the guide</span>
            <ArrowUpRightOutline18
              width={16}
              height={16}
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </span>
        </div>
      </Link>
    </Reveal>
  );
}

export function Journal({ exclude, title = "Money guides for UK freelancers" }: { exclude?: string; title?: string }) {
  const list = articles.filter((a) => a.slug !== exclude).slice(0, 3);
  return (
    <section className="section-y bg-cream">
      <Container className="flex flex-col gap-10 lg:gap-12">
        <SectionHeader
          eyebrow="Journal"
          title={title}
          titleClass="max-w-[640px]"
          aside={<TextLink to="/journal">Read the Halden journal</TextLink>}
        />
        <div className={cx("grid gap-4 md:grid-cols-2", list.length >= 3 && "lg:grid-cols-3")}>
          {list.map((a, i) => (
            <ArticleCard key={a.slug} a={a} delay={i * 90} />
          ))}
        </div>
      </Container>
    </section>
  );
}

/* ------------------------------------ CTA ------------------------------------ */

export function Cta() {
  return (
    <section className="bg-cream pb-[72px] md:pb-24 lg:pb-[120px]">
      <Container>
        <Reveal>
          <ParallaxImage
            src={img.ctaStudio}
            alt=""
            speed={0.15}
            className="flex min-h-[560px] flex-col justify-end rounded-[20px] lg:h-[580px]"
          >
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[rgba(20,18,13,0.9)] to-[rgba(20,18,13,0.25)] md:bg-gradient-to-r md:from-[rgba(20,18,13,0.88)] md:to-[rgba(20,18,13,0.1)] md:to-72%"
            />
            <div className="relative flex flex-col gap-6 p-6 sm:p-10 lg:p-16">
              <Eyebrow tone="white">Get started</Eyebrow>
              <h2 className="h-section max-w-[600px] text-white">Open your Halden business account in 10 minutes</h2>
              <p className="max-w-[480px] text-[16px] leading-[1.55] text-white/78 sm:text-[17px]">
                Download the app, verify your ID with a selfie and send your first invoice today. No monthly fee on Solo, no
                branch visits, no paperwork.
              </p>
              <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap">
                <ButtonLink to="/signup" variant="orange" size="lg" arrow>
                  Open a free account
                </ButtonLink>
                <ButtonLink to="/signup" variant="glass" size="lg" icon={<AppleGlyph32 width={18} height={18} aria-hidden="true" />}>
                  App Store
                </ButtonLink>
                <ButtonLink to="/signup" variant="glass" size="lg" icon={<AndroidGlyph32 width={18} height={18} aria-hidden="true" />}>
                  Google Play
                </ButtonLink>
              </div>
            </div>
          </ParallaxImage>
        </Reveal>
      </Container>
    </section>
  );
}
