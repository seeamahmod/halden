import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowRightOutline18, CheckOutline18 } from "./icons";
import { Reveal } from "../lib/motion";

export function cx(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(" ");
}

export function Container({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cx("container-x", className)}>{children}</div>;
}

export function Logo({ tone = "ink", className }: { tone?: "ink" | "white"; className?: string }) {
  return (
    <Link to="/" aria-label="Halden home" className={cx("group inline-flex items-center gap-2", className)}>
      <span className="font-display flex size-[30px] items-center justify-center rounded-[9px] bg-orange text-[20px] font-semibold text-white transition-transform duration-500 ease-[var(--ease-out-soft)] group-hover:-rotate-6">
        h
      </span>
      <span
        className={cx(
          "font-display text-[25px] leading-none font-semibold tracking-[-0.03em]",
          tone === "white" ? "text-white" : "text-ink",
        )}
      >
        halden
      </span>
    </Link>
  );
}

export function Eyebrow({ children, tone = "ink", className }: { children: ReactNode; tone?: "ink" | "white"; className?: string }) {
  return (
    <p className={cx("flex items-center gap-2.5", className)}>
      <span aria-hidden="true" className="size-[7px] rounded-full bg-orange" />
      <span
        className={cx(
          "text-[13px] font-medium tracking-[0.08em] uppercase",
          tone === "white" ? "text-white" : "text-ink",
        )}
      >
        {children}
      </span>
    </p>
  );
}

type Variant = "dark" | "light" | "orange" | "glass";
const variants: Record<Variant, string> = {
  dark: "bg-ink text-white hover:bg-[#2a2820]",
  light: "bg-white text-ink border border-line hover:border-ink/30",
  orange: "bg-orange text-ink hover:bg-[#ff7140]",
  glass: "bg-white/10 text-white border border-white/30 hover:bg-white/20 backdrop-blur-sm",
};

type ButtonBase = { variant?: Variant; arrow?: boolean; icon?: ReactNode; size?: "md" | "lg"; className?: string; children: ReactNode };

function ButtonInner({ arrow, icon, children }: { arrow?: boolean; icon?: ReactNode; children: ReactNode }) {
  return (
    <>
      {icon}
      <span>{children}</span>
      {arrow && (
        <ArrowRightOutline18
          width={16}
          height={16}
          aria-hidden="true"
          className="transition-transform duration-300 ease-[var(--ease-out-soft)] group-hover:translate-x-0.5"
        />
      )}
    </>
  );
}

const buttonClass = (variant: Variant, size: "md" | "lg", className?: string) =>
  cx(
    "group inline-flex h-[52px] shrink-0 items-center justify-center gap-2 rounded-full px-[26px] font-semibold whitespace-nowrap",
    "transition-[background-color,border-color,transform,box-shadow] duration-300 ease-[var(--ease-out-soft)] active:scale-[0.98]",
    size === "lg" ? "text-[16px]" : "text-[15px]",
    variants[variant],
    className,
  );

export function ButtonLink({ to, variant = "dark", arrow, icon, size = "md", className, children }: ButtonBase & { to: string }) {
  return (
    <Link to={to} className={buttonClass(variant, size, className)}>
      <ButtonInner arrow={arrow} icon={icon}>
        {children}
      </ButtonInner>
    </Link>
  );
}

export function Button({
  variant = "dark",
  arrow,
  icon,
  size = "md",
  className,
  children,
  ...rest
}: ButtonBase & Omit<ComponentPropsWithoutRef<"button">, "children" | "className">) {
  return (
    <button {...rest} className={cx(buttonClass(variant, size, className), "disabled:cursor-not-allowed disabled:opacity-60")}>
      <ButtonInner arrow={arrow} icon={icon}>
        {children}
      </ButtonInner>
    </button>
  );
}

export function TextLink({ to, children, className, size = 15 }: { to: string; children: ReactNode; className?: string; size?: 14 | 15 }) {
  return (
    <Link
      to={to}
      className={cx(
        "group inline-flex items-center gap-1.5 font-semibold text-ink",
        size === 14 ? "text-[14px]" : "text-[15px]",
        className,
      )}
    >
      <span className="link-underline">{children}</span>
      <ArrowRightOutline18
        width={16}
        height={16}
        aria-hidden="true"
        className="transition-transform duration-300 group-hover:translate-x-0.5"
      />
    </Link>
  );
}

export function CheckItem({ children, size = 18, tone = "ink" }: { children: ReactNode; size?: 16 | 18; tone?: "ink" | "muted" | "white" }) {
  return (
    <li className="flex items-start gap-2.5">
      <CheckOutline18 width={size} height={size} aria-hidden="true" className="mt-[1px] shrink-0 text-orange" />
      <span
        className={cx(
          size === 16 ? "text-[14px]" : "text-[15px]",
          tone === "muted" ? "text-muted" : tone === "white" ? "text-white/85" : "text-ink",
        )}
      >
        {children}
      </span>
    </li>
  );
}

export function AvatarStack({ srcs, size = 40, alt }: { srcs: string[]; size?: 40 | 44; alt: string }) {
  return (
    <div className="flex shrink-0" role="img" aria-label={alt}>
      {srcs.map((src, i) => (
        <img
          key={src}
          src={src}
          alt=""
          width={size}
          height={size}
          loading="lazy"
          decoding="async"
          className="rounded-full"
          style={{ marginRight: i === srcs.length - 1 ? 0 : -10, width: size, height: size, zIndex: srcs.length - i }}
        />
      ))}
    </div>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  aside,
  titleClass = "max-w-[680px]",
  tone = "ink",
}: {
  eyebrow: string;
  title: ReactNode;
  aside?: ReactNode;
  titleClass?: string;
  tone?: "ink" | "white";
}) {
  return (
    <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
      <Reveal className="flex flex-col gap-5">
        <Eyebrow tone={tone}>{eyebrow}</Eyebrow>
        <h2 className={cx("h-section", tone === "white" ? "text-white" : "text-ink", titleClass)}>{title}</h2>
      </Reveal>
      {aside && <Reveal delay={120}>{aside}</Reveal>}
    </div>
  );
}

export function Tag({ children, tone = "peach" }: { children: ReactNode; tone?: "peach" | "orange" | "cream" }) {
  return (
    <span
      className={cx(
        "inline-flex rounded-full px-2.5 py-1 text-[12px] font-medium whitespace-nowrap",
        tone === "orange" && "bg-orange font-semibold text-white",
        tone === "peach" && "bg-peach text-ink",
        tone === "cream" && "bg-cream text-ink",
      )}
    >
      {children}
    </span>
  );
}
