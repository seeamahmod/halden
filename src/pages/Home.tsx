import Hero from "../sections/Hero";
import { PressStrip, Statement } from "../sections/Story";
import Features from "../sections/Features";
import TaxPots from "../sections/TaxPots";
import { Numbers, Security, WhoItsFor } from "../sections/Proof";
import { Cta, Faq, Journal, MemberStories, Pricing } from "../sections/Closing";
import { usePageMeta } from "../lib/meta";

export default function Home() {
  usePageMeta("Business banking for UK freelancers", "Open a Halden business account in 10 minutes — invoices that chase themselves, automatic tax pots and no monthly fee on Solo.");
  return (
    <>
      <Hero />
      <PressStrip />
      <Statement />
      <Features />
      <TaxPots />
      <WhoItsFor />
      <Numbers />
      <Security />
      <Pricing />
      <MemberStories />
      <Faq />
      <Journal />
      <Cta />
    </>
  );
}
