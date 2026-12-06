import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import {
  ChartPieOutline18,
  ClockOutline18,
  CreditCardOutline18,
  MobileSignalOutline18,
  ReceiptOutline18,
} from "../components/icons";
import { ButtonLink, CheckItem, Container, SectionHeader, Tag, TextLink, cx } from "../components/ui";
import { Parallax, ParallaxImage, useInView } from "../lib/motion";
import { img } from "../data/site";

type Tab = {
  id: string;
  label: string;
  icon: ReactNode;
  title: string;
  body: string;
  checks: string[];
  cta: { label: string; to: string };
  photo: string;
  photoAlt: string;
  overlay: ReactNode;
};

const FloatCard = ({ children, className }: { children: ReactNode; className?: string }) => (
  <div className={cx("flex w-[290px] max-w-full flex-col gap-3 rounded-2xl bg-white p-5 shadow-[var(--shadow-float)]", className)}>
    {children}
  </div>
);

const tabs: Tab[] = [
  {
    id: "invoicing",
    label: "Invoicing",
    icon: <ReceiptOutline18 width={22} height={22} aria-hidden="true" />,
    title: "Send invoices that chase themselves",
    body: "Create a branded invoice in 30 seconds, add a payment link and let Halden send polite reminders until it’s paid. Every payment is matched to its invoice automatically.",
    checks: [
      "Auto-reminders at 3, 7 and 14 days overdue",
      "Get paid by card, Apple Pay or bank transfer",
      "Matched to your books the moment it lands",
    ],
    cta: { label: "Explore invoicing", to: "/invoicing" },
    photo: img.featureInvoicing,
    photoAlt: "Freelancer checking invoices on her phone at a home desk",
    overlay: (
      <FloatCard>
        <div className="flex items-center justify-between gap-2">
          <span className="text-[13px] text-muted">Invoice #0143</span>
          <span className="flex items-center gap-1.5 rounded-full bg-peach py-1 pr-2.5 pl-2 text-[12px] font-medium">
            <span className="size-1.5 rounded-full bg-orange" aria-hidden="true" />
            Sent · reminder on
          </span>
        </div>
        <p className="text-[16px] font-semibold">Studio Fable Ltd</p>
        <p className="font-display text-[34px] font-medium tracking-[-0.015em]">£2,400.00</p>
        <div className="h-px w-full bg-line" />
        <div className="flex justify-between gap-2 text-[13px] text-muted">
          <span>Due 14 Feb 2027</span>
          <span>Card · Apple Pay · Bank</span>
        </div>
      </FloatCard>
    ),
  },
  {
    id: "receipts",
    label: "Receipts",
    icon: <ChartPieOutline18 width={22} height={22} aria-hidden="true" />,
    title: "Snap a receipt, and it files itself",
    body: "Take a photo or forward the email — Halden reads the total, matches it to the card payment and tags it for Self Assessment. Your accountant gets a clean export.",
    checks: ["Matched to card payments in seconds", "Categorised for HMRC automatically", "Export to Xero, FreeAgent or CSV"],
    cta: { label: "See how receipts work", to: "/business-account" },
    photo: img.journalReceipts,
    photoAlt: "Receipts, a calculator and coffee on a desk",
    overlay: (
      <FloatCard>
        <div className="flex items-center justify-between">
          <span className="text-[13px] text-muted">Receipt matched</span>
          <Tag>Office costs</Tag>
        </div>
        <p className="text-[16px] font-semibold">Northloop Coffee</p>
        <p className="font-display text-[34px] font-medium tracking-[-0.015em]">£14.80</p>
        <div className="h-px w-full bg-line" />
        <div className="flex justify-between text-[13px] text-muted">
          <span>Card •••• 4021</span>
          <span>VAT £2.47</span>
        </div>
      </FloatCard>
    ),
  },
  {
    id: "cards",
    label: "Cards",
    icon: <CreditCardOutline18 width={22} height={22} aria-hidden="true" />,
    title: "Cards with limits you set from your pocket",
    body: "A metal debit card plus unlimited virtual cards for subscriptions. Freeze, unfreeze and set spend limits in one tap — no calls, no hold music.",
    checks: ["No fees on spending abroad", "Virtual cards in Apple Pay & Google Pay", "Instant freeze and spend notifications"],
    cta: { label: "Explore the account", to: "/business-account" },
    photo: img.securityCard,
    photoAlt: "Halden metal card on dark slate",
    overlay: (
      <FloatCard>
        <div className="flex items-center justify-between">
          <span className="text-[13px] text-muted">Monthly limit</span>
          <Tag tone="cream">Card •••• 4021</Tag>
        </div>
        <p className="font-display text-[34px] font-medium tracking-[-0.015em]">£640 / £1,000</p>
        <div className="h-2 w-full overflow-hidden rounded-full bg-cream">
          <div className="h-full w-[64%] rounded-full bg-orange" />
        </div>
        <span className="text-[13px] text-muted">Resets on 1 March</span>
      </FloatCard>
    ),
  },
  {
    id: "tap",
    label: "Tap to Pay",
    icon: <MobileSignalOutline18 width={22} height={22} aria-hidden="true" />,
    title: "Take card payments on your phone",
    body: "Turn your iPhone or Android into a contactless terminal. No card reader, no monthly rental — just tap and get paid the next working day.",
    checks: ["1.2% per sale on Pro", "Contactless cards, Apple Pay & Google Pay", "Branded receipts by text or email"],
    cta: { label: "Explore Tap to Pay", to: "/tap-to-pay" },
    photo: img.whoMei,
    photoAlt: "Mei Lin arranging flowers in her Bristol shop",
    overlay: (
      <FloatCard>
        <div className="flex items-center justify-between">
          <span className="text-[13px] text-muted">Tap to Pay</span>
          <span className="flex items-center gap-1.5 text-[12px] font-medium text-ink">
            <ClockOutline18 width={14} height={14} aria-hidden="true" className="text-orange" /> 2 sec
          </span>
        </div>
        <p className="text-[16px] font-semibold">Wedding bouquet</p>
        <p className="font-display text-[34px] font-medium tracking-[-0.015em]">£85.00</p>
        <div className="h-px w-full bg-line" />
        <span className="text-[13px] text-muted">Paid with Apple Pay · lands tomorrow</span>
      </FloatCard>
    ),
  },
];

