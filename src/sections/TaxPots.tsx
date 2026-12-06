import { ChartPieOutline18, ClockOutline18 } from "../components/icons";
import { ButtonLink, Container, Eyebrow } from "../components/ui";
import { CountUp, Parallax, Reveal, useInView } from "../lib/motion";

const statRows = [
  { value: "20%", text: "of every payment saved for Income Tax & NI — you choose the rate" },
  { value: "31 Jan", text: "Self Assessment reminders and a pre-filled tax summary" },
  { value: "£0", text: "extra for a separate VAT pot on any plan" },
];

const topUps = [
  { mono: "SF", name: "Studio Fable Ltd", of: "20% of £2,400.00", amount: "+£480.00" },
  { mono: "NL", name: "Northloop Coffee", of: "20% of £1,320.00", amount: "+£264.00" },
  { mono: "PM", name: "Pressing Matters", of: "20% of £750.00", amount: "+£150.00" },
];

export function TaxPotCard() {
  const [barRef, barIn] = useInView<HTMLDivElement>();
  return (
    <div className="flex w-full max-w-[460px] flex-col gap-[18px] rounded-[20px] bg-white p-5 shadow-[var(--shadow-float)] sm:p-7">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <span className="flex size-8 items-center justify-center rounded-full bg-peach text-orange">
            <ChartPieOutline18 width={15} height={15} aria-hidden="true" />
          </span>
          <span className="text-[15px] font-medium">Tax pot · 2026/27</span>
        </div>
        <span className="rounded-full bg-cream px-2.5 py-[5px] text-[12px] font-medium">Auto 20%</span>
      </div>
      <div className="flex flex-col gap-1">
        <p className="font-display text-[40px] font-medium tracking-[-0.025em] sm:text-[52px]">
          <CountUp value="£8,412.60" />
        </p>
        <p className="text-[14px] text-muted">set aside of £9,140 estimated tax bill</p>
      </div>
      {/* Progress [grow-on-scroll] */}
      <div
        ref={barRef}
        className="h-2.5 w-full overflow-hidden rounded-full bg-cream"
        role="progressbar"
        aria-valuenow={92}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Tax pot progress"
      >
        <div
          className="h-full rounded-full bg-orange transition-[width] duration-[1600ms] ease-[var(--ease-out-soft)]"
          style={{ width: barIn ? "92%" : "0%" }}
        />
      </div>
      <p className="text-[13px] font-medium text-muted">Recent top-ups</p>
      <ul className="flex flex-col gap-3.5">
        {topUps.map((t) => (
          <li key={t.mono} className="flex items-center gap-3">
            <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-cream text-[12px] font-semibold">
              {t.mono}
            </span>
            <span className="flex min-w-0 flex-col gap-0.5">
              <span className="truncate text-[14px] font-medium">{t.name}</span>
              <span className="text-[12px] text-muted">{t.of}</span>
            </span>
            <span className="ml-auto text-[14px] font-semibold">{t.amount}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function DeadlineChip() {
  return (
    <div className="flex items-center gap-2 rounded-full bg-ink py-2.5 pr-4 pl-3 shadow-[var(--shadow-float)]">
      <ClockOutline18 width={18} height={18} aria-hidden="true" className="text-orange" />
      <span className="text-[13px] font-medium whitespace-nowrap text-white">Self Assessment due in 58 days</span>
    </div>
  );
}

export default function TaxPots() {
  return (
    <section className="section-y bg-cream">
      <Container className="flex flex-col gap-12 lg:flex-row lg:items-center lg:gap-20">
        <Reveal className="flex flex-col gap-6 lg:w-[480px] lg:shrink-0">
          <Eyebrow>Tax pots</Eyebrow>
          <h2 className="h-section max-w-[480px]">Set aside tax automatically, every time you get paid</h2>
          <p className="max-w-[460px] text-[16px] leading-[1.55] text-muted sm:text-[17px]">
            Tell Halden your rate once. From then on, a slice of every payment moves into a ring-fenced tax pot — so 31 January
            stops being scary.
          </p>
          <ul className="flex flex-col pt-2">
            {statRows.map((r) => (
              <li key={r.value} className="flex items-center gap-5 border-t border-line py-[18px]">
                <span className="font-display w-[110px] shrink-0 text-[30px] font-medium tracking-[-0.01em] text-orange">
                  {r.value}
                </span>
                <span className="max-w-[330px] text-[15px] leading-[1.45]">{r.text}</span>
              </li>
            ))}
          </ul>
          <div className="pt-2">
            <ButtonLink to="/tax-pots" variant="light" arrow>
              How tax pots work
            </ButtonLink>
          </div>
        </Reveal>

        <Reveal delay={120} className="relative flex h-[560px] flex-1 items-center justify-center overflow-hidden rounded-[20px] bg-peach px-4 sm:h-[640px]">
          {/* [parallax 0] card stays put; [parallax 0.35] chip floats */}
          <TaxPotCard />
          <Parallax speed={0.35} className="absolute top-6 right-4 sm:top-14 sm:right-7">
            <DeadlineChip />
          </Parallax>
        </Reveal>
      </Container>
    </section>
  );
}
