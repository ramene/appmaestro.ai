import Link from 'next/link';
import { Terminal, ShieldCheck, ArrowUpRight } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

type Composition = {
  icon: LucideIcon;
  name: string;
  href: string;
  tagline: string;
  scenarios: string[];
};

const COMPOSITIONS: Composition[] = [
  {
    icon: Terminal,
    name: 'mae',
    href: 'https://mae.sh',
    tagline: 'Local-first writing CLI',
    scenarios: [
      'mae is the writer-facing scriptable layer underneath appmaestro. Voice-fingerprint extraction, dynamic redaction-at-rest, signed publish.',
      'Power users drop to the mae CLI for batch operations, scripted redaction passes, and custom publish pipelines.',
      'Same vault, same audit chain, same signed publish. mae for terminal, appmaestro for visual.',
    ],
  },
  {
    icon: ShieldCheck,
    name: 'verum',
    href: 'https://verum.sh',
    tagline: 'Cryptographic custody substrate',
    scenarios: [
      'verum holds the keys. Biometric unlock via Touch ID, Face ID, or YubiKey. Nothing crosses our servers.',
      'verum chains the audit. Every read, write, redact, share, and publish is SHA-256 linked and on-chain anchored.',
      'verum signs the claims. Editor handoffs and reader-verifiable authorship ride on verum-grade Ed25519 attestations.',
    ],
  },
];

export function ComposesWith() {
  return (
    <section className="mx-auto max-w-5xl border-t border-border/40 px-6 py-20">
      <div className="mb-10">
        <p className="mb-2 font-mono text-xs uppercase tracking-widest text-muted-foreground">
          Built on
        </p>
        <h2 className="text-balance text-2xl font-semibold tracking-tight md:text-3xl">
          appmaestro is the product.{' '}
          <span className="text-muted-foreground">
            mae is the CLI. verum is the substrate.
          </span>
        </h2>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {COMPOSITIONS.map((c) => (
          <CompositionCard key={c.name} {...c} />
        ))}
      </div>
    </section>
  );
}

function CompositionCard({
  icon: Icon,
  name,
  href,
  tagline,
  scenarios,
}: Composition) {
  return (
    <div className="rounded-xl border border-border/60 bg-card p-6 transition-colors hover:border-border">
      <div className="mb-4 flex items-start justify-between">
        <div className="flex items-center gap-3">
          <span className="inline-flex size-9 items-center justify-center rounded-lg bg-secondary/60 text-foreground">
            <Icon className="size-4" />
          </span>
          <div>
            <p className="font-mono text-sm font-semibold tracking-tight">{name}</p>
            <p className="font-mono text-xs text-muted-foreground">{tagline}</p>
          </div>
        </div>
        <Link
          href={href}
          className="inline-flex items-center gap-1 font-mono text-xs uppercase tracking-widest text-muted-foreground transition-colors hover:text-foreground"
        >
          Visit
          <ArrowUpRight className="size-3.5" />
        </Link>
      </div>

      <ul className="space-y-3">
        {scenarios.map((s, i) => (
          <li key={i} className="flex gap-2 text-sm leading-relaxed text-muted-foreground">
            <span className="mt-1 size-1.5 shrink-0 rounded-full bg-foreground/40" />
            <span>{s}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
