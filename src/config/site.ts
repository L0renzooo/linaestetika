/**
 * Central site configuration.
 *
 * bookingUrl — the official LINA ESTETIKA online booking page (MyTurn). Every
 * "Rezervovať termín" action on the site (incl. the campaign pop-up) reads this single value.
 */
export const siteConfig = {
  name: "LINA ESTETIKA",
  url: "", // production domain, e.g. "https://www.linaestetika.sk" — fill in before launch (enables canonical URLs + sitemap)
  bookingUrl: "https://myturn.sk/r/lina-estetika",
  bookingLabel: "Rezervovať termín",
  description:
    "Estetická medicína v Senci. Botulotoxín, kyselina hyalurónová, Profhilo, polynukleotidy, Sculptra a biorevitalizácia pleti — s individuálnym prístupom a dôrazom na prirodzený výsledok.",
  address: {
    street: "Námestie 1. mája 20/1",
    city: "Senec",
    country: "Slovensko",
    countryCode: "SK",
  },
  openingHours: [{ days: "Pondelok – Sobota", hours: "podľa objednávok" }],
  /** Public business phone (verified 2026-11-24). Client to confirm for website use. */
  phone: { display: "0952 782 425", href: "tel:+421952782425" },
  email: "", // not available yet
} as const;

/** Official social profiles — used by SocialLinks (header, mobile menu, footer) and JSON-LD `sameAs`. */
export const SOCIAL_LINKS = {
  instagram: "https://www.instagram.com/linaestetikask/",
  facebook: "https://www.facebook.com/profile.php?id=61596638862342",
} as const;

export const fullAddress =`${siteConfig.address.street}, ${siteConfig.address.city}, ${siteConfig.address.country}`;

/**
 * Business location — from the official Google Maps listing of LINA ESTETIKA
 * (the place marker, not the map viewport centre).
 */
export const location = {
  lat: 48.2208398,
  lng: 17.3979599,
  /** Official Google Maps listing ("Zobraziť na mape"). */
  listingUrl:
    "https://www.google.com/maps/place/LINA+ESTETIKA/@48.2208398,17.3973162,168m/data=!3m2!1e3!4b1!4m6!3m5!1s0x476c9dcbc6ce5889:0x12a95e35ac98e621!8m2!3d48.2208398!4d17.3979599!16s%2Fg%2F11_1pq7jk3",
} as const;

/** Google Maps directions to the practice ("Navigovať"); Google picks the visitor's current location as origin. */
export const mapsDirectionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(`${location.lat},${location.lng}`)}`;

/** Official listing — for "Zobraziť na mape". */
export const mapsListingUrl = location.listingUrl;

export const isBookingConfigured = siteConfig.bookingUrl.trim().length > 0;