export default function Features() {
  const [active, setActive] = useState(0);
  const base = useId();
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const [panelRef, panelIn] = useInView<HTMLDivElement>();

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const dir = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!dir) return;
    e.preventDefault();
    const next = (active + dir + tabs.length) % tabs.length;
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <section className="section-y bg-white">
      <Container className="flex flex-col gap-10 lg:gap-12">
        <SectionHeader
          eyebrow="Business account"
          title="Everything a trader needs, in one business account"
          titleClass="max-w-[660px]"
          aside={
            <div className="flex max-w-[450px] flex-col gap-4">
              <p className="text-[16px] leading-[1.55] text-muted sm:text-[17px]">
                Invoices, receipts, tax and cards that all talk to each other — so your books are done before your accountant
                even asks.
              </p>
              <TextLink to="/business-account">See all features</TextLink>
            </div>
          }
        />

        <div
          role="tablist"
          aria-label="Business account features"
          onKeyDown={onKey}
          className="no-scrollbar -mx-5 flex gap-1 overflow-x-auto px-5 sm:mx-0 sm:w-fit sm:rounded-full sm:bg-cream sm:p-1"
        >
          {tabs.map((t, i) => (
            <button
              key={t.id}
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
              id={`${base}-tab-${t.id}`}
              role="tab"
              type="button"
              aria-selected={active === i}
              aria-controls={`${base}-panel`}
              tabIndex={active === i ? 0 : -1}
              onClick={() => setActive(i)}
              className={cx(
                "shrink-0 rounded-full px-[18px] py-2.5 text-[14px] font-medium whitespace-nowrap transition-colors duration-300",
                active === i ? "bg-ink text-white" : "bg-cream text-ink hover:bg-line sm:bg-transparent",
              )}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div
          ref={panelRef}
          id={`${base}-panel`}
          role="tabpanel"
          aria-labelledby={`${base}-tab-${tabs[active].id}`}
          data-reveal={panelIn ? "in" : ""}
          className="relative grid overflow-hidden rounded-[20px] bg-cream lg:h-[580px] lg:grid-cols-[minmax(0,620px)_1fr] xl:grid-cols-[680px_1fr]"
        >
          {tabs.map((t, i) => (
            <div
              key={t.id}
              inert={active !== i}
              className="contents"
            >
              <ParallaxImage
                src={t.photo}
                alt={t.photoAlt}
                speed={0.1}
                className={cx(
                  "col-start-1 row-start-1 flex h-[420px] items-end justify-end p-5 transition-opacity duration-700 sm:h-[520px] sm:p-8 lg:h-full",
                  active === i ? "z-10 opacity-100" : "pointer-events-none opacity-0",
                )}
              >
                <Parallax speed={0.25} className="relative">
                  {t.overlay}
                </Parallax>
              </ParallaxImage>
              <div
                className={cx(
                  "col-start-1 row-start-2 flex flex-col justify-center gap-6 p-6 transition-[opacity,transform] duration-700 ease-[var(--ease-out-soft)] sm:p-10 lg:col-start-2 lg:row-start-1 lg:p-14",
                  active === i ? "z-10 translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0",
                )}
              >
                <span className="flex size-12 items-center justify-center rounded-full bg-white">{t.icon}</span>
                <h3 className="font-display max-w-[440px] text-[30px] leading-[1.1] font-medium tracking-[-0.015em] lg:text-[36px]">
                  {t.title}
                </h3>
                <p className="max-w-[440px] text-[16px] leading-[1.55] text-muted sm:text-[17px]">{t.body}</p>
                <ul className="flex flex-col gap-3">
                  {t.checks.map((c) => (
                    <CheckItem key={c}>{c}</CheckItem>
                  ))}
                </ul>
                <div className="pt-2">
                  <ButtonLink to={t.cta.to} arrow>
                    {t.cta.label}
                  </ButtonLink>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
