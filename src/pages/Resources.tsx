import { useId, useMemo, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { CalculatorOutline18, MinusOutline18, PlusOutline18 } from "../components/icons";
import { ButtonLink, Container, Eyebrow, cx } from "../components/ui";
import { Reveal } from "../lib/motion";
import { extraFaqs, faqs } from "../data/site";
import { usePageMeta } from "../lib/meta";
import { sanitizeText } from "../lib/security";
import { Cta, Journal, SupportCard } from "../sections/Closing";

/* --------------------------------- Help centre --------------------------------- */

function AccordionItem({ q, a, open, onToggle }: { q: string; a: string; open: boolean; onToggle: () => void }) {
  const id = useId();
  return (
    <li className="border-t border-line">
      <h3>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          onClick={onToggle}
          className="flex w-full items-center justify-between gap-6 py-6 text-left text-[18px] leading-[1.35] font-semibold"
        >
          {q}
          <span className={cx("flex size-9 shrink-0 items-center justify-center rounded-full transition-colors", open ? "bg-ink text-white" : "bg-cream")}>
            {open ? <MinusOutline18 width={16} height={16} aria-hidden="true" /> : <PlusOutline18 width={16} height={16} aria-hidden="true" />}
          </span>
        </button>
      </h3>
      <div
        id={id}
        role="region"
        className="grid transition-[grid-template-rows] duration-500 ease-[var(--ease-out-soft)]"
        style={{ gridTemplateRows: open ? "1fr" : "0fr" }}
      >
        <div className="overflow-hidden" inert={!open}>
          <p className="max-w-[720px] pb-6 text-[15px] leading-[1.6] text-muted">{a}</p>
        </div>
      </div>
    </li>
  );
}

export function Help() {
  usePageMeta("Help centre", "Answers about opening a Halden account, tax pots, invoicing, cards and switching.");
  const all = useMemo(() => [...faqs, ...extraFaqs], []);
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState<number | null>(0);
  const q = sanitizeText(query, 80).toLowerCase();
  const results = all.filter((f) => !q || f.q.toLowerCase().includes(q) || f.a.toLowerCase().includes(q));

  return (
    <>
      <section className="bg-cream pt-6 pb-[72px] md:pb-24 lg:pt-12 lg:pb-[120px]">
        <Container className="flex flex-col gap-12 lg:flex-row lg:gap-16">
          <div className="flex flex-col gap-6 lg:w-[440px] lg:shrink-0">
            <div className="flex flex-col gap-5" style={{ animation: "fade-up 1s var(--ease-out-soft) both" }}>
              <Eyebrow>Help centre</Eyebrow>
              <h1 className="font-display text-[42px] leading-[1.02] font-medium tracking-[-0.035em] sm:text-[56px]">
                How can we <span className="text-orange">help?</span>
              </h1>
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="help-search" className="sr-only">
                Search help articles
              </label>
              <input
                id="help-search"
                type="search"
                value={query}
                maxLength={80}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setOpen(0);
                }}
                placeholder="Search, e.g. “tax pots”"
                className="h-[56px] w-full rounded-full border border-line bg-white px-6 text-[16px] outline-none transition-[border-color,box-shadow] focus:border-ink focus:shadow-[0_0_0_4px_rgba(255,91,36,0.15)]"
              />
              <p role="status" className="pl-6 text-[13px] text-muted">
                {results.length} {results.length === 1 ? "answer" : "answers"}
              </p>
            </div>
            <SupportCard />
          </div>
          <div className="flex-1 rounded-[20px] bg-white px-6 sm:px-10">
            {results.length ? (
              <ul className="[&>li:first-child]:border-t-0">
                {results.map((f, i) => (
                  <AccordionItem key={f.q} q={f.q} a={f.a} open={open === i} onToggle={() => setOpen(open === i ? null : i)} />
                ))}
              </ul>
            ) : (
              <p className="py-10 text-[16px] text-muted">
                No answers match that yet. <Link to="/contact" className="font-semibold text-ink underline">Ask our team</Link>.
              </p>
            )}
          </div>
        </Container>
      </section>
      <Journal />
    </>
  );
}

/* ------------------------------ Day-rate calculator ------------------------------ */

