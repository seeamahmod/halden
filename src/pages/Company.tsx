import { useRef, useState, type FormEvent } from "react";
import {
  ArrowUpRightOutline18,
  ChatBubbleContentOutline18,
  EnvelopeOutline18,
  HeadsetOutline18,
  MapPinOutline18,
} from "../components/icons";
import PageHero from "../components/PageHero";
import { Field, Honeypot, TextArea } from "../components/Field";
import { Button, ButtonLink, Container, Eyebrow, SectionHeader, Tag } from "../components/ui";
import { Reveal } from "../lib/motion";
import { img, jobs, pressItems } from "../data/site";
import { usePageMeta } from "../lib/meta";
import { createSubmitThrottle, isValidEmail, sanitizeMultiline, sanitizeText } from "../lib/security";
import { Cta, Faq, Journal } from "../sections/Closing";
import { Numbers, Security as SecuritySection, WhoItsFor } from "../sections/Proof";
import { PressStrip, Statement } from "../sections/Story";

export function About() {
  usePageMeta("About Halden", "We’re building the business account we wished we’d had when we went freelance.");
  const values = [
    { t: "Admin should be invisible", b: "Every feature we ship has to remove a job from a freelancer’s week, not add one." },
    { t: "Plain English, always", b: "No jargon, no small print surprises. If we can’t explain it simply, we don’t ship it." },
    { t: "Humans on the other end", b: "Our support team sits in Manchester and answers in minutes, seven days a week." },
  ];
  return (
    <>
      <PageHero
        eyebrow="About Halden"
        title="Built by freelancers,"
        accent="for freelancers."
        intro={<p>We started Halden in 2022 after one too many January tax panics. Today more than 212,000 UK freelancers and sole traders run their business money with us.</p>}
        img={img.storyTom}
        imgAlt="Tom Hardcastle, a Halden member, in his joinery workshop"
        actions={<ButtonLink to="/careers" arrow>Join the team</ButtonLink>}
      />
      <Statement />
      <section className="section-y bg-white">
        <Container className="flex flex-col gap-10 lg:gap-12">
          <SectionHeader eyebrow="What we believe" title="Three rules we build by" />
          <ol className="grid gap-4 md:grid-cols-3">
            {values.map((v, i) => (
              <Reveal as="li" key={v.t} delay={i * 90} className="flex flex-col gap-4 rounded-[20px] bg-cream p-8">
                <span className="font-display text-[48px] leading-none font-medium text-orange">0{i + 1}</span>
                <h3 className="font-display text-[24px] font-semibold tracking-[-0.01em]">{v.t}</h3>
                <p className="text-[15px] leading-[1.55] text-muted">{v.b}</p>
              </Reveal>
            ))}
          </ol>
        </Container>
      </section>
      <Numbers />
      <WhoItsFor />
      <Cta />
    </>
  );
}

