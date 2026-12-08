/**
 * Verified service catalogue — the ONLY source of prices on the website.
 *
 * Verified: 2026-11-24 against the clinic's former online booking system —
 * see docs/service-price-audit.md. Re-check against the current booking page
 * (siteConfig.bookingUrl) whenever prices change, then update PRICES_VERIFIED_AT.
 *
 * `sourceName` is the exact service name as listed in the booking system (incl. its typos).
 * `name` is the corrected display name used on the website.
 * Never add a price here that is not confirmed by the clinic's official price list.
 */

export const PRICES_VERIFIED_AT = "2026-11-24";

export type ServiceCategory =
  | "Bioremodelácia tváre"
  | "Botulotoxín"
  | "Modelácia tváre kyselinou hyalurónovou"
  | "Pery"
  | "Polynukleotidy (lososie spermie)"
  | "Profhilo - Bioremodelácia"
  | "Sculptra - nechirurgický lifting";

export type Service = {
  id: string;
  sourceName: string;
  name: string;
  category: ServiceCategory;
  /** Treatment page this service belongs to. */
  treatment: TreatmentSlug;
  price: number;
  currency: "EUR";
  /** "od" = starting price. */
  qualifier?: "od";
  durationMinutes: number;
  /** Short neutral note shown under the name (optional). */
  note?: string;
  /** Exclude from "od X €" starting prices (e.g. corrective services like HA dissolving). */
  notStartingPrice?: true;
  /** Unresolved data question to show/handle carefully. */
  flag?: string;
  verified: true;
  verifiedAt: string;
};

export type TreatmentSlug =
  | "botulotoxin"
  | "nadmerne-potenie"
  | "kyselina-hyaluronova"
  | "pery"
  | "biorevitalizacia"
  | "polynukleotidy"
  | "profhilo"
  | "sculptra";

const v = { currency: "EUR" as const, verified: true as const, verifiedAt: PRICES_VERIFIED_AT };