function NumberInput({
  label,
  value,
  onChange,
  min,
  max,
  step = 1,
  prefix,
  suffix,
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
  min: number;
  max: number;
  step?: number;
  prefix?: string;
  suffix?: string;
}) {
  const id = useId();
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-baseline justify-between gap-4">
        <label htmlFor={id} className="text-[15px] font-medium">
          {label}
        </label>
        <span className="font-display text-[22px] font-medium tabular-nums">
          {prefix}
          {value.toLocaleString("en-GB")}
          {suffix}
        </span>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => {
          const n = Number(e.target.value);
          if (Number.isFinite(n)) onChange(Math.min(max, Math.max(min, n)));
        }}
        className="w-full accent-[#ff5b24]"
      />
    </div>
  );
}

export function DayRateCalculator() {
  usePageMeta("Day-rate calculator", "Work out what to charge as a UK freelancer, including tax, holidays and non-billable time.");
  const [salary, setSalary] = useState(45000);
  const [costs, setCosts] = useState(3000);
  const [weeksOff, setWeeksOff] = useState(6);
  const [daysPerWeek, setDaysPerWeek] = useState(5);
  const [billable, setBillable] = useState(75);

  const { rate, days, gross } = useMemo(() => {
    const workingDays = (52 - weeksOff) * daysPerWeek - 8; // minus UK bank holidays
    const billableDays = Math.max(1, Math.round(workingDays * (billable / 100)));
    const needed = salary * 1.3 + costs; // +30% for tax, NI, pension and sick days
    return { rate: Math.ceil(needed / billableDays / 5) * 5, days: billableDays, gross: needed };
  }, [salary, costs, weeksOff, daysPerWeek, billable]);

  return (
    <>
      <section className="bg-cream pt-6 pb-[72px] md:pb-24 lg:pt-12 lg:pb-[120px]">
        <Container className="flex flex-col gap-10">
          <div className="flex flex-col gap-5" style={{ animation: "fade-up 1s var(--ease-out-soft) both" }}>
            <Eyebrow>Day-rate calculator</Eyebrow>
            <h1 className="font-display max-w-[760px] text-[42px] leading-[1.02] font-medium tracking-[-0.035em] sm:text-[56px] xl:text-[68px]">
              What should you <span className="text-orange">charge per day?</span>
            </h1>
          </div>
          <div className="flex flex-col gap-4 lg:flex-row">
            <div className="flex flex-1 flex-col gap-8 rounded-[20px] bg-white p-6 sm:p-10">
              <NumberInput label="Take-home salary you want" value={salary} onChange={setSalary} min={15000} max={150000} step={1000} prefix="£" />
              <NumberInput label="Yearly business costs" value={costs} onChange={setCosts} min={0} max={30000} step={250} prefix="£" />
              <NumberInput label="Weeks off per year" value={weeksOff} onChange={setWeeksOff} min={0} max={16} suffix=" weeks" />
              <NumberInput label="Days worked per week" value={daysPerWeek} onChange={setDaysPerWeek} min={1} max={6} suffix=" days" />
              <NumberInput label="Time that’s billable" value={billable} onChange={setBillable} min={40} max={100} step={5} suffix="%" />
            </div>
            <Reveal className="flex flex-col justify-between gap-10 rounded-[20px] bg-ink p-6 text-white sm:p-10 lg:w-[460px] lg:shrink-0">
              <span className="flex size-12 items-center justify-center rounded-full bg-white/8 text-orange">
                <CalculatorOutline18 width={22} height={22} aria-hidden="true" />
              </span>
              <div className="flex flex-col gap-3" aria-live="polite">
                <p className="text-[15px] text-white/60">Your minimum day rate</p>
                <p className="font-display text-[84px] leading-none font-medium tracking-[-0.03em] text-orange tabular-nums sm:text-[104px]">
                  £{rate.toLocaleString("en-GB")}
                </p>
                <p className="text-[15px] leading-[1.55] text-white/65">
                  Based on {days} billable days and £{Math.round(gross).toLocaleString("en-GB")} needed before tax, including 30% for tax,
                  NI and pension.
                </p>
              </div>
              <ButtonLink to="/journal/day-rates-uk-freelance-designers-2027" variant="orange" arrow className="w-fit">
                Compare with 2027 benchmarks
              </ButtonLink>
            </Reveal>
          </div>
          <p className="text-[13px] text-muted">Estimates only — not financial or tax advice. Speak to an accountant about your situation.</p>
        </Container>
      </section>
      <Cta />
    </>
  );
}

/* ------------------------------------- Legal ------------------------------------- */