export function Careers() {
  usePageMeta("Careers", "Help us make the money side of freelancing effortless. Open roles at Halden.");
  return (
    <>
      <PageHero
        eyebrow="Careers"
        title="Do the best work of your career,"
        accent="for people doing theirs."
        intro={<p>We’re a team of 140 across Manchester and London, plus remote folks across the UK. Hybrid by default, four-day weeks in August, and a £1,000 yearly learning budget.</p>}
        img={img.journalKofi}
        imgAlt="Kofi Adeyemi working on a laptop in a Manchester café"
      />
      <section className="section-y bg-white">
        <Container className="flex flex-col gap-10 lg:gap-12">
          <SectionHeader eyebrow="Open roles" title={`${jobs.length} roles open right now`} />
          <ul className="flex flex-col">
            {jobs.map((j, i) => (
              <Reveal as="li" key={j.title} delay={i * 60}>
                <a
                  href={`mailto:careers@halden.example?subject=${encodeURIComponent(j.title)}`}
                  className="group flex flex-col gap-3 border-t border-line py-7 transition-colors hover:bg-cream/60 sm:flex-row sm:items-center sm:gap-8 sm:px-4"
                >
                  <span className="font-display flex-1 text-[24px] font-medium tracking-[-0.01em] lg:text-[28px]">{j.title}</span>
                  <Tag tone="cream">{j.team}</Tag>
                  <span className="text-[15px] text-muted sm:w-[240px]">{j.place}</span>
                  <ArrowUpRightOutline18 aria-hidden="true" className="hidden transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 sm:block" />
                </a>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>
      <Cta />
    </>
  );
}

export function Press() {
  usePageMeta("Press", "Halden in the news, plus brand assets and press contacts.");
  return (
    <>
      <PageHero
        eyebrow="Press"
        title="Halden"
        accent="in the news."
        intro={<p>For interviews, data requests and brand assets, email press@halden.example — we reply within one working day.</p>}
        img={img.ctaStudio}
        imgAlt="Sunlit creative studio"
      />
      <PressStrip />
      <section className="section-y bg-white">
        <Container className="grid gap-4 md:grid-cols-2">
          {pressItems.map((p, i) => (
            <Reveal key={p.title} delay={(i % 2) * 90} className="flex h-full flex-col gap-6 rounded-[20px] bg-cream p-8">
              <div className="flex items-center justify-between">
                <span className="font-display text-[20px] font-semibold text-ink/70">{p.outlet}</span>
                <span className="text-[13px] text-muted">{p.date}</span>
              </div>
              <p className="font-display text-[26px] leading-[1.2] font-medium tracking-[-0.01em]">“{p.title}”</p>
            </Reveal>
          ))}
        </Container>
      </section>
      <Numbers />
      <Cta />
    </>
  );
}

export function SecurityPage() {
  usePageMeta("Security", "How Halden keeps your business money and data safe.");
  const practices = [
    { t: "Encryption everywhere", b: "TLS 1.3 in transit and AES-256 at rest. Card numbers are tokenised and never stored on your phone." },
    { t: "Strong customer authentication", b: "Face ID, Touch ID or a passcode for every login, plus 3D Secure on online card payments." },
    { t: "Fraud monitoring 24/7", b: "Machine-learning models and a human team review unusual activity around the clock." },
    { t: "Independent testing", b: "Annual penetration tests by CREST-accredited partners and a public bug bounty programme." },
    { t: "Confirmation of Payee", b: "We check the name on every new payee, so you know your money is going to the right place." },
    { t: "Your data, your control", b: "We never sell your data. Download or delete it any time from the app, in line with UK GDPR." },
  ];
  return (
    <>
      <PageHero
        eyebrow="Security"
        title="Bank-grade security"
        accent="for your business money."
        intro={<p>Your balance sits with a UK-authorised bank, every payment is verified and you can lock things down from your pocket in a second.</p>}
        img={img.securityCard}
        imgAlt="Halden metal card on dark slate"
      />
      <SecuritySection withCta={false} />
      <section className="section-y bg-white">
        <Container className="flex flex-col gap-10 lg:gap-12">
          <SectionHeader eyebrow="Our practices" title="What happens behind the scenes" />
          <ul className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {practices.map((p, i) => (
              <Reveal as="li" key={p.t} delay={(i % 3) * 80} className="flex flex-col gap-2.5 border-t border-line pt-6">
                <h3 className="text-[18px] font-semibold">{p.t}</h3>
                <p className="text-[15px] leading-[1.6] text-muted">{p.b}</p>
              </Reveal>
            ))}
          </ul>
          <Reveal className="flex flex-col gap-4 rounded-[20px] bg-peach p-7 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-[640px] text-[16px] leading-[1.55]">
              <strong className="font-semibold">Think you’ve spotted a scam?</strong> Halden will never ask you to move money to a
              “safe account” or share a one-time code. Freeze your card in the app and contact us straight away.
            </p>
            <ButtonLink to="/contact" arrow>
              Report fraud
            </ButtonLink>
          </Reveal>
        </Container>
      </section>
      <Faq />
      <Cta />
    </>
  );
}

export function Contact() {
  usePageMeta("Contact", "Talk to Halden’s Manchester-based team, 8am–10pm, 7 days a week.");
  const [form, setForm] = useState({ name: "", email: "", topic: "Opening an account", message: "" });
  const [trap, setTrap] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);
  const throttle = useRef(createSubmitThrottle(3, 60_000)).current;

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (trap) return;
    if (!throttle()) {
      setErrors({ form: "You’ve sent a few messages already — please wait a minute." });
      return;
    }
    const clean = {
      name: sanitizeText(form.name, 80),
      email: sanitizeText(form.email, 254).toLowerCase(),
      message: sanitizeMultiline(form.message, 2000),
    };
    const next: Record<string, string> = {};
    if (clean.name.length < 2) next.name = "Please tell us your name.";
    if (!isValidEmail(clean.email)) next.email = "Enter a valid email so we can reply.";
    if (clean.message.length < 10) next.message = "Tell us a little more (at least 10 characters).";
    setErrors(next);
    if (Object.keys(next).length) return;
    // No backend yet: this is where the sanitised payload would be POSTed to an API.
    setSent(true);
  };

  const channels = [
    { Icon: ChatBubbleContentOutline18, t: "In-app chat", b: "Fastest — median reply under 4 minutes" },
    { Icon: HeadsetOutline18, t: "0161 496 0000", b: "8am–10pm, 7 days a week" },
    { Icon: EnvelopeOutline18, t: "hello@halden.example", b: "We reply within one working day" },
    { Icon: MapPinOutline18, t: "Halden HQ", b: "1 Ancoats Yard, Manchester M4 6DE" },
  ];

  return (
    <>
      <section className="bg-cream pt-2 pb-[72px] md:pb-24 lg:pt-4 lg:pb-[120px]">
        <Container className="flex flex-col gap-4 lg:flex-row">
          <div className="flex flex-col gap-8 rounded-[20px] bg-white px-6 py-10 sm:px-10 lg:w-[480px] lg:shrink-0 lg:px-12 lg:py-14">
            <div className="flex flex-col gap-5" style={{ animation: "fade-up 1s var(--ease-out-soft) both" }}>
              <Eyebrow>Contact</Eyebrow>
              <h1 className="font-display text-[42px] leading-[1.02] font-medium tracking-[-0.035em] sm:text-[56px]">
                Talk to a <span className="text-orange">real person.</span>
              </h1>
              <p className="text-[16px] leading-[1.55] text-muted sm:text-[17px]">Our support team is based in Manchester and here 7 days a week.</p>
            </div>
            <ul className="flex flex-col gap-5">
              {channels.map(({ Icon, t, b }) => (
                <li key={t} className="flex items-center gap-3.5">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-cream">
                    <Icon width={20} height={20} aria-hidden="true" />
                  </span>
                  <span className="flex flex-col gap-0.5">
                    <span className="text-[15px] font-semibold">{t}</span>
                    <span className="text-[13px] text-muted">{b}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex-1 rounded-[20px] bg-white px-6 py-10 sm:px-10 lg:px-14 lg:py-14">
            {sent ? (
              <div role="status" className="flex h-full flex-col justify-center gap-5">
                <h2 className="font-display text-[36px] font-medium tracking-[-0.02em]">Thanks, {sanitizeText(form.name, 40).split(" ")[0]}.</h2>
                <p className="max-w-[480px] text-[17px] leading-[1.55] text-muted">
                  We’ve got your message and will reply to {sanitizeText(form.email, 254)} within one working day.
                </p>
                <ButtonLink to="/help" variant="light" className="w-fit">
                  Browse the help centre
                </ButtonLink>
              </div>
            ) : (
              <form onSubmit={submit} noValidate className="relative grid gap-5 sm:grid-cols-2">
                <Field label="Your name" name="name" autoComplete="name" maxLength={80} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} error={errors.name} />
                <Field label="Email" type="email" name="email" autoComplete="email" maxLength={254} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} error={errors.email} />
                <div className="flex flex-col gap-2 sm:col-span-2">
                  <label htmlFor="topic" className="text-[14px] font-medium">
                    Topic
                  </label>
                  <select
                    id="topic"
                    value={form.topic}
                    onChange={(e) => setForm({ ...form, topic: e.target.value })}
                    className="h-[52px] rounded-2xl border border-line bg-white px-[18px] text-[16px] outline-none focus:border-ink"
                  >
                    {["Opening an account", "Invoicing", "Tax pots", "Cards & payments", "Report fraud", "Press", "Something else"].map((t) => (
                      <option key={t}>{t}</option>
                    ))}
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <TextArea label="Message" name="message" maxLength={2000} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} error={errors.message} />
                </div>
                <p className="text-[13px] text-muted sm:col-span-2">
                  Never include card numbers, passwords or one-time codes in a message.
                </p>
                <Honeypot value={trap} onChange={setTrap} />
                <div className="flex flex-col gap-3 sm:col-span-2">
                  <Button type="submit" arrow className="w-full sm:w-fit">
                    Send message
                  </Button>
                  <p role="status" className="min-h-5 text-[14px] text-orange">
                    {errors.form}
                  </p>
                </div>
              </form>
            )}
          </div>
        </Container>
      </section>
      <Faq />
      <Journal />
    </>
  );
}
