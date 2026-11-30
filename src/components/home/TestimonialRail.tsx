"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ArrowIcon } from "@/components/ui/icons";

export type TestimonialCard = {
  id: string;
  quote: string;
  attribution: string;
  treatment?: { label: string; href: string };
};

/**
 * Editorial quote cards on a scroll-snap rail.
 * Desktop: three cards visible, arrows reveal the rest. Mobile: swipe one card at a time.
 * No autoplay — visitors read at their own pace.
 */
export function TestimonialRail({ items }: { items: TestimonialCard[] }) {
  const rail = useRef<HTMLUListElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  const update = useCallback(() => {
    const el = rail.current;
    if (!el) return;
    setEdges({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 8 });
  }, []);

  useEffect(() => {
    const el = rail.current;
    if (!el) return;
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [update]);

  const step = (dir: 1 | -1) => {
    const el = rail.current;
    const card = el?.querySelector<HTMLElement>("li");
    if (!el || !card) return;
    const gap = parseFloat(getComputedStyle(el).columnGap) || 16;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir * (card.offsetWidth + gap), behavior: reduce ? "auto" : "smooth" });
  };

  const scrollable = !(edges.start && edges.end);

  return (
    <section aria-labelledby="recenzie-title" className="section-y bg-peach-soft">
      <div className="container-site">
        <SectionHeader
          eyebrow="Skúsenosti klientov"
          id="recenzie-title"
          title={
            <>
              Slová, ktoré <strong className="font-medium">nás tešia.</strong>
            </>
          }
          lead="Vaša spokojnosť je pre nás najkrajšou odmenou. Ďakujeme za každú milú správu."
          action={
            scrollable ? (
              <div className="hidden gap-2 lg:flex" role="group" aria-label="Posúvanie recenzií">
                <button
                  type="button"
                  onClick={() => step(-1)}
                  disabled={edges.start}
                  aria-label="Predchádzajúca recenzia"
                  className="grid size-11 place-items-center rounded-full border border-ink/15 bg-white transition-[border-color,color,opacity] hover:border-primary hover:text-primary disabled:pointer-events-none disabled:opacity-35"
                >
                  <ArrowIcon className="size-4 rotate-180" />
                </button>
                <button
                  type="button"
                  onClick={() => step(1)}
                  disabled={edges.end}
                  aria-label="Ďalšia recenzia"
                  className="grid size-11 place-items-center rounded-full border border-ink/15 bg-white transition-[border-color,color,opacity] hover:border-primary hover:text-primary disabled:pointer-events-none disabled:opacity-35"
                >
                  <ArrowIcon className="size-4" />
                </button>
              </div>
            ) : undefined
          }
        />

        <Reveal mode="items" stagger={0.1}>
        <ul
          ref={rail}
          aria-label="Recenzie klientov"
          className="no-scrollbar -mx-[var(--gutter)] mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-[var(--gutter)] px-[var(--gutter)] pb-2 lg:mx-0 lg:mt-12 lg:scroll-px-0 lg:px-0"
        >
          {items.map((t) => (
            <li
              key={t.id}
              data-reveal-item
              className="flex-none basis-[86%] snap-start sm:basis-[58%] lg:basis-[calc((100%-2rem)/3)]"
            >
              <figure className="group relative flex h-full flex-col overflow-hidden rounded-[24px] bg-white p-7 ring-1 ring-peach-line transition-shadow duration-500 hover:shadow-[0_28px_56px_-36px_rgb(216_69_87/0.55)] sm:p-8">
                <span
                  aria-hidden
                  className="-mb-2 block h-12 text-[7.5rem] leading-[0.85] font-medium text-peach transition-colors duration-500 group-hover:text-primary/70"
                >
                  &ldquo;
                </span>
                <blockquote className="mt-4 flex-1">
                  <p className="text-[1.0625rem] leading-relaxed text-ink/85 sm:text-[1.125rem]">{t.quote}</p>
                </blockquote>
                <figcaption className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-peach-line pt-5">
                  <span className="text-[13px] font-medium text-ink/70">{t.attribution}</span>
                  {t.treatment && (
                    <Link
                      href={t.treatment.href}
                      className="rounded-full bg-peach-100 px-3 py-1.5 text-[12px] font-medium text-peach-ink transition-colors hover:bg-primary hover:text-white"
                    >
                      {t.treatment.label}
                    </Link>
                  )}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
        </Reveal>

        {scrollable && (
          <div className="mt-5 flex justify-center gap-2 lg:hidden" role="group" aria-label="Posúvanie recenzií">
            <button
              type="button"
              onClick={() => step(-1)}
              disabled={edges.start}
              aria-label="Predchádzajúca recenzia"
              className="grid size-11 place-items-center rounded-full border border-ink/15 bg-white disabled:opacity-35"
            >
              <ArrowIcon className="size-4 rotate-180" />
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              disabled={edges.end}
              aria-label="Ďalšia recenzia"
              className="grid size-11 place-items-center rounded-full border border-ink/15 bg-white disabled:opacity-35"
            >
              <ArrowIcon className="size-4" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
