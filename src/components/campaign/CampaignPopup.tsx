"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { campaign, isCampaignActive, isPublishable } from "@/config/promotions";
import { gsap, motion } from "@/components/motion/gsap";
import { CloseIcon } from "@/components/ui/icons";
import { lockPageScroll } from "@/lib/scroll";

const storageKey = `lina-campaign:${campaign.id}`;

/** True while something else owns the screen: mobile menu / mega-menu, another dialog, or a form field. */
function isBusy() {
  const active = document.activeElement;
  return (
    document.documentElement.style.overflow === "hidden" ||
    Boolean(document.querySelector("dialog[open]")) ||
    Boolean(document.querySelector('header [aria-expanded="true"]')) ||
    Boolean(active && /^(INPUT|TEXTAREA|SELECT)$/.test(active.tagName))
  );
}

/**
 * Promotional pop-up (homepage only).
 * Uses the supplied artwork as-is (portrait < 768 px, landscape ≥ 768 px). All settings
 * live in src/config/promotions.ts (enable, approval, images, delay, frequency, expiry).
 */
export function CampaignPopup() {
  const [open, setOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const closing = useRef(false);
  const titleId = useId();
  const descId = useId();

  // Schedule: delay → (wait while busy) → open once.
  useEffect(() => {
    if (!isCampaignActive()) return;
    try {
      if (campaign.frequency === "session" && sessionStorage.getItem(storageKey)) return;
    } catch {
      /* storage unavailable — still show once for this page view */
    }
    let timer = 0;
    let cancelled = false;
    const attempt = () => {
      if (cancelled || !isCampaignActive()) return;
      if (isBusy()) {
        timer = window.setTimeout(attempt, 1500); // postpone until the menu / dialog / field is free
        return;
      }
      try {
        if (campaign.frequency === "session") sessionStorage.setItem(storageKey, "shown");
      } catch {
        /* ignore */
      }
      setOpen(true);
    };
    timer = window.setTimeout(attempt, campaign.delayMs);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, []);

  const unlock = () => lockPageScroll(false);

  // Open + entrance animation.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!open || !dialog) return;
    dialog.showModal();
    lockPageScroll(true);
    // opacity-only entrance for the close button keeps it focusable from the first frame
    closeRef.current?.focus({ preventScroll: true });

    if (!window.matchMedia(motion.noMotion).matches) {
      const tl = gsap.timeline();
      tl.fromTo(dialog.querySelector("[data-overlay]"), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.4, ease: "power2.out" }, 0)
        .fromTo(dialog.querySelector("[data-panel]"), { autoAlpha: 0, y: 26, scale: 0.96 }, { autoAlpha: 1, y: 0, scale: 1, duration: 0.7, ease: motion.easeExpo }, 0.05)
        .fromTo(closeRef.current, { opacity: 0, scale: 0.7 }, { opacity: 1, scale: 1, duration: 0.45, ease: "back.out(1.6)" }, 0.25);
      return () => {
        tl.kill();
      };
    }
  }, [open]);

  const close = useCallback(() => {
    const dialog = dialogRef.current;
    if (!dialog || closing.current) return;
    closing.current = true;
    const finish = () => {
      dialog.close();
      unlock();
      closing.current = false;
      setOpen(false);
    };
    if (window.matchMedia(motion.noMotion).matches) return finish();
    gsap
      .timeline({ onComplete: finish })
      .to(dialog.querySelector("[data-panel]"), { autoAlpha: 0, y: 14, scale: 0.97, duration: 0.28, ease: "power2.in" }, 0)
      .to(dialog.querySelector("[data-overlay]"), { autoAlpha: 0, duration: 0.3, ease: "power2.in" }, 0.05);
  }, []);

  // Safety: never leave the page locked if the component unmounts while open.
  useEffect(() => () => unlock(), []);

  // Static flags only here (no date check during render → no hydration mismatch after expiry;
  // the expiry date is checked in the scheduling effect above).
  if (!campaign.enabled || !isPublishable(campaign)) return null;

  const { desktop, mobile } = campaign.images;

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      aria-describedby={descId}
      onCancel={(e) => {
        e.preventDefault(); // Escape → animated close
        close();
      }}
      data-lenis-prevent
      className="fixed inset-0 m-0 h-[100dvh] max-h-none w-screen max-w-none overflow-hidden bg-transparent p-0 backdrop:bg-transparent"
    >
      {open && (
        <>
          <div data-overlay aria-hidden className="absolute inset-0 bg-ink/60 backdrop-blur-[3px]" onClick={close} />
          <div className="pointer-events-none relative grid h-full place-items-center p-4 sm:p-6">
            <div data-panel className="pointer-events-auto relative">
              <h2 id={titleId} className="sr-only">
                {campaign.title}
              </h2>
              <p id={descId} className="sr-only">
                {campaign.description}
              </p>
              <a
                href={campaign.bookingUrl}
                target="_blank"
                rel="noopener"
                onClick={() => window.setTimeout(close, 50)}
                aria-label={`${campaign.title} – rezervovať termín (rezervačný systém Bookio, otvorí sa v novom okne)`}
                className="block overflow-hidden rounded-[20px] shadow-[0_40px_90px_-30px_rgb(36_36_36/0.6)] ring-1 ring-white/20 transition-transform duration-500 ease-[var(--ease-out-expo)] hover:scale-[1.008] focus-visible:outline-offset-4"
              >
                <picture>
                  <source media="(max-width: 767px)" type="image/webp" srcSet={mobile.webp} />
                  <source media="(max-width: 767px)" srcSet={mobile.jpg} />
                  <source type="image/webp" srcSet={desktop.webp} />
                  <img
                    src={desktop.jpg}
                    alt=""
                    width={desktop.width}
                    height={desktop.height}
                    decoding="async"
                    className="block h-auto w-[min(calc(100vw-32px),calc((100dvh-96px)*0.8))] md:w-[min(820px,calc(100vw-48px),calc((100dvh-64px)*1.5))]"
                  />
                </picture>
              </a>
              <button
                ref={closeRef}
                type="button"
                onClick={close}
                aria-label="Zatvoriť ponuku"
                className="absolute -top-3 -right-3 grid size-11 place-items-center rounded-full bg-white text-ink shadow-[0_10px_30px_-10px_rgb(36_36_36/0.6)] transition-colors hover:text-primary md:-top-4 md:-right-4"
              >
                <CloseIcon className="size-5" />
              </button>
            </div>
          </div>
        </>
      )}
    </dialog>
  );
}
