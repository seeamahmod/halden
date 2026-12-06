import { useEffect, useLayoutEffect, useRef, useState, type FormEvent } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { ButtonLink, Container, Logo, cx } from "./ui";
import { InstagramGlyph32, LinkedinGlyph32, MenuOutline18, XmarkOutline18, XTwitterGlyph32 } from "./icons";
import { footerColumns, legalLinks, mainNav } from "../data/site";
import { onScrollFrame, prefersReducedMotion, useLenis } from "../lib/motion";
import { isValidEmail, sanitizeText } from "../lib/security";

function ScrollManager() {
  const { pathname } = useLocation();
  const lenis = useLenis();
  useEffect(() => {
    if (lenis) lenis.scrollTo(0, { immediate: true, force: true });
    else window.scrollTo(0, 0);
  }, [pathname, lenis]);
  return null;
}

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const lenis = useLenis();

  useEffect(() => onScrollFrame(() => setScrolled(window.scrollY > 24)), []);
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (open) lenis?.stop();
    else lenis?.start();
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, lenis]);

  return (
    <>
    <header
      className={cx(
        "sticky top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-500",
        open
          ? "bg-cream"
          : scrolled
            ? "bg-cream/80 shadow-[0_1px_0_0_var(--color-line)] backdrop-blur-xl"
            : "bg-cream",
      )}
    >
      <Container>
        <nav
          aria-label="Main"
          className={cx(
            "relative flex items-center justify-between transition-[padding] duration-500",
            scrolled ? "py-3" : "pt-6 pb-4",
          )}
        >
          <Logo />
          <ul className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-8 lg:flex">
            {mainNav.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  className={({ isActive }) =>
                    cx("link-underline text-[15px] font-medium text-ink", isActive && "text-orange")
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-3 sm:gap-6">
            <Link to="/login" className="link-underline hidden text-[15px] font-medium sm:inline">
              Log in
            </Link>
            <ButtonLink to="/signup" className="hidden h-[44px] px-5 sm:inline-flex lg:h-[52px] lg:px-[26px]">
              Signup
            </ButtonLink>
            <button
              type="button"
              className="flex size-11 items-center justify-center rounded-full border border-line bg-white lg:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <XmarkOutline18 aria-hidden="true" /> : <MenuOutline18 aria-hidden="true" />}
            </button>
          </div>
        </nav>
      </Container>
    </header>

      {/* Rendered outside <header>: its backdrop-filter would otherwise trap this fixed panel inside the header box. */}
      <div
        id="mobile-menu"
        data-lenis-prevent
        className={cx(
          "fixed inset-0 z-40 overflow-y-auto overscroll-contain bg-cream pt-[92px] transition-[opacity,visibility] duration-300 lg:hidden",
          open ? "visible opacity-100" : "invisible opacity-0",
        )}
        aria-hidden={!open}
        inert={!open}
      >
        <Container className="flex min-h-full flex-col justify-between gap-10 pt-2 pb-[max(40px,env(safe-area-inset-bottom))]">
          <ul className="flex flex-col">
            {mainNav.map((item, i) => (
              <li
                key={item.to}
                className="border-b border-line"
                style={{
                  transition: "opacity .5s, transform .5s var(--ease-out-soft)",
                  transitionDelay: open ? `${60 + i * 50}ms` : "0ms",
                  opacity: open ? 1 : 0,
                  transform: open ? "none" : "translateY(12px)",
                }}
              >
                <NavLink to={item.to} className="font-display block py-4 text-[30px] font-medium tracking-[-0.02em]">
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <div className="flex flex-col gap-3">
            <ButtonLink to="/signup" arrow className="w-full">
              Open a free account
            </ButtonLink>
            <ButtonLink to="/login" variant="light" className="w-full">
              Log in
            </ButtonLink>
          </div>
        </Container>
      </div>
    </>
  );
}

function Newsletter() {
  const [email, setEmail] = useState("");
  const [trap, setTrap] = useState("");
  const [state, setState] = useState<"idle" | "error" | "done">("idle");

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (trap) return; // honeypot: bots fill hidden fields
    const clean = sanitizeText(email, 254);
    if (!isValidEmail(clean)) {
      setState("error");
      return;
    }
    setState("done");
    setEmail("");
  };

  return (
    <form onSubmit={submit} noValidate className="flex w-full flex-col gap-2">
      <div className="flex w-full flex-col gap-2 sm:flex-row">
        <label htmlFor="newsletter-email" className="sr-only">
          Email address
        </label>
        <input
          id="newsletter-email"
          type="email"
          inputMode="email"
          autoComplete="email"
          maxLength={254}
          required
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (state !== "idle") setState("idle");
          }}
          placeholder="Please enter your email"
          aria-invalid={state === "error"}
          aria-describedby="newsletter-status"
          className="h-[52px] min-w-0 flex-1 rounded-full border border-white/16 bg-white/6 px-[22px] text-[16px] text-white placeholder:text-white/45 transition-colors outline-none focus:border-orange"
        />
        <input
          type="text"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          value={trap}
          onChange={(e) => setTrap(e.target.value)}
          className="absolute -left-[9999px] h-0 w-0 opacity-0"
          name="company_website"
        />
        <button
          type="submit"
          className="h-[52px] shrink-0 rounded-full bg-orange px-[26px] text-[16px] font-semibold text-ink transition-colors hover:bg-[#ff7140] active:scale-[0.98]"
        >
          Subscribe
        </button>
      </div>
      <p id="newsletter-status" role="status" className="min-h-5 pl-[22px] text-[13px]">
        {state === "error" && <span className="text-orange">Please enter a valid email address.</span>}
        {state === "done" && <span className="text-white/70">Thanks — check your inbox to confirm.</span>}
      </p>
    </form>
  );
}

/**
 * [parallax 0.2] oversized wordmark, edge to edge and cropped by the footer bottom.
 * Font size is measured to fit the footer width exactly (fonts differ slightly in width
 * between renderers, so a fixed vw size can overflow). Parallax only pushes it DOWN and
 * it settles at its designed spot when you reach the end of the page, so it can never
 * ride up over the legal row.
 */
function FooterWordmark() {
  const boxRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);
  const [size, setSize] = useState<number | null>(null);

  useLayoutEffect(() => {
    const box = boxRef.current;
    const text = textRef.current;
    if (!box || !text) return;
    const fit = () => {
      text.style.fontSize = "100px";
      const w = text.getBoundingClientRect().width;
      if (w <= 0) return;
      const next = (100 * box.clientWidth) / w;
      text.style.fontSize = `${next}px`; // keep DOM in sync even if state is unchanged
      setSize(next);
    };
    fit();
    document.fonts?.ready.then(fit);
    const ro = new ResizeObserver(fit);
    ro.observe(box);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const text = textRef.current;
    if (!text || prefersReducedMotion()) return;
    return onScrollFrame(() => {
      const remaining = document.documentElement.scrollHeight - (window.scrollY + window.innerHeight);
      const y = Math.min(Math.max(remaining, 0) * 0.2, 120);
      text.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0)`;
    });
  }, []);

  // Figma: 551.58px type, 52px below the legal row, 312px visible before the crop (ratio 0.566).
  return (
    <div
      ref={boxRef}
      aria-hidden="true"
      className="relative mt-10 w-full overflow-hidden select-none lg:mt-[52px]"
      style={{ height: size ? size * 0.566 : "22vw" }}
    >
      <p
        ref={textRef}
        data-parallax=""
        className="font-display absolute top-0 left-1/2 w-max -translate-x-1/2 leading-[0.78] font-semibold tracking-[-0.06em] whitespace-nowrap text-orange"
        style={{ fontSize: size ?? "38vw", visibility: size ? "visible" : "hidden" }}
      >
        halden
      </p>
    </div>
  );
}

function Footer() {
  const socials = [
    { label: "Halden on X", Icon: XTwitterGlyph32 },
    { label: "Halden on LinkedIn", Icon: LinkedinGlyph32 },
    { label: "Halden on Instagram", Icon: InstagramGlyph32 },
  ];
  return (
    <footer className="relative overflow-hidden bg-ink pt-16 lg:pt-24">
      <Container>
        <div className="flex flex-col gap-14 lg:flex-row lg:justify-between">
          <div className="flex w-full max-w-[400px] flex-col gap-5">
            <Logo tone="white" />
            <p className="max-w-[360px] text-[16px] leading-[1.55] text-white/60">
              The business account for UK freelancers, sole traders and small limited companies.
            </p>
            <p className="max-w-[380px] text-[16px] font-semibold text-white">
              Get the Freelance Money Memo — one useful email a fortnight.
            </p>
            <Newsletter />
          </div>
          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 sm:gap-[72px]">
            {footerColumns.map((col) => (
              <div key={col.title} className="flex flex-col gap-3.5">
                <p className="text-[14px] font-medium tracking-[0.08em] text-white/45 uppercase">{col.title}</p>
                <ul className="flex flex-col gap-3.5">
                  {col.links.map((l) => (
                    <li key={l.to}>
                      <Link to={l.to} className="link-underline text-[16px] whitespace-nowrap text-white/90 hover:text-white">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-6 border-t border-white/12 pt-7 lg:mt-16 lg:flex-row lg:items-center lg:justify-between">
          <p className="max-w-[640px] text-[14px] leading-[1.5] text-white/45">
            © 2026 Halden Financial Ltd. Halden is not a bank — accounts are provided by Thamesbridge Bank plc, authorised by
            the PRA and regulated by the FCA and PRA.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            {legalLinks.map((l) => (
              <Link key={l.to} to={l.to} className="link-underline text-[14px] text-white/70 hover:text-white">
                {l.label}
              </Link>
            ))}
            <ul className="flex gap-2">
              {socials.map(({ label, Icon }) => (
                <li key={label}>
                  <span
                    role="img"
                    aria-label={label}
                    className="flex size-10 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-orange hover:text-orange"
                  >
                    <Icon width={18} height={18} aria-hidden="true" />
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>

      <FooterWordmark />
    </footer>
  );
}

export default function Layout() {
  return (
    <>
      <a
        href="#main"
        className="sr-only z-[60] rounded-full bg-ink px-4 py-2 text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to content
      </a>
      <ScrollManager />
      <Nav />
      <main id="main">
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
