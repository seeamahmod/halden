import { useMemo, useRef, useState, type FormEvent, type ReactNode } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { CheckOutline18, LockOutline18, ShieldCheckOutline18 } from "../components/icons";
import { Field, Honeypot } from "../components/Field";
import { Button, Container, Eyebrow, cx } from "../components/ui";
import { ParallaxImage } from "../lib/motion";
import { img, plans } from "../data/site";
import { usePageMeta } from "../lib/meta";
import { checkPassword, createSubmitThrottle, isValidEmail, isValidUkMobile, sanitizeText } from "../lib/security";

function AuthShell({ children, side }: { children: ReactNode; side: ReactNode }) {
  return (
    <section className="bg-cream pt-2 pb-[72px] md:pb-24 lg:pt-4 lg:pb-[120px]">
      <Container className="flex flex-col gap-4 lg:min-h-[720px] lg:flex-row">
        <div
          className="flex flex-1 flex-col justify-center rounded-[20px] bg-white px-6 py-10 sm:px-12 lg:px-16"
          style={{ animation: "fade-up 1s var(--ease-out-soft) both" }}
        >
          <div className="mx-auto w-full max-w-[460px]">{children}</div>
        </div>
        {side}
      </Container>
    </section>
  );
}

function SidePhoto() {
  return (
    <ParallaxImage
      src={img.heroAmara}
      alt="Amara Okafor checking her Halden account in her studio"
      speed={0.1}
      eager
      className="hidden shrink-0 flex-col justify-end rounded-[20px] p-5 lg:flex lg:w-[480px]"
    >
      <div className="relative flex flex-col gap-3 rounded-2xl bg-white p-5 shadow-[var(--shadow-float)]">
        {["Encrypted end to end", "FSCS protected up to £85,000", "Face ID on every login"].map((t) => (
          <p key={t} className="flex items-center gap-2.5 text-[14px] font-medium">
            <ShieldCheckOutline18 width={18} height={18} aria-hidden="true" className="text-orange" />
            {t}
          </p>
        ))}
      </div>
    </ParallaxImage>
  );
}

/**
 * NOTE: There is no backend in this project. Credentials are validated in the browser
 * and never stored, logged or sent anywhere. Wire submit handlers to an HTTPS API with
 * server-side validation, CSRF protection and rate limiting before going live.
 */

export function Login() {
  usePageMeta("Log in", "Log in to your Halden business account.");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [trap, setTrap] = useState("");
  const [errors, setErrors] = useState<{ email?: string; password?: string; form?: string }>({});
  const [busy, setBusy] = useState(false);
  const throttle = useRef(createSubmitThrottle(5, 60_000)).current;

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (trap) return;
    if (!throttle()) {
      setErrors({ form: "Too many attempts. Please wait a minute and try again." });
      return;
    }
    const cleanEmail = sanitizeText(email, 254).toLowerCase();
    const next: typeof errors = {};
    if (!isValidEmail(cleanEmail)) next.email = "Enter the email you signed up with.";
    if (!password || password.length > 128) next.password = "Enter your password.";
    setErrors(next);
    if (Object.keys(next).length) return;
    setBusy(true);
    // No backend yet: clear the password from memory and point people to the app.
    // When wired up, keep responses generic so they never reveal whether an account exists.
    window.setTimeout(() => {
      setBusy(false);
      setPassword("");
      setErrors({ form: "Web log in isn’t available yet — please log in from the Halden app." });
    }, 500);
  };

  return (
    <AuthShell side={<SidePhoto />}>
      <form onSubmit={submit} noValidate className="relative flex flex-col gap-6">
        <div className="flex flex-col gap-4">
          <Eyebrow>Welcome back</Eyebrow>
          <h1 className="font-display text-[40px] leading-[1.04] font-medium tracking-[-0.03em] sm:text-[48px]">Log in to Halden</h1>
        </div>
        <Field
          label="Email"
          type="email"
          name="email"
          autoComplete="username"
          inputMode="email"
          maxLength={254}
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={errors.email}
        />
        <Field
          label="Password"
          type="password"
          name="password"
          autoComplete="current-password"
          maxLength={128}
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          error={errors.password}
        />
        <Honeypot value={trap} onChange={setTrap} />
        <Button type="submit" disabled={busy} arrow className="w-full">
          {busy ? "Checking…" : "Log in"}
        </Button>
        <p role="status" aria-live="polite" className="min-h-5 text-[14px] text-muted">
          {errors.form}
        </p>
        <p className="flex items-center gap-2 text-[13px] text-muted">
          <LockOutline18 width={16} height={16} aria-hidden="true" /> We’ll never ask for your password by phone or email.
        </p>
        <p className="text-[15px]">
          New to Halden?{" "}
          <Link to="/signup" className="link-underline font-semibold text-orange">
            Open a free account
          </Link>
        </p>
      </form>
    </AuthShell>
  );
}

