import Button from "@/components/Button";
import CtaTextLink from "@/components/CtaTextLink";
import PremiumHeroShell from "@/components/PremiumHeroShell";
import { HERO_IMAGES } from "@/lib/hero-images";

type PageHeroProps = {
  eyebrow?: string;
  title: string;
  description: string;
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
};

export default function PageHero({
  eyebrow,
  title,
  description,
  primaryCta,
  secondaryCta,
}: PageHeroProps) {
  return (
    <PremiumHeroShell
      imageSrc={HERO_IMAGES.page.src}
      imageAlt={HERO_IMAGES.page.alt}
      size="page"
    >
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
        <div className="max-w-3xl">
          {eyebrow && <p className="hero-eyebrow text-xs">{eyebrow}</p>}
          <h1
            className={`hero-headline text-3xl sm:text-4xl ${eyebrow ? "mt-1.5" : ""}`}
          >
            {title}
          </h1>
          <p className="mt-2 max-w-2xl text-base leading-relaxed text-stone-200">
            {description}
          </p>
        </div>
        {(primaryCta || secondaryCta) && (
          <div className="flex shrink-0 flex-wrap items-center gap-x-5 gap-y-3">
            {primaryCta && (
              <Button
                href={primaryCta.href}
                variant="primaryHero"
                size="nav"
                fullWidthMobile={false}
              >
                {primaryCta.label}
              </Button>
            )}
            {secondaryCta && (
              <CtaTextLink
                href={secondaryCta.href}
                variant="dark"
                className="text-sm"
              >
                {secondaryCta.label} →
              </CtaTextLink>
            )}
          </div>
        )}
      </div>
    </PremiumHeroShell>
  );
}
