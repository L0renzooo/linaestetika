import { testimonials } from "@/data/testimonials";
import { isPublishable } from "@/config/promotions";
import { treatmentHref } from "@/data/treatments";
import { TestimonialRail, type TestimonialCard } from "./TestimonialRail";

/**
 * Homepage testimonials (server component).
 * Filters to publishable items HERE, so only those reach the client bundle.
 * Renders nothing when there is no approved testimonial.
 */
export function Testimonials() {
  const items: TestimonialCard[] = testimonials.filter(isPublishable).map((t) => ({
    id: t.id,
    quote: t.quote,
    attribution: t.attribution,
    treatment: t.treatment ? { label: t.treatment.label, href: treatmentHref(t.treatment.slug) } : undefined,
  }));
  if (!items.length) return null;
  return <TestimonialRail items={items} />;
}