export function Signup() {
  usePageMeta("Open a free account", "Open a Halden business account in about 10 minutes.");
  const [params] = useSearchParams();
  const initialPlan = plans.some((p) => p.id === params.get("plan")) ? (params.get("plan") as string) : "solo";
  const [form, setForm] = useState({ name: "", email: "", mobile: "", password: "", type: "sole", plan: initialPlan, terms: false });
  const [trap, setTrap] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);
  const throttle = useRef(createSubmitThrottle(4, 60_000)).current;
  const pw = useMemo(() => checkPassword(form.password), [form.password]);
  const set = (k: keyof typeof form) => (v: string | boolean) => setForm((f) => ({ ...f, [k]: v }));

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (trap) return;
    if (!throttle()) {
      setErrors({ form: "Too many attempts. Please wait a minute and try again." });
      return;
    }
    const name = sanitizeText(form.name, 80);
    const email = sanitizeText(form.email, 254).toLowerCase();
    const next: Record<string, string> = {};
    if (name.length < 2 || !/^[\p{L}' .-]+$/u.test(name)) next.name = "Enter your full name as it appears on your ID.";
    if (!isValidEmail(email)) next.email = "Enter a valid email address.";
    if (!isValidUkMobile(form.mobile)) next.mobile = "Enter a UK mobile number, like 07700 900123.";
    if (!pw.ok) next.password = "Your password doesn’t meet all the rules yet.";
    if (!form.terms) next.terms = "Please accept the terms to continue.";
    setErrors(next);
    if (Object.keys(next).length) return;
    setForm((f) => ({ ...f, password: "" }));
    setDone(true);
  };

  if (done) {
    return (
      <AuthShell side={<SidePhoto />}>
        <div className="flex flex-col gap-6" role="status">
          <span className="flex size-14 items-center justify-center rounded-full bg-peach text-orange">
            <CheckOutline18 width={26} height={26} aria-hidden="true" />
          </span>
          <h1 className="font-display text-[40px] leading-[1.04] font-medium tracking-[-0.03em]">You’re nearly there</h1>
          <p className="text-[17px] leading-[1.55] text-muted">
            Download the Halden app to verify your ID with a quick selfie. It takes about 10 minutes and your virtual card is ready
            the moment you’re approved.
          </p>
          <Link to="/" className="link-underline w-fit text-[15px] font-semibold">
            Back to home
          </Link>
        </div>
      </AuthShell>
    );
  }

  return (
    <AuthShell side={<SidePhoto />}>
      <form onSubmit={submit} noValidate className="relative flex flex-col gap-5">
        <div className="flex flex-col gap-4">
          <Eyebrow>Open an account</Eyebrow>
          <h1 className="font-display text-[40px] leading-[1.04] font-medium tracking-[-0.03em] sm:text-[48px]">Start banking with Halden</h1>
          <p className="text-[16px] text-muted">About 10 minutes. No paperwork, no branch visits.</p>
        </div>

        <fieldset className="flex flex-col gap-2">
          <legend className="mb-2 text-[14px] font-medium">Business type</legend>
          <div className="grid grid-cols-2 gap-2">
            {[
              { v: "sole", label: "Sole trader" },
              { v: "ltd", label: "Limited company" },
            ].map((o) => (
              <label
                key={o.v}
                className={cx(
                  "flex h-[52px] cursor-pointer items-center justify-center rounded-2xl border text-[15px] font-medium transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-orange",
                  form.type === o.v ? "border-ink bg-ink text-white" : "border-line bg-white hover:border-ink/30",
                )}
              >
                <input type="radio" name="type" value={o.v} checked={form.type === o.v} onChange={() => set("type")(o.v)} className="sr-only" />
                {o.label}
              </label>
            ))}
          </div>
        </fieldset>

        <div className="flex flex-col gap-2">
          <label htmlFor="plan" className="text-[14px] font-medium">
            Plan
          </label>
          <select
            id="plan"
            value={form.plan}
            onChange={(e) => set("plan")(e.target.value)}
            className="h-[52px] w-full rounded-2xl border border-line bg-white px-[18px] text-[16px] outline-none focus:border-ink"
          >
            {plans.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name} — £{p.monthly}/month
              </option>
            ))}
          </select>
        </div>

        <Field label="Full name" name="name" autoComplete="name" maxLength={80} value={form.name} onChange={(e) => set("name")(e.target.value)} error={errors.name} />
        <Field label="Email" type="email" name="email" autoComplete="email" inputMode="email" maxLength={254} value={form.email} onChange={(e) => set("email")(e.target.value)} error={errors.email} />
        <Field label="UK mobile" type="tel" name="mobile" autoComplete="tel" inputMode="tel" maxLength={20} value={form.mobile} onChange={(e) => set("mobile")(e.target.value)} error={errors.mobile} />
        <Field
          label="Create a password"
          type="password"
          name="new-password"
          autoComplete="new-password"
          maxLength={128}
          value={form.password}
          onChange={(e) => set("password")(e.target.value)}
          error={errors.password}
        />
        <ul className="grid grid-cols-1 gap-1.5 sm:grid-cols-2" aria-label="Password rules">
          {pw.rules.map((r) => (
            <li key={r.label} className={cx("flex items-center gap-1.5 text-[13px] transition-colors", r.pass ? "text-ink" : "text-muted")}>
              <CheckOutline18 width={14} height={14} aria-hidden="true" className={r.pass ? "text-orange" : "text-ghost"} />
              {r.label}
              <span className="sr-only">{r.pass ? "(met)" : "(not met)"}</span>
            </li>
          ))}
        </ul>

        <label className="flex items-start gap-3 text-[14px] leading-[1.5] text-muted">
          <input type="checkbox" checked={form.terms} onChange={(e) => set("terms")(e.target.checked)} className="mt-0.5 size-[18px] shrink-0 accent-[#ff5b24]" />
          <span>
            I agree to the{" "}
            <Link to="/legal/terms" className="font-medium text-ink underline">
              Terms
            </Link>{" "}
            and have read the{" "}
            <Link to="/legal/privacy" className="font-medium text-ink underline">
              Privacy notice
            </Link>
            .
          </span>
        </label>
        {errors.terms && <p className="-mt-3 text-[13px] text-orange">{errors.terms}</p>}

        <Honeypot value={trap} onChange={setTrap} />
        <Button type="submit" arrow className="w-full">
          Open my account
        </Button>
        <p role="status" aria-live="polite" className="min-h-5 text-[14px] text-orange">
          {errors.form}
        </p>
        <p className="text-[15px]">
          Already with Halden?{" "}
          <Link to="/login" className="link-underline font-semibold text-orange">
            Log in
          </Link>
        </p>
      </form>
    </AuthShell>
  );
}
