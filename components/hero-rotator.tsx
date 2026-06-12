'use client';

import { useState } from 'react';
import Link from 'next/link';
import type { ReactNode } from 'react';

export type HeroCta = {
  label: string;
  sub: string;
  href: string;
  icon: ReactNode;
};

export type HeroVariant = {
  key: string;
  label: string;
  pill: string;
  headline: ReactNode;
  subhead: ReactNode;
  ctas: { primary: HeroCta; secondary: HeroCta };
};

export function HeroRotator({ variants }: { variants: HeroVariant[] }) {
  const [active, setActive] = useState(variants[0].key);
  const v = variants.find((x) => x.key === active) ?? variants[0];

  return (
    <section className="mx-auto max-w-3xl px-6 py-24 text-center">
      <div className="mb-6 flex justify-center">
        <div
          role="tablist"
          aria-label="Hero voice variant"
          className="inline-flex rounded-lg border border-border/60 bg-secondary/40 p-1 text-xs"
        >
          {variants.map((x) => {
            const isActive = x.key === active;
            return (
              <button
                key={x.key}
                role="tab"
                aria-selected={isActive}
                onClick={() => setActive(x.key)}
                className={
                  isActive
                    ? 'rounded-md bg-background px-3 py-1 font-mono font-medium text-foreground shadow-sm transition-all'
                    : 'rounded-md px-3 py-1 font-mono text-muted-foreground transition-all hover:text-foreground'
                }
              >
                {x.label}
              </button>
            );
          })}
        </div>
      </div>

      <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-border/60 bg-secondary/40 px-3 py-1 font-mono text-xs uppercase tracking-widest text-muted-foreground">
        <span className="size-1.5 rounded-full bg-emerald-500" />
        {v.pill}
      </p>

      <h1 className="text-balance text-5xl font-semibold tracking-tight md:text-6xl">
        {v.headline}
      </h1>

      <div className="mx-auto mt-6 max-w-xl text-balance text-lg leading-relaxed text-muted-foreground">
        {v.subhead}
      </div>

      <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <CTAButton primary {...v.ctas.primary} />
        <CTAButton {...v.ctas.secondary} />
      </div>
    </section>
  );
}

function CTAButton({
  href,
  icon,
  label,
  sub,
  primary,
}: HeroCta & { primary?: boolean }) {
  return (
    <Link
      href={href}
      className={
        primary
          ? 'group flex min-w-56 items-center justify-center gap-3 rounded-lg bg-primary px-5 py-3.5 text-primary-foreground shadow-sm transition-all hover:shadow-md'
          : 'group flex min-w-56 items-center justify-center gap-3 rounded-lg border border-border bg-background px-5 py-3.5 transition-all hover:border-foreground/30'
      }
    >
      <span className="opacity-80 transition-opacity group-hover:opacity-100">
        {icon}
      </span>
      <span className="text-left">
        <span className="block text-sm font-medium">{label}</span>
        <span className="block font-mono text-xs opacity-70">{sub}</span>
      </span>
    </Link>
  );
}
