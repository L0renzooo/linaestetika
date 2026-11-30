import type { TreatmentSlug } from "./services";

/**
 * Client testimonials — excerpts from real messages sent to LINA ESTETIKA
 * (private messages, NOT Google/Bookio reviews; never label them as such).
 *
 * Rules
 * - Only genuine messages. No invented names, initials, ratings or counts.
 * - One conversation = one testimonial.
 * - No medical-effect claims (e.g. headache / migraine statements are excluded).
 * - `quote` contains light editorial adjustments (diacritics, capitalisation, emoji removed,
 *   redacted names removed) — described in `edits`. These need the client's approval
 *   together with the publication consent.
 * - `approved: false` → shown only in local development (`next dev`), never in the
 *   production build. Import this module ONLY from server components (see
 *   components/home/Testimonials.tsx), so unapproved quotes are never shipped to the browser.
 * - Original screenshots are kept OUT of the project (not in /public, not in git).
 */
export type Testimonial = {
  id: string;
  /** Text shown on the website. */
  quote: string;
  /** Anonymous attribution — no names or initials. */
  attribution: string;
  /** Treatment, only where the message itself confirms it. */
  treatment?: { slug: TreatmentSlug; label: string };
  /** Internal: which source message this comes from. */
  source: string;
  /** Internal: editorial changes vs. the original wording. */
  edits: string;
  /** Internal: client consent + wording approved. */
  approved: boolean;
};

export const testimonials: Testimonial[] = [
  {
    id: "dakujem-za-vsetko",
    quote: "Ja by som sa vám chcela srdečne poďakovať za všetko. Vy ste úžasná!",
    attribution: "Klientka LINA ESTETIKA",
    source: "recenzie (4) — WhatsApp message, 19:02",
    edits: "Capitalised first word, redacted name and emoji removed, space before „!“ removed; excerpt ends before „Úžasná lekárka, odborníčka a žena!“ (the practitioner's title is not confirmed for publication).",
    approved: false,
  },
  {
    id: "vsetci-mi-ich-chvalia",
    quote: "Všetci mi ich chvália. To sa mi snáď ešte ani nestalo.",
    attribution: "Spätná väzba po ošetrení",
    treatment: { slug: "pery", label: "Modelácia pier" },
    source: "recenzie (2) — message about lips",
    edits: "Excerpt starts after „brutalne mam tie pery“; capitalised „Všetci“, emoji removed, final period added.",
    approved: false,
  },
  {
    id: "vyzeram-mladsie",
    quote: "Okrem toho som pekne vypnutá, syn mi hovorí, že vyzerám o 5 rokov mladšie. Zatiaľ je všetko súmerné.",
    attribution: "Klientka LINA ESTETIKA",
    treatment: { slug: "botulotoxin", label: "Mimické vrásky" },
    source: "recenzie (1) — WhatsApp conversation, 15:17 + 15:20 (one client)",
    edits: "Diacritics added (hovorí, že vyzerám), „5r“ → „5 rokov“, comma added. Statements about headaches/migraine deliberately excluded (no medical-effect claims).",
    approved: false,
  },
  {
    id: "super-a-krasne",
    quote: "Je to super a krásne. Ďakujem.",
    attribution: "Spätná väzba po ošetrení",
    treatment: { slug: "pery", label: "Modelácia pier" },
    source: "recenzie (3) — WhatsApp message, 12:03 (reply confirms lips)",
    edits: "Diacritics added (krásne, Ďakujem), final period added, emoji removed.",
    approved: false,
  },
];
