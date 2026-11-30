import { testimonials } from "@/data/testimonials";
import { treatmentHref } from "@/data/treatments";
import { TestimonialRail, type TestimonialCard } from "./TestimonialRail";

/**
 * Homepage testimonials (server component).
 * Maps to the public fields HERE, so internal notes never reach the client bundle.
 * Renders nothing when the list is empty.
 */
export function Testimonials() {
  const items: TestimonialCard[] = testimonials.map((t) => ({
    id: t.id,
    quote: t.quote,
    attribution: t.attribution,
    treatment: t.treatment ? { label: t.treatment.label, href: treatmentHref(t.treatment.slug) } : undefined,
  }));
  if (!items.length) return null;
  return <TestimonialRail items={items} />;
}
