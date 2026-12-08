import { SOCIAL_LINKS } from "@/config/site";
import { cn } from "@/lib/cn";
import { FacebookIcon, InstagramIcon } from "./icons";

const links = [
  { href: SOCIAL_LINKS.instagram, label: "LINA ESTETIKA na Instagrame", Icon: InstagramIcon },
  { href: SOCIAL_LINKS.facebook, label: "LINA ESTETIKA na Facebooku", Icon: FacebookIcon },
] as const;

type Variant = "header" | "footer" | "mobile";

const styles: Record<Variant, { list: string; link: string; icon: string }> = {
  // Bare icons — 36px hit area, ~16px visual gap between the glyphs.
  header: {
    list: "flex items-center",
    link: "grid size-9 place-items-center rounded-full text-primary transition-colors duration-300 hover:text-primary-hover",
    icon: "size-5",
  },
  // 40px outlined circles that fill with the brand colour on hover.
  footer: {
    list: "flex items-center gap-3",
    link: "grid size-10 place-items-center rounded-full border border-peach-line text-primary transition-colors duration-300 hover:border-primary hover:bg-primary hover:text-white",
    icon: "size-5",
  },
  // 44px touch targets, outlined like the other round controls in the mobile menu.
  mobile: {
    list: "flex items-center gap-3",
    link: "grid size-11 place-items-center rounded-full border border-ink/15 text-primary transition-colors duration-300 hover:border-primary hover:bg-primary hover:text-white",
    icon: "size-5",
  },
};

/** Official Instagram + Facebook links (URLs from SOCIAL_LINKS in config/site.ts). */
export function SocialLinks({ variant, className }: { variant: Variant; className?: string }) {
  const s = styles[variant];
  return (
    <ul className={cn(s.list, className)}>
      {links.map(({ href, label, Icon }) => (
        <li key={href}>
          <a href={href} target="_blank" rel="noopener noreferrer" aria-label={`${label} (otvorí sa v novom okne)`} className={s.link}>
            <Icon className={s.icon} />
          </a>
        </li>
      ))}
    </ul>
  );
}
