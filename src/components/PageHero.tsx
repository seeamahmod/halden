import type { ReactNode } from "react";
import { Container, Eyebrow } from "./ui";
import { ParallaxImage } from "../lib/motion";

const enter = (delay: number) => ({ animation: `fade-up 1s var(--ease-out-soft) ${delay}ms both` });

/** Shared top-of-page hero for connected pages, using the home bento language. */
export default function PageHero({
  eyebrow,
  title,
  accent,
  intro,
  actions,
  img,
  imgAlt,
  aside,
}: {
  eyebrow: string;
  title: ReactNode;
  accent?: ReactNode;
  intro?: ReactNode;
  actions?: ReactNode;
  img?: string;
  imgAlt?: string;
  aside?: ReactNode;
}) {
  return (
    <section className="bg-cream pt-2 pb-[72px] md:pb-24 lg:pt-4 lg:pb-[120px]">
      <Container>
        <div className="flex flex-col gap-4 lg:min-h-[520px] lg:flex-row">
          <div className="flex flex-1 flex-col justify-center gap-6 rounded-[20px] bg-white px-6 py-10 sm:px-10 sm:py-12 lg:px-14 lg:py-[52px]">
            <div style={enter(0)}>
              <Eyebrow>{eyebrow}</Eyebrow>
            </div>
            <h1
              style={enter(90)}
              className="font-display max-w-[720px] text-[42px] leading-[1.02] font-medium tracking-[-0.035em] sm:text-[56px] xl:text-[68px]"
            >
              {title} {accent && <span className="text-orange">{accent}</span>}
            </h1>
            {intro && (
              <div style={enter(180)} className="max-w-[580px] text-[16px] leading-[1.55] text-muted sm:text-[17px]">
                {intro}
              </div>
            )}
            {actions && (
              <div style={enter(270)} className="flex flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap">
                {actions}
              </div>
            )}
          </div>
          {img && (
            <ParallaxImage
              src={img}
              alt={imgAlt ?? ""}
              speed={0.1}
              eager
              className="h-[380px] shrink-0 rounded-[20px] sm:h-[480px] lg:h-auto lg:w-[440px]"
            />
          )}
          {!img && aside}
        </div>
      </Container>
    </section>
  );
}
