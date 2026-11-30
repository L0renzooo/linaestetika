"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { siteConfig } from "@/config/site";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { CloseIcon, PlusIcon } from "@/components/ui/icons";
import { lockPageScroll } from "@/lib/scroll";

type Step = {
  number: string;
  title: string;
  text: string;
  image: { src: string; alt: string; width: number; height: number; position: string };
};

/** Client-supplied photos of the real entrance (annotations are part of the photos). */
const steps: Step[] = [
  {
    number: "01",
    title: "Vstup do budovy",
    text: `Vchod do našej prevádzky nájdete na ${siteConfig.address.street.replace("Námestie", "Námestí")} v Senci. Správny vstup je vyznačený na fotografii.`,
    image: {
      src: "/images/contact/vstup-budova.jpg",
      alt: "Budova na Námestí 1. mája 20/1 v Senci so šípkou a označením VSTUP pri vchode do LINA ESTETIKA",
      width: 1280,
      height: 960,
      position: "50% 50%",
    },
  },
  {
    number: "02",
    title: "Zazvoňte na označený zvonček",
    text: "Pri vstupe použite zvonček označený na fotografii.",
    image: {
      src: "/images/contact/vstup-zvoncek.jpg",
      alt: "Panel zvončekov pri vchode s označeným zvončekom LINA ESTETIKA a nápisom Zvoniť tu",
      width: 1200,
      height: 1600,
      // 4:3 frame of a 3:4 photo: keeps the whole panel incl. the "Zvoniť tu" label, trims empty wall
      position: "50% 30%",
    },
  },
];

/**
 * Contact page — "Ako nás nájdete": two numbered steps with the real entrance photos.
 * Each photo can be opened full-size in a native <dialog> lightbox
 * (Escape / backdrop / button close, focus handled by the browser).
 */
export function EntranceGuide() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState<Step | null>(null);

  const open = (step: Step) => {
    setActive(step);
    dialogRef.current?.showModal();
    lockPageScroll(true);
  };

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const onClose = () => lockPageScroll(false);
    dialog.addEventListener("close", onClose);
    return () => dialog.removeEventListener("close", onClose);
  }, []);

  return (
    <section aria-labelledby="prichod-title" className="section-y pt-0">
      <div className="container-site">
        <SectionHeader
          eyebrow="Príchod na ošetrenie"
          id="prichod-title"
          title={
            <>
              Ako nás <strong className="font-medium">nájdete</strong>
            </>
          }
          lead="Aby ste k nám trafili bez zbytočného hľadania, pripravili sme krátky návod, ako nájsť vstup do našej prevádzky."
        />

        <Reveal as="ol" mode="items" stagger={0.12} className="mt-10 grid gap-5 md:grid-cols-2 lg:mt-12 lg:gap-6">
          {steps.map((step) => (
            <li key={step.number} data-reveal-item>
              <article className="group flex h-full flex-col overflow-hidden rounded-[24px] bg-white ring-1 ring-line">
                <button
                  type="button"
                  onClick={() => open(step)}
                  className="relative block aspect-[4/3] w-full overflow-hidden bg-peach-100 text-left"
                  aria-label={`Zväčšiť fotografiu: ${step.title}`}
                >
                  <Image
                    src={step.image.src}
                    alt={step.image.alt}
                    fill
                    sizes="(min-width: 768px) 640px, 100vw"
                    style={{ objectPosition: step.image.position }}
                    className="object-cover transition-transform duration-[1200ms] ease-[var(--ease-out-expo)] group-hover:scale-[1.03]"
                  />
                  <span className="absolute top-4 left-4 grid size-11 place-items-center rounded-full bg-primary text-[13px] font-semibold text-white tabular-nums shadow-[0_10px_24px_-12px_rgb(216_69_87/0.9)]">
                    {step.number}
                  </span>
                  <span className="absolute right-4 bottom-4 inline-flex items-center gap-1.5 rounded-full bg-white/92 px-3 py-1.5 text-[12.5px] font-medium text-ink backdrop-blur-md transition-colors group-hover:text-primary">
                    <PlusIcon className="size-3.5" /> Zväčšiť
                  </span>
                </button>
                <div className="flex flex-1 gap-4 border-t border-peach-line bg-peach-soft p-6 sm:p-7">
                  <span aria-hidden className="mt-1 h-10 w-px shrink-0 bg-peach" />
                  <div>
                    <p className="text-[11px] font-semibold tracking-[0.14em] text-peach-ink uppercase">Krok {step.number}</p>
                    <h3 className="type-h3 mt-1.5">{step.title}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-ink/75">{step.text}</p>
                  </div>
                </div>
              </article>
            </li>
          ))}
        </Reveal>
      </div>

      <dialog
        ref={dialogRef}
        aria-label={active ? active.title : "Fotografia"}
        onClick={(e) => {
          if (e.target === e.currentTarget) dialogRef.current?.close();
        }}
        data-lenis-prevent
        className="m-auto max-h-[94svh] max-w-[min(94vw,1100px)] overflow-visible bg-transparent p-0 backdrop:bg-ink/70 backdrop:backdrop-blur-sm"
      >
        {active && (
          <div className="relative">
            <Image
              src={active.image.src}
              alt={active.image.alt}
              width={active.image.width}
              height={active.image.height}
              sizes="94vw"
              className="block h-auto max-h-[90svh] w-auto max-w-full rounded-[18px] object-contain"
            />
            <button
              type="button"
              autoFocus
              onClick={() => dialogRef.current?.close()}
              className="absolute top-3 right-3 grid size-11 place-items-center rounded-full bg-white text-ink shadow-lg transition-colors hover:text-primary"
              aria-label="Zavrieť fotografiu"
            >
              <CloseIcon className="size-5" />
            </button>
          </div>
        )}
      </dialog>
    </section>
  );
}