const legal: Record<string, { title: string; updated: string; sections: Array<{ h: string; p: string }> }> = {
  privacy: {
    title: "Privacy notice",
    updated: "1 December 2026",
    sections: [
      { h: "Who we are", p: "Halden Financial Ltd is the data controller for information you give us through this website and the Halden app." },
      { h: "What we collect", p: "The details you give us when you open an account or contact us, transaction data needed to run your account, and limited technical data such as device type. We do not use advertising trackers on this website." },
      { h: "How we use it", p: "To open and run your account, meet our legal obligations (including anti-money-laundering checks), prevent fraud and, with your permission, send you useful emails." },
      { h: "Your rights", p: "You can access, correct, export or ask us to delete your data at any time, subject to legal retention periods. Contact privacy@halden.example or the ICO if you’re unhappy with how we handle your data." },
    ],
  },
  terms: {
    title: "Terms of use",
    updated: "1 December 2026",
    sections: [
      { h: "About these terms", p: "These terms cover your use of the Halden website. Your business account is governed by separate account terms provided when you sign up." },
      { h: "Using the site", p: "You may use this website for personal and business information purposes. Don’t attempt to disrupt, scrape or gain unauthorised access to it." },
      { h: "Information, not advice", p: "Guides and calculators are general information, not financial or tax advice." },
      { h: "Governing law", p: "These terms are governed by the laws of England and Wales." },
    ],
  },
  cookies: {
    title: "Cookie policy",
    updated: "1 December 2026",
    sections: [
      { h: "Our approach", p: "This website doesn’t set advertising or analytics cookies. It works without any cookies at all." },
      { h: "Strictly necessary storage", p: "If you log in through the Halden app or web banking, we use secure, HTTP-only session cookies that are essential for security." },
      { h: "Changes", p: "If we ever add optional cookies, we’ll ask for your consent first and update this page." },
    ],
  },
};

export function Legal() {
  const { doc = "" } = useParams();
  const page = legal[doc];
  usePageMeta(page?.title ?? "Not found");
  if (!page) return <Navigate to="/404" replace />;
  return (
    <section className="bg-cream pt-6 pb-[72px] md:pb-24 lg:pt-12 lg:pb-[120px]">
      <Container className="flex flex-col gap-4 lg:flex-row">
        <aside className="flex flex-col gap-2 rounded-[20px] bg-white p-6 lg:w-[300px] lg:shrink-0 lg:self-start lg:p-8">
          {Object.entries(legal).map(([k, v]) => (
            <Link
              key={k}
              to={`/legal/${k}`}
              className={cx("rounded-full px-4 py-2.5 text-[15px] font-medium transition-colors", k === doc ? "bg-ink text-white" : "hover:bg-cream")}
            >
              {v.title}
            </Link>
          ))}
        </aside>
        <article className="flex flex-1 flex-col gap-8 rounded-[20px] bg-white px-6 py-10 sm:px-10 lg:px-14 lg:py-14">
          <div className="flex flex-col gap-4">
            <Eyebrow>Legal</Eyebrow>
            <h1 className="font-display text-[40px] leading-[1.04] font-medium tracking-[-0.03em] sm:text-[52px]">{page.title}</h1>
            <p className="text-[14px] text-muted">Last updated {page.updated}</p>
          </div>
          {page.sections.map((s) => (
            <div key={s.h} className="flex max-w-[720px] flex-col gap-3">
              <h2 className="font-display text-[24px] font-medium">{s.h}</h2>
              <p className="text-[16px] leading-[1.7] text-ink/80">{s.p}</p>
            </div>
          ))}
        </article>
      </Container>
    </section>
  );
}

export function NotFound() {
  usePageMeta("Page not found");
  return (
    <section className="bg-cream pt-6 pb-[72px] md:pb-24 lg:pb-[120px]">
      <Container>
        <div className="flex min-h-[520px] flex-col items-start justify-center gap-6 rounded-[20px] bg-white px-6 py-14 sm:px-14">
          <p className="font-display text-[120px] leading-none font-medium tracking-[-0.04em] text-orange sm:text-[180px]">404</p>
          <h1 className="font-display text-[36px] font-medium tracking-[-0.02em] sm:text-[48px]">This page has gone freelance.</h1>
          <p className="max-w-[480px] text-[17px] text-muted">The link might be old, or the page has moved. Let’s get you somewhere useful.</p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <ButtonLink to="/" arrow>
              Back to home
            </ButtonLink>
            <ButtonLink to="/help" variant="light">
              Help centre
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
