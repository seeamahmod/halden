import { useState } from "react";
import { CheckOutline18, MinusOutline18 } from "../components/icons";
import { Container, Eyebrow, cx } from "../components/ui";
import { Reveal } from "../lib/motion";
import { planComparison, plans } from "../data/site";
import { usePageMeta } from "../lib/meta";
import { BillingToggle, Cta, Faq, PlanRows, planPrice } from "../sections/Closing";

function Cell({ v }: { v: string | boolean }) {
  if (v === true) return <CheckOutline18 aria-label="Included" className="text-orange" />;
  if (v === false) return <MinusOutline18 aria-label="Not included" className="text-ghost" />;
  return <span className="text-[15px] font-medium">{v}</span>;
}

export default function Pricing() {
  usePageMeta("Pricing", "Simple pricing for UK sole traders and limited companies. Solo is free, Pro is £9/month and Company is £24/month.");
  const [annual, setAnnual] = useState(false);
  return (
    <>
      <section className="bg-cream pt-6 pb-[72px] md:pb-24 lg:pt-12 lg:pb-[120px]">
        <Container className="flex flex-col gap-10 lg:gap-12">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="flex flex-col gap-5" style={{ animation: "fade-up 1s var(--ease-out-soft) both" }}>
              <Eyebrow>Pricing</Eyebrow>
              <h1 className="font-display max-w-[760px] text-[42px] leading-[1.02] font-medium tracking-[-0.035em] sm:text-[56px] xl:text-[68px]">
                Simple pricing. <span className="text-orange">No surprises.</span>
              </h1>
              <p className="max-w-[560px] text-[16px] leading-[1.55] text-muted sm:text-[17px]">
                Start free on Solo, upgrade when your business grows. Every plan includes a UK business account, FSCS protection and
                real humans in Manchester.
              </p>
            </div>
            <div className="flex flex-col gap-3 lg:items-end">
              <BillingToggle annual={annual} onChange={setAnnual} />
              <p className="text-[13px] text-muted">{annual ? "Billed yearly · prices exclude VAT" : "Prices exclude VAT · cancel any time"}</p>
            </div>
          </div>
          <div className="rounded-[24px] bg-white p-2 sm:p-3">
            <PlanRows annual={annual} />
          </div>
        </Container>
      </section>

      <section className="section-y bg-white">
        <Container className="flex flex-col gap-10">
          <Reveal className="flex flex-col gap-5">
            <Eyebrow>Compare plans</Eyebrow>
            <h2 className="h-section max-w-[680px]">Every feature, side by side</h2>
          </Reveal>
          <Reveal className="no-scrollbar -mx-5 overflow-x-auto px-5 sm:mx-0 sm:px-0">
            <table className="w-full min-w-[640px] border-collapse text-left">
              <caption className="sr-only">Plan comparison</caption>
              <thead>
                <tr>
                  <th scope="col" className="w-[40%] pb-6 text-[14px] font-medium text-muted">
                    Feature
                  </th>
                  {plans.map((p) => (
                    <th key={p.id} scope="col" className="pb-6">
                      <span className={cx("font-display text-[24px] font-medium", p.highlight && "text-orange")}>{p.name}</span>
                      <span className="block text-[14px] font-normal text-muted">{planPrice(p.monthly, annual)}/month</span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {planComparison.map((row) => (
                  <tr key={row.feature} className="border-t border-line transition-colors hover:bg-cream/60">
                    <th scope="row" className="py-4 pr-4 text-[15px] font-normal">
                      {row.feature}
                    </th>
                    <td className="py-4">
                      <Cell v={row.solo} />
                    </td>
                    <td className="py-4">
                      <Cell v={row.pro} />
                    </td>
                    <td className="py-4">
                      <Cell v={row.company} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Reveal>
        </Container>
      </section>
      <Faq />
      <Cta />
    </>
  );
}
