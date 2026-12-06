import { useMemo, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { ArrowLeftOutline18 } from "../components/icons";
import { ButtonLink, Container, Eyebrow, Tag, cx } from "../components/ui";
import { ParallaxImage, Reveal } from "../lib/motion";
import { articles } from "../data/site";
import { usePageMeta } from "../lib/meta";
import { ArticleCard, Cta, Journal as MoreArticles } from "../sections/Closing";

export function JournalIndex() {
  usePageMeta("Journal", "Money guides for UK freelancers — tax, pricing, mortgages and getting paid on time.");
  const tags = useMemo(() => ["All", ...Array.from(new Set(articles.map((a) => a.tag)))], []);
  const [tag, setTag] = useState("All");
  const [feature, ...rest] = articles;
  const list = tag === "All" ? rest : articles.filter((a) => a.tag === tag);

  return (
    <>
      <section className="bg-cream pt-6 pb-[72px] md:pb-24 lg:pt-12 lg:pb-[120px]">
        <Container className="flex flex-col gap-10 lg:gap-12">
          <div className="flex flex-col gap-5" style={{ animation: "fade-up 1s var(--ease-out-soft) both" }}>
            <Eyebrow>Journal</Eyebrow>
            <h1 className="font-display max-w-[760px] text-[42px] leading-[1.02] font-medium tracking-[-0.035em] sm:text-[56px] xl:text-[68px]">
              Money guides for <span className="text-orange">UK freelancers</span>
            </h1>
          </div>

          {tag === "All" && (
            <Reveal>
              <Link
                to={`/journal/${feature.slug}`}
                className="group grid overflow-hidden rounded-[20px] bg-white transition-shadow duration-500 hover:shadow-[var(--shadow-float)] lg:grid-cols-[1.15fr_1fr]"
              >
                <ParallaxImage src={feature.img} alt="" speed={0.08} className="h-[280px] sm:h-[380px] lg:h-[460px]" />
                <div className="flex flex-col justify-center gap-5 p-6 sm:p-10 lg:p-14">
                  <div className="flex items-center gap-2.5">
                    <Tag>{feature.tag}</Tag>
                    <span className="text-[13px] text-muted">
                      {feature.minutes} min read · {feature.date}
                    </span>
                  </div>
                  <h2 className="font-display text-[30px] leading-[1.12] font-medium tracking-[-0.015em] lg:text-[40px]">{feature.title}</h2>
                  <p className="text-[16px] leading-[1.55] text-muted sm:text-[17px]">{feature.excerpt}</p>
                  <span className="link-underline w-fit text-[15px] font-semibold">Read the guide</span>
                </div>
              </Link>
            </Reveal>
          )}

          <div role="group" aria-label="Filter by topic" className="flex flex-wrap gap-2">
            {tags.map((t) => (
              <button
                key={t}
                type="button"
                aria-pressed={tag === t}
                onClick={() => setTag(t)}
                className={cx(
                  "rounded-full px-[18px] py-2.5 text-[14px] font-medium transition-colors",
                  tag === t ? "bg-ink text-white" : "bg-white text-ink hover:bg-line",
                )}
              >
                {t}
              </button>
            ))}
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {list.map((a, i) => (
              <ArticleCard key={a.slug} a={a} delay={i * 90} />
            ))}
          </div>
        </Container>
      </section>
      <Cta />
    </>
  );
}

export function ArticlePage() {
  const { slug } = useParams();
  const a = articles.find((x) => x.slug === slug);
  usePageMeta(a?.title ?? "Article not found", a?.excerpt);
  if (!a) return <Navigate to="/404" replace />;

  return (
    <>
      <article className="bg-cream pt-6 pb-[72px] md:pb-24 lg:pt-12 lg:pb-[120px]">
        <Container className="flex flex-col gap-10">
          <div className="mx-auto flex w-full max-w-[820px] flex-col gap-6" style={{ animation: "fade-up 1s var(--ease-out-soft) both" }}>
            <Link to="/journal" className="group inline-flex w-fit items-center gap-1.5 text-[14px] font-semibold">
              <ArrowLeftOutline18 width={16} height={16} aria-hidden="true" className="transition-transform group-hover:-translate-x-0.5" />
              <span className="link-underline">All guides</span>
            </Link>
            <div className="flex items-center gap-2.5">
              <Tag>{a.tag}</Tag>
              <span className="text-[13px] text-muted">
                {a.minutes} min read · {a.date}
              </span>
            </div>
            <h1 className="font-display text-[38px] leading-[1.06] font-medium tracking-[-0.03em] sm:text-[52px] lg:text-[60px]">{a.title}</h1>
            <p className="text-[18px] leading-[1.55] text-muted">{a.excerpt}</p>
          </div>
          <ParallaxImage src={a.img} alt="" speed={0.1} eager className="h-[300px] rounded-[20px] sm:h-[440px] lg:h-[560px]" />
          <div className="mx-auto flex w-full max-w-[720px] flex-col gap-8">
            {a.body.map((b, i) => (
              <Reveal key={i} className="flex flex-col gap-4">
                {b.h && <h2 className="font-display text-[28px] leading-[1.15] font-medium tracking-[-0.015em]">{b.h}</h2>}
                {b.p && <p className="text-[17px] leading-[1.7] text-ink/85">{b.p}</p>}
                {b.list && (
                  <ul className="flex flex-col gap-3">
                    {b.list.map((li) => (
                      <li key={li} className="flex gap-3 text-[17px] leading-[1.6] text-ink/85">
                        <span aria-hidden="true" className="mt-[11px] size-[7px] shrink-0 rounded-full bg-orange" />
                        {li}
                      </li>
                    ))}
                  </ul>
                )}
              </Reveal>
            ))}
            <Reveal className="mt-4 flex flex-col gap-5 rounded-[20px] bg-peach p-7 sm:flex-row sm:items-center sm:justify-between">
              <p className="font-display max-w-[380px] text-[22px] leading-[1.2] font-semibold">
                Let Halden set aside your tax automatically.
              </p>
              <ButtonLink to="/tax-pots" arrow>
                How tax pots work
              </ButtonLink>
            </Reveal>
          </div>
        </Container>
      </article>
      <MoreArticles exclude={a.slug} title="Keep reading" />
      <Cta />
    </>
  );
}
