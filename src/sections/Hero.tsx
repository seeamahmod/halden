import { Link } from "react-router-dom";
import { ArrowRightOutline18, CheckOutline18, CreditCardContactlessOutline18, ShieldCheckOutline18 } from "../components/icons";
import { AvatarStack, ButtonLink, Container } from "../components/ui";
import { CountUp, Parallax, ParallaxImage } from "../lib/motion";
import { img } from "../data/site";

const enter = (delay: number) => ({
  animation: `fade-up 1s var(--ease-out-soft) ${delay}ms both`,
});

export default function Hero() {
  return (
    <section className="bg-cream pt-2 pb-[72px] md:pb-24 lg:pt-4 lg:pb-[120px]">
      <Container className="flex flex-col gap-4">
        {/* Bento — Row 1 */}
        <div className="flex flex-col gap-4 lg:min-h-[620px] lg:flex-row">
          <div className="flex flex-1 flex-col justify-between gap-12 rounded-[20px] bg-white px-6 py-8 sm:px-10 sm:py-11 lg:px-14 lg:py-[52px]">
            <div className="flex flex-col gap-[26px]">
              <Link
                to="/tax-pots"
                style={enter(0)}
                className="group inline-flex w-fit max-w-full items-center gap-2.5 rounded-full bg-cream py-[5px] pr-3.5 pl-[5px] transition-colors hover:bg-line/70"
              >
                <span className="shrink-0 rounded-full bg-orange px-2.5 py-1 text-[12px] font-semibold text-white">New</span>
                <span className="truncate text-[13px] font-medium sm:text-[14px]">Tax pots now set aside VAT automatically</span>
                <ArrowRightOutline18 width={16} height={16} aria-hidden="true" className="shrink-0 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <h1
                style={enter(90)}
                className="font-display max-w-[700px] text-[44px] leading-none font-medium tracking-[-0.035em] sm:text-[60px] xl:text-[76px]"
              >
                Business banking for UK freelancers, <span className="text-orange">sorted in 10 minutes.</span>
              </h1>
              <p style={enter(180)} className="max-w-[560px] text-[16px] leading-[1.55] text-muted sm:text-[17px]">
                Open a Halden business account from your phone, send invoices that get paid on time and let tax pots set aside
                what HMRC is owed — with no monthly fee on Solo.
              </p>
            </div>
            <div style={enter(270)} className="flex flex-col gap-5">
              <div className="flex flex-col gap-3 sm:flex-row">
                <ButtonLink to="/signup" arrow>
                  Open a free account
                </ButtonLink>
                <ButtonLink to="/pricing" variant="light">
                  Compare plans
                </ButtonLink>
              </div>
              <ul className="flex flex-wrap gap-x-5 gap-y-2">
                {["No monthly fee on Solo", "FSCS protected", "Open in 10 minutes"].map((t) => (
                  <li key={t} className="flex items-center gap-1.5 text-[14px] text-muted">
                    <CheckOutline18 width={16} height={16} aria-hidden="true" className="text-orange" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* [parallax 0.1] photo + [parallax 0.3] toast */}
          <ParallaxImage
            src={img.heroAmara}
            alt="Amara Okafor, freelance illustrator, smiling at her phone in her Hackney studio"
            speed={0.1}
            eager
            className="flex h-[520px] shrink-0 flex-col justify-end rounded-[20px] p-4 sm:h-[620px] sm:p-5 lg:h-auto lg:w-[440px]"
          >
            <Parallax speed={0.3} max={40} className="relative">
              <div style={enter(600)} className="flex w-full items-center gap-3 rounded-2xl bg-white py-3.5 pr-[18px] pl-3.5 shadow-[var(--shadow-float)]">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-peach text-orange">
                  <CheckOutline18 width={20} height={20} aria-hidden="true" />
                </span>
                <span className="flex min-w-0 flex-col gap-0.5">
                  <span className="truncate text-[15px] font-semibold">Invoice #0142 paid</span>
                  <span className="truncate text-[13px] text-muted">Studio Fable · just now</span>
                </span>
                <span className="font-display ml-auto text-[17px] font-semibold whitespace-nowrap sm:text-[18px]">+£2,400.00</span>
              </div>
            </Parallax>
          </ParallaxImage>
        </div>

        {/* Bento — Row 2 */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:h-[232px] lg:grid-cols-[500px_1fr_300px]">
          <div className="flex flex-col justify-between gap-6 overflow-hidden rounded-[20px] bg-white p-6 sm:flex-row sm:p-8 md:col-span-2 lg:col-span-1">
            <div className="flex flex-col gap-2">
              <p className="font-display text-[64px] leading-none font-medium tracking-[-0.03em] text-orange lg:text-[72px]">
                <CountUp value="2x" duration={1200} />
              </p>
              <p className="max-w-[220px] text-[15px] leading-[1.45] text-black/72">
                faster payments with Halden payment links and Tap to Pay on iPhone
              </p>
            </div>
            <Parallax speed={0.2} max={18} className="w-full sm:w-[206px]">
              <div className="flex h-[130px] w-full flex-col justify-between rounded-[14px] bg-peach px-[18px] py-4 transition-transform duration-500 ease-[var(--ease-out-soft)] hover:-rotate-2 sm:w-[206px]">
                <div className="flex items-center justify-between">
                  <span className="font-display text-[17px] font-semibold tracking-[-0.03em]">halden</span>
                  <CreditCardContactlessOutline18 width={18} height={18} aria-label="Contactless" />
                </div>
                <div className="flex items-end justify-between">
                  <span className="text-[14px] font-medium">•••• 4021</span>
                  <span className="text-[11px] font-semibold tracking-[0.1em]">SOLO</span>
                </div>
              </div>
            </Parallax>
          </div>

          <div className="flex flex-col justify-between gap-8 rounded-[20px] bg-white p-6 sm:p-8">
            <AvatarStack srcs={img.heroAvatars} size={44} alt="Four Halden members" />
            <div className="flex flex-col gap-1">
              <p className="font-display text-[40px] font-medium tracking-[-0.02em] lg:text-[44px]">
                <CountUp value="212,000+" />
              </p>
              <p className="max-w-[300px] text-[15px] text-muted">UK freelancers and sole traders bank with Halden</p>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-8 rounded-[20px] bg-peach p-6 sm:p-8">
            <span className="flex size-11 items-center justify-center rounded-full bg-white">
              <ShieldCheckOutline18 width={22} height={22} aria-hidden="true" />
            </span>
            <div className="flex flex-col gap-1.5">
              <p className="font-display max-w-[236px] text-[22px] leading-[1.15] font-semibold tracking-[-0.01em]">
                FSCS protected up to £85,000
              </p>
              <p className="max-w-[236px] text-[14px] leading-[1.45] text-muted">
                Deposits held with our UK partner, Thamesbridge Bank plc.
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