export const services: Service[] = [
  // Bioremodelácia tváre
  { ...v, id: "biorevitalizacia-ocne-okolie", sourceName: "Biorevitalizácia očného okolia (20min.)", name: "Biorevitalizácia očného okolia", category: "Bioremodelácia tváre", treatment: "biorevitalizacia", price: 160, qualifier: "od", durationMinutes: 20 },
  { ...v, id: "biorevitalizacia-cela-tvar", sourceName: "Hĺbková biorevitálizácia celej tváre 2,5ml (30min.)", name: "Hĺbková biorevitalizácia celej tváre 2,5 ml", category: "Bioremodelácia tváre", treatment: "biorevitalizacia", price: 180, durationMinutes: 30 },

  // Botulotoxín
  { ...v, id: "botox-1-oblast", sourceName: "Botulotoxín 1 oblasť (10min.)", name: "Botulotoxín — 1 oblasť", category: "Botulotoxín", treatment: "botulotoxin", price: 90, durationMinutes: 10 },
  { ...v, id: "botox-2-oblasti", sourceName: "Botulotoxín 2 oblasti (20min.)", name: "Botulotoxín — 2 oblasti", category: "Botulotoxín", treatment: "botulotoxin", price: 150, durationMinutes: 20 },
  { ...v, id: "botox-3-oblasti", sourceName: "Botulotoxín 3 oblasti (20min.)", name: "Botulotoxín — 3 oblasti", category: "Botulotoxín", treatment: "botulotoxin", price: 200, durationMinutes: 20 },
  { ...v, id: "botox-male-oblasti", sourceName: "Botulotoxín malé oblasti (10min.)", name: "Botulotoxín — malé oblasti", category: "Botulotoxín", treatment: "botulotoxin", price: 45, durationMinutes: 10 },
  { ...v, id: "botox-brada", sourceName: "Botulotoxín ošetrenie brady (10min.)", name: "Botulotoxín — ošetrenie brady", category: "Botulotoxín", treatment: "botulotoxin", price: 160, durationMinutes: 10 },
  { ...v, id: "potenie", sourceName: "Ošetrenie nadmerného potenia (30min.)", name: "Ošetrenie nadmerného potenia", category: "Botulotoxín", treatment: "nadmerne-potenie", price: 280, durationMinutes: 30 },

  // Modelácia tváre kyselinou hyalurónovou
  { ...v, id: "ha-hydratacia-pier", sourceName: "Hydratácia pier a ústeho okolia bez zväčšenia objemu pier (20min.)", name: "Hydratácia pier a ústneho okolia bez zväčšenia objemu", category: "Modelácia tváre kyselinou hyalurónovou", treatment: "kyselina-hyaluronova", price: 130, durationMinutes: 20 },
  { ...v, id: "ha-brada", sourceName: "Modelácia brady kyselinou hyalurónovou (20min.)", name: "Modelácia brady", category: "Modelácia tváre kyselinou hyalurónovou", treatment: "kyselina-hyaluronova", price: 140, durationMinutes: 20 },
  { ...v, id: "ha-lica", sourceName: "Modelácia líc kyselinou hyalurónovou (30min.)", name: "Modelácia líc", category: "Modelácia tváre kyselinou hyalurónovou", treatment: "kyselina-hyaluronova", price: 189, durationMinutes: 30 },
  { ...v, id: "ha-ocne-okolie", sourceName: "Modelácia očného okolia kyselinou hyalurónovou (20min.)", name: "Modelácia očného okolia", category: "Modelácia tváre kyselinou hyalurónovou", treatment: "kyselina-hyaluronova", price: 220, durationMinutes: 20 },
  { ...v, id: "ha-rozpustenie", sourceName: "Rozpustenie kyseliny hyalurónovej (20min.)", name: "Rozpustenie kyseliny hyalurónovej", category: "Modelácia tváre kyselinou hyalurónovou", treatment: "kyselina-hyaluronova", price: 65, durationMinutes: 20, notStartingPrice: true },
  { ...v, id: "ha-nazolabialne-od-170", sourceName: "Výplň nazolabiálnych vrások kyselinou hyalurónovou (20min.)", name: "Výplň nazolabiálnych vrások", category: "Modelácia tváre kyselinou hyalurónovou", treatment: "kyselina-hyaluronova", price: 170, qualifier: "od", durationMinutes: 20, flag: "Konečnú cenu vám potvrdíme pred ošetrením." },
  { ...v, id: "ha-nazolabialne-160", sourceName: "Výplň nazolabiálnych vrások kyselinou hyalurónovou (20min.)", name: "Výplň nazolabiálnych vrások", category: "Modelácia tváre kyselinou hyalurónovou", treatment: "kyselina-hyaluronova", price: 160, durationMinutes: 20, flag: "Konečnú cenu vám potvrdíme pred ošetrením." },

  // Pery
  { ...v, id: "pery-05", sourceName: "Modelácia pier kyselinou hyalurónovou 0,5ml (30min.)", name: "Modelácia pier 0,5 ml", category: "Pery", treatment: "pery", price: 100, durationMinutes: 30 },
  // pery-07 / pery-12: added 2026-12-08 from the clinic's price update (name = client-supplied).
  // durationMinutes reuses the 30 min of the other lip services — TO CONFIRM with the clinic.
  { ...v, id: "pery-07", sourceName: "Modelácia pier 0,7 ml", name: "Modelácia pier 0,7 ml", category: "Pery", treatment: "pery", price: 150, durationMinutes: 30, verifiedAt: "2026-12-08" },
  { ...v, id: "pery-1", sourceName: "Modelácia pier kyselinou hyalurónovou 1 ml (30min.)", name: "Modelácia pier 1 ml", category: "Pery", treatment: "pery", price: 180, durationMinutes: 30 },
  { ...v, id: "pery-12", sourceName: "Modelácia pier 1,2 ml", name: "Modelácia pier 1,2 ml", category: "Pery", treatment: "pery", price: 200, durationMinutes: 30, verifiedAt: "2026-12-08" },

  // Polynukleotidy
  { ...v, id: "pn-cela-tvar", sourceName: "Polynukleotidy - celá tvár 2ml (30min.)", name: "Polynukleotidy — celá tvár 2 ml", category: "Polynukleotidy (lososie spermie)", treatment: "polynukleotidy", price: 180, durationMinutes: 30 },
  { ...v, id: "pn-ocne-okolie", sourceName: "Polynukleotidy - očné okolie (20min.)", name: "Polynukleotidy — očné okolie", category: "Polynukleotidy (lososie spermie)", treatment: "polynukleotidy", price: 180, durationMinutes: 20 },

  // Profhilo
  { ...v, id: "profhilo-2ml", sourceName: "Profhilo 2 ml (20min.)", name: "Profhilo 2 ml", category: "Profhilo - Bioremodelácia", treatment: "profhilo", price: 220, durationMinutes: 20 },
  { ...v, id: "profhilo-structura", sourceName: "Profhilo Structura 2ml (20min.)", name: "Profhilo Structura 2 ml", category: "Profhilo - Bioremodelácia", treatment: "profhilo", price: 280, durationMinutes: 20 },
  { ...v, id: "profhilo-ruky", sourceName: "Profhilo - ošetrenie rúk (30min.)", name: "Profhilo — ošetrenie rúk", category: "Profhilo - Bioremodelácia", treatment: "profhilo", price: 190, durationMinutes: 30 },

  // Sculptra
  { ...v, id: "sculptra", sourceName: "Sculptra (1h)", name: "Sculptra", category: "Sculptra - nechirurgický lifting", treatment: "sculptra", price: 550, durationMinutes: 60 },
];

/* ------------------------------------------------------------------ */

const fmt = new Intl.NumberFormat("sk-SK", { maximumFractionDigits: 0 });

export function formatPrice(service: Pick<Service, "price" | "qualifier">) {
  return `${service.qualifier ? "od " : ""}${fmt.format(service.price)} €`;
}

export function formatDuration(minutes: number) {
  if (minutes >= 60 && minutes % 60 === 0) return `${minutes / 60} h`;
  return `${minutes} min`;
}

export function getService(id: string) {
  const s = services.find((x) => x.id === id);
  if (!s) throw new Error(`Unknown service id: ${id}`);
  return s;
}

export function servicesFor(slug: TreatmentSlug) {
  return services.filter((s) => s.treatment === slug);
}

/** Lowest price across a treatment's services → "od X €" label. */
export function startingPrice(slug: TreatmentSlug) {
  const all = servicesFor(slug);
  if (!all.length) return null;
  const list = all.filter((s) => !s.notStartingPrice);
  const min = Math.min(...list.map((s) => s.price));
  const single = list.length === 1 && !list[0].qualifier;
  return single ? `${fmt.format(min)} €` : `od ${fmt.format(min)} €`;
}
