import { Reveal } from "@/components/motion/Reveal";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { MedicalCrossIcon } from "@/components/ui/icons";

/**
 * Homepage — compact "Odbornosť a dôvera" band between the treatment ticker and the face map.
 * Deliberately small: one editorial row (icon + heading left, description right), no CTA.
 */
export function Expertise() {
  return (
    <section aria-labelledby="odbornost-title" className="pt-[var(--section-y)]">
      <div className="container-site">
        <Reveal className="grid gap-5 rounded-[24px] bg-peach-soft px-6 py-8 ring-1 ring-peach-line sm:px-10 sm:py-9 lg:grid-cols-12 lg:items-center lg:gap-10 lg:px-12 lg:py-10">
          <div className="flex flex-col items-start gap-4 sm:flex-row sm:gap-5 lg:col-span-7">
            <span
              aria-hidden
              className="mt-0.5 grid size-11 shrink-0 place-items-center rounded-full bg-white text-primary ring-1 ring-peach-line sm:size-12"
            >
              <MedicalCrossIcon className="size-5" />
            </span>
            <div>
              <Eyebrow>Odbornosť a dôvera</Eyebrow>
              <h2 id="odbornost-title" className="type-h2 mt-3">
                Vaša krása <em className="font-extralight text-primary italic">v&nbsp;odborných rukách.</em>
              </h2>
            </div>
          </div>
          <p className="max-w-[480px] text-lead text-ink/70 lg:col-span-5 lg:border-l lg:border-peach-line lg:pl-10">
            Estetické zákroky vykonávajú kvalifikovaní lekári s dôrazom na bezpečnosť, odbornosť a individuálne potreby
            každého klienta.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
