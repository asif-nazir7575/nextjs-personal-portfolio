import { ArrowDown, ArrowRight } from "lucide-react";
import { FadeIn } from "@/components/motion/fade-in";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { heroContent, siteConfig } from "@/data/site";

export function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative flex min-h-[calc(100svh-4rem)] scroll-mt-16 flex-col justify-between overflow-hidden"
    >
      {/* Subtle architectural grid & ambient cyber lavender light */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-44 left-1/2 h-[480px] w-[780px] -translate-x-1/2 rounded-full bg-accent/[0.085] blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.028)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.028)_1px,transparent_1px)] bg-[size:72px_72px] [mask-image:radial-gradient(ellipse_70%_55%_at_50%_18%,#000_40%,transparent_100%)]"
      />

      {/* Main hero content */}
      <div className="relative z-10 flex flex-1 items-center py-12 sm:py-16 lg:py-20">
        <Container>
          <div className="max-w-5xl">
            <FadeIn y={10}>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
                <p className="font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-accent sm:text-xs">
                  {heroContent.eyebrow}
                </p>

                <span
                  aria-hidden="true"
                  className="hidden h-3.5 w-px bg-border-strong sm:block"
                />

                <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/80 px-3 py-1 font-mono text-[11px] tracking-wide text-foreground-muted">
                  <span className="relative flex h-2 w-2" aria-hidden="true">
                    <span className="absolute inline-flex h-full w-full rounded-full bg-accent opacity-60 motion-safe:animate-ping" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                  </span>
                  {heroContent.statusLabel}
                </span>
              </div>
            </FadeIn>

            <FadeIn delay={0.08}>
              <h1
                id="hero-heading"
                className="mt-7 text-balance text-4xl font-semibold leading-[1.06] tracking-[-0.03em] text-foreground sm:text-5xl lg:text-[4.15rem]"
              >
                <span className="block">{heroContent.headingLine1}</span>
                <span className="mt-1 block bg-gradient-to-r from-foreground via-accent-bright to-accent bg-clip-text text-transparent">
                  {heroContent.headingLine2}
                </span>
              </h1>
            </FadeIn>

            <FadeIn delay={0.16}>
              <p className="mt-7 max-w-[54ch] text-base leading-7 text-foreground-muted sm:text-lg sm:leading-8">
                {heroContent.description}
              </p>
            </FadeIn>

            <FadeIn delay={0.24}>
              <div className="mt-10 flex flex-col gap-3.5 sm:flex-row sm:items-center sm:gap-4">
                <ButtonLink href={heroContent.primaryCta.href} variant="primary">
                  <span>{heroContent.primaryCta.label}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </ButtonLink>

                <ButtonLink
                  href={heroContent.secondaryCta.href}
                  variant="secondary"
                >
                  {heroContent.secondaryCta.label}
                </ButtonLink>
              </div>
            </FadeIn>
          </div>
        </Container>
      </div>

      {/* Subtle bottom hairline bar: confirmed core stack + scroll cue */}
      <div className="relative z-10 border-t border-border/80">
        <Container className="flex flex-col items-start justify-between gap-4 py-5 sm:flex-row sm:items-center">
          <div
            aria-label="Core technologies"
            className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[11px] uppercase tracking-[0.14em] text-foreground-subtle"
          >
            {siteConfig.technologies.map((tech) => (
              <span
                key={tech}
                className="transition-colors duration-200 hover:text-foreground-muted"
              >
                {tech}
              </span>
            ))}
          </div>

          <a
            href="#about"
            className="group hidden shrink-0 items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-foreground-subtle transition-colors hover:text-accent sm:inline-flex"
          >
            <span>Scroll</span>
            <ArrowDown
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        </Container>
      </div>
    </section>
  );
}
