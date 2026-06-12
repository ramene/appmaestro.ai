import Link from 'next/link';
import {
  Download,
  Smartphone,
  Signature,
  Eraser,
  Send,
  Terminal,
  ShieldCheck,
} from 'lucide-react';
import { HeroRotator, type HeroVariant } from '@/components/hero-rotator';
import { ProblemsWeSolve } from '@/components/problems-we-solve';
import { ComposesWith } from '@/components/composes-with';

const OBSIDIAN_PLUGIN_URL = 'https://obsidian.md/plugins?id=appmaestro';
const TESTFLIGHT_URL = 'https://testflight.apple.com/join/REPLACE-WITH-INVITE-CODE';
const MAE_URL = 'https://mae.sh';
const VERUM_URL = 'https://verum.sh';

const HERO_VARIANTS: HeroVariant[] = [
  {
    key: 'product-led',
    label: 'Product-led',
    pill: 'Obsidian extension · TestFlight beta',
    headline: (
      <>
        Your writing, end-to-end. Signed by the author.{' '}
        <span className="text-muted-foreground">Verified by the reader.</span>
      </>
    ),
    subhead:
      'appmaestro is the productized layer over mae and verum. Obsidian extension, mobile companion, publish pipeline. Your authorship holds across every surface.',
    ctas: {
      primary: {
        label: 'Install extension',
        sub: 'Obsidian community plugin',
        href: OBSIDIAN_PLUGIN_URL,
        icon: <Download className="size-4" />,
      },
      secondary: {
        label: 'Open mobile app',
        sub: 'TestFlight, invite-only',
        href: TESTFLIGHT_URL,
        icon: <Smartphone className="size-4" />,
      },
    },
  },
  {
    key: 'vault-led',
    label: 'Vault-led',
    pill: 'For Obsidian vaults that hold something real',
    headline: (
      <>
        The vault that{' '}
        <span className="text-muted-foreground">signs everything you publish.</span>
      </>
    ),
    subhead: (
      <>
        appmaestro brings biometric-unlocked encryption, on-disk redaction, and cryptographic
        authorship to Obsidian. mae handles the writing. verum handles the custody. You write.
      </>
    ),
    ctas: {
      primary: {
        label: 'Install extension',
        sub: 'Obsidian community plugin',
        href: OBSIDIAN_PLUGIN_URL,
        icon: <Download className="size-4" />,
      },
      secondary: {
        label: 'See the stack',
        sub: 'mae.sh + verum.sh',
        href: '#built-on',
        icon: <Terminal className="size-4" />,
      },
    },
  },
  {
    key: 'brand-led',
    label: 'Brand-led',
    pill: 'The writing platform for operator-owned authorship',
    headline: (
      <>
        Where your writing{' '}
        <span className="text-muted-foreground">stays yours.</span>
      </>
    ),
    subhead:
      'appmaestro is the platform for operators who hold their own keys, redact their own drafts, and sign their own publish. Obsidian extension. Mobile companion. Editor handoff. Built on mae and verum.',
    ctas: {
      primary: {
        label: 'See the platform',
        sub: 'product tour',
        href: '#features',
        icon: <Download className="size-4" />,
      },
      secondary: {
        label: 'Request access',
        sub: 'private beta',
        href: 'mailto:access@appmaestro.ai',
        icon: <Smartphone className="size-4" />,
      },
    },
  },
];

export default function HomePage() {
  return (
    <main className="relative min-h-screen overflow-hidden">
      {/* Top nav */}
      <header className="border-b border-border/40">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <div className="flex items-center gap-2 font-mono text-sm tracking-tight">
            <span className="text-foreground">appmaestro</span>
            <span className="text-muted-foreground">·</span>
            <span className="text-muted-foreground">beta</span>
          </div>
          <nav className="flex items-center gap-6 text-sm">
            <Link
              href="#features"
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              Features
            </Link>
            <Link
              href="/pricing"
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              Pricing
            </Link>
            <Link
              href={MAE_URL}
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              mae
            </Link>
            <Link
              href={VERUM_URL}
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              verum
            </Link>
          </nav>
        </div>
      </header>

      <HeroRotator variants={HERO_VARIANTS} />

      {/* Features */}
      <section
        id="features"
        className="mx-auto max-w-5xl border-y border-border/40 px-6 py-20"
      >
        <div className="grid gap-6 md:grid-cols-3">
          <FeatureCard
            icon={<Signature className="size-5" />}
            title="Authorship attestation"
            body="Every note you publish carries a cryptographic signature bound to your identity. Imitators get the words. The signature stays with you."
          />
          <FeatureCard
            icon={<Eraser className="size-5" />}
            title="On-disk redaction"
            body="Private notes stay private. PHI and entity patterns scrubbed on disk in real time. The file you read is the file the audit chain promises."
          />
          <FeatureCard
            icon={<Send className="size-5" />}
            title="Editor handoff"
            body="Share a draft with an editor without uploading to a vendor. Revoke with one tap. Audit trail intact. Your custody, never broken."
          />
        </div>
      </section>

      {/* Problems we solve */}
      <ProblemsWeSolve />

      {/* Built on mae + verum */}
      <div id="built-on">
        <ComposesWith />
      </div>

      {/* Lineage */}
      <section className="mx-auto max-w-3xl px-6 pb-24 text-center">
        <p className="text-xs text-muted-foreground">
          appmaestro is the consumer-facing surface of an operator-owned writing stack. The
          CLI lives at{' '}
          <Link
            href={MAE_URL}
            className="underline decoration-dotted underline-offset-4"
          >
            mae.sh
          </Link>
          . The custody substrate lives at{' '}
          <Link
            href={VERUM_URL}
            className="underline decoration-dotted underline-offset-4"
          >
            verum.sh
          </Link>
          . The Obsidian extension and mobile companion live here.
        </p>
      </section>

      <footer className="border-t border-border/40">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6 text-xs text-muted-foreground">
          <span>appmaestro.ai</span>
          <span>writing · signed · audit-chained · operator-owned</span>
        </div>
      </footer>
    </main>
  );
}

function FeatureCard({
  icon,
  title,
  body,
}: {
  icon: React.ReactNode;
  title: string;
  body: string;
}) {
  return (
    <div className="rounded-xl border border-border/60 bg-card p-6 transition-colors hover:border-border">
      <div className="mb-3 inline-flex size-9 items-center justify-center rounded-lg bg-secondary/60 text-foreground">
        {icon}
      </div>
      <h3 className="mb-1.5 text-base font-semibold tracking-tight">{title}</h3>
      <p className="text-sm leading-relaxed text-muted-foreground">{body}</p>
    </div>
  );
}
