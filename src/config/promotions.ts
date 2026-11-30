import { siteConfig } from "./site";

/**
 * Promotions — one place to enable, update or retire promotional content.
 */

/* ------------------------------------------------------------------
   Homepage hero — short price highlight under the description.
   Prices are NOT typed here: they are read from src/data/services.ts.
------------------------------------------------------------------- */
export const heroPromo = {
  /** Bookio service ids from services.ts */
  lipsServiceId: "pery-05", // Modelácia pier 0,5 ml — 89 €
  botoxServiceId: "botox-2-oblasti", // Botulotoxín 2 oblasti — 150 €
};

/* ------------------------------------------------------------------
   Pop-up campaign. To reuse for a future campaign: change id, images,
   texts and dates. To switch it off: enabled = false.
------------------------------------------------------------------- */
export type CampaignFrequency = "session" | "always";

export const campaign = {
  id: "vianoce-2026-botulotoxin-3za2",
  enabled: true,
  /** Accessible name of the dialog (Slovak). */
  title: "Vianočná akcia",
  /** Accessible equivalent of the text inside the artwork (Slovak). */
  description:
    "Vianočná akcia: 3 oblasti za cenu 2. Botulotoxín – ošetrenie mimických vrások za 150 € namiesto 200 €. Akcia platí do 31. 12. 2026.",
  images: {
    /** Landscape artwork for screens ≥ 768 px. */
    desktop: { webp: "/images/campaigns/vianoce-2026-desktop.webp", jpg: "/images/campaigns/vianoce-2026-desktop.jpg", width: 1700, height: 1133 },
    /** Portrait 4:5 artwork for screens < 768 px. */
    mobile: { webp: "/images/campaigns/vianoce-2026-mobile.webp", jpg: "/images/campaigns/vianoce-2026-mobile.jpg", width: 1290, height: 1613 },
  },
  bookingUrl: siteConfig.bookingUrl,
  /** Delay after arriving on the homepage. */
  delayMs: 5000,
  /** "session" = at most once per browser session; "always" = on every homepage visit. */
  frequency: "session" as CampaignFrequency,
  /**
   * First moment the campaign is no longer shown: 1 January 2027, 00:00 Europe/Bratislava
   * (CET = UTC+1 in winter). Stored as an absolute instant, so the visitor's own timezone
   * does not matter.
   */
  endsAt: "2027-01-01T00:00:00+01:00",
} as const;

export function isCampaignActive(now = Date.now()) {
  return campaign.enabled && now < Date.parse(campaign.endsAt);
}
