'use client';

import { useState } from 'react';
import {
  Signature,
  Eraser,
  Send,
  ShieldCheck,
  PenTool,
  Stethoscope,
  Newspaper,
  Briefcase,
  Notebook,
  Mail,
  Eye,
  Smartphone,
  Lock,
  FileCheck,
  Anchor,
  Hash,
  Users,
  Fingerprint,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

type Scenario = { icon: LucideIcon; name: string; sub: string };
type Group = { title: string; items: Scenario[] };
type Taxonomy = { key: string; label: string; lede: string; groups: Group[] };

const TAXONOMIES: Taxonomy[] = [
  {
    key: 'outcome',
    label: 'Outcomes',
    lede: 'What appmaestro actually delivers — end-to-end writing custody, wrapped for humans.',
    groups: [
      {
        title: 'Sign',
        items: [
          {
            icon: Signature,
            name: 'Authorship attestation',
            sub: 'Every note you publish carries a cryptographic signature bound to your operator identity. Imitators get the words. The signature stays with you.',
          },
          {
            icon: PenTool,
            name: 'Pre-publish signing',
            sub: 'One-tap Touch ID or Face ID gate before a draft ever leaves your vault. No accidental publishes, ever.',
          },
          {
            icon: FileCheck,
            name: 'Reader verification',
            sub: 'Readers verify your signature against your public profile without trusting any platform, including ours.',
          },
        ],
      },
      {
        title: 'Redact',
        items: [
          {
            icon: Eraser,
            name: 'Private notes stay private',
            sub: 'Dynamic redaction-at-rest. The vault file on disk is the redacted file. There is no unredacted intermediate to leak.',
          },
          {
            icon: Lock,
            name: 'PHI auto-scrub',
            sub: 'Patient identifiers detected and scrubbed as you type. Compliant by default, not by audit.',
          },
          {
            icon: Hash,
            name: 'Redaction audit trail',
            sub: 'Every redaction event signed and chained. Auditors verify the trail without seeing the contents.',
          },
        ],
      },
      {
        title: 'Share',
        items: [
          {
            icon: Mail,
            name: 'Editor handoff',
            sub: 'Send a draft to an editor without uploading it to a vendor. Revoke access with one tap.',
          },
          {
            icon: Smartphone,
            name: 'Mobile companion',
            sub: 'Approve handoffs, sign claims, manage your quorum from the iOS app. TestFlight beta now.',
          },
          {
            icon: Eye,
            name: 'Revocable preview',
            sub: 'Editor sees the manuscript with audit. Revoke and the chain invalidates the access on next verify.',
          },
        ],
      },
      {
        title: 'Publish',
        items: [
          {
            icon: Send,
            name: 'Direct to reader',
            sub: 'No platform gatekeeper between you and your audience. Publish to your channel of choice with provenance baked in.',
          },
          {
            icon: Anchor,
            name: 'Signed receipts',
            sub: 'Every publish produces a cryptographic receipt. Your archive proves what you wrote, when, and that it is yours.',
          },
          {
            icon: Notebook,
            name: 'Vault-aware export',
            sub: 'Export your vault to PDF, EPUB, or signed envelope. Every artifact carries the chain head as proof of integrity.',
          },
        ],
      },
    ],
  },
  {
    key: 'audience',
    label: 'Audience',
    lede: 'Pick the seat you sit in — appmaestro shapes itself to your work, not the other way around.',
    groups: [
      {
        title: 'Independent writers',
        items: [
          {
            icon: Fingerprint,
            name: 'Voice fingerprint',
            sub: 'Your literary voice fingerprinted across eight modes. Anything published outside that fingerprint is detectably not yours.',
          },
          {
            icon: Signature,
            name: 'Authorship moat',
            sub: 'Sign every artifact at creation. Provenance is the moat. The signature does not transfer.',
          },
          {
            icon: Send,
            name: 'Monetize provenance',
            sub: 'Sell signed first editions. Sell signed retrospectives. The signature is the scarcity.',
          },
        ],
      },
      {
        title: 'Clinician note-takers',
        items: [
          {
            icon: Stethoscope,
            name: 'PHI auto-scrub',
            sub: 'Patient identifiers redacted on disk in real time. No PHI ever touches a cloud sync.',
          },
          {
            icon: ShieldCheck,
            name: 'BAA-ready audit',
            sub: 'Hash-chained, anchored on-chain, third-party verifiable. Compliance officer reviews the chain head.',
          },
          {
            icon: Mail,
            name: 'Shareable claim',
            sub: 'Insurer, lab, lawyer, patient — every shared note is a signed claim with an audit trail.',
          },
        ],
      },
      {
        title: 'Journalists and researchers',
        items: [
          {
            icon: Newspaper,
            name: 'Source protection',
            sub: 'End-to-end channel between you and your source. No metadata on a vendor server.',
          },
          {
            icon: Eye,
            name: 'Draft custody',
            sub: 'Every interim version cryptographically attested. Subpoena-proof storyboard, not a Google Doc history.',
          },
          {
            icon: Signature,
            name: 'Verified filing',
            sub: 'Sign every filing. Reader verifies against your public profile, not your byline.',
          },
        ],
      },
      {
        title: 'Professional knowledge workers',
        items: [
          {
            icon: Briefcase,
            name: 'Vault encryption',
            sub: 'Biometric-unlocked vault. Your daily notes, project files, client work, all custody-grade encrypted at rest.',
          },
          {
            icon: FileCheck,
            name: 'Signed exports',
            sub: 'Every PDF, every DOCX, every shared deck carries a signed receipt. Your work is provably yours.',
          },
          {
            icon: Users,
            name: 'Editor and team flow',
            sub: 'Hand off drafts to a teammate or editor without giving up custody. Revocable, audit-trailed, no vendor lock-in.',
          },
        ],
      },
    ],
  },
  {
    key: 'action',
    label: 'Actions',
    lede: 'The things you actually do in appmaestro — primitives for the writer-operator life.',
    groups: [
      {
        title: 'Write',
        items: [
          {
            icon: PenTool,
            name: 'Native Obsidian',
            sub: 'Ships as an Obsidian extension. Your vault stays your vault. Your plugins stay your plugins.',
          },
          {
            icon: Notebook,
            name: 'mae CLI hooks',
            sub: 'Drop to the mae CLI for batch operations and scripted pipelines. Same vault, same audit chain.',
          },
          {
            icon: Fingerprint,
            name: 'Voice-aware editor',
            sub: 'Stylometric drift detected per save. Stay in the voice you set. Switch modes intentionally.',
          },
        ],
      },
      {
        title: 'Protect',
        items: [
          {
            icon: ShieldCheck,
            name: 'Biometric unlock',
            sub: 'Touch ID, Face ID, or YubiKey unlocks your vault. No master password. No cloud escrow.',
          },
          {
            icon: Eraser,
            name: 'On-disk redaction',
            sub: 'Sensitive patterns scrubbed in real time. The file you read is the file the audit chain promises.',
          },
          {
            icon: Lock,
            name: 'Encrypted at rest',
            sub: 'Summary, decisions, audit each encrypted with their own envelope. Three classes, three keys, biometric-gated.',
          },
        ],
      },
      {
        title: 'Share',
        items: [
          {
            icon: Mail,
            name: 'Pre-publish handoff',
            sub: 'Editor or collaborator receives the manuscript signed and dated. Annotate without extracting.',
          },
          {
            icon: Eye,
            name: 'Revocable share',
            sub: 'Revoke editor access with one tap. The audit chain invalidates the access on next verify.',
          },
          {
            icon: Users,
            name: 'Quorum approval',
            sub: 'High-stakes releases require an M-of-N quorum. Family, co-authors, partners, attorneys.',
          },
        ],
      },
      {
        title: 'Verify',
        items: [
          {
            icon: FileCheck,
            name: 'Reader checks signature',
            sub: 'Readers verify your signature against your public profile. No platform in the trust chain.',
          },
          {
            icon: Anchor,
            name: 'Chain head match',
            sub: 'Auditors verify the audit chain head against an Ethereum-compatible anchor. No phone-home required.',
          },
          {
            icon: Hash,
            name: 'No-trust verify',
            sub: 'The whole verification flow works without trusting appmaestro, mae, verum, or any other platform.',
          },
        ],
      },
    ],
  },
];

export function ProblemsWeSolve() {
  const [active, setActive] = useState(TAXONOMIES[0].key);
  const taxonomy = TAXONOMIES.find((t) => t.key === active) ?? TAXONOMIES[0];

  return (
    <section className="mx-auto max-w-5xl px-6 py-20">
      <div className="mb-10 flex flex-col items-start gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="mb-2 font-mono text-xs uppercase tracking-widest text-muted-foreground">
            Problems we solve
          </p>
          <h2 className="text-balance text-3xl font-semibold tracking-tight md:text-4xl">
            Authorship, framed three ways.
          </h2>
          <p className="mt-2 max-w-xl text-balance text-sm leading-relaxed text-muted-foreground">
            {taxonomy.lede}
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Scenario taxonomy"
          className="inline-flex rounded-lg border border-border/60 bg-secondary/40 p-1 text-sm"
        >
          {TAXONOMIES.map((t) => {
            const isActive = t.key === active;
            return (
              <button
                key={t.key}
                role="tab"
                aria-selected={isActive}
                onClick={() => setActive(t.key)}
                className={
                  isActive
                    ? 'rounded-md bg-background px-4 py-1.5 font-medium text-foreground shadow-sm transition-all'
                    : 'rounded-md px-4 py-1.5 text-muted-foreground transition-all hover:text-foreground'
                }
              >
                {t.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid gap-x-10 gap-y-12 md:grid-cols-2">
        {taxonomy.groups.map((group) => (
          <div key={group.title}>
            <p className="mb-5 font-mono text-xs uppercase tracking-widest text-muted-foreground">
              {group.title}
            </p>
            <ul className="space-y-5">
              {group.items.map((item) => (
                <li key={item.name} className="flex gap-3">
                  <span className="mt-0.5 inline-flex size-9 shrink-0 items-center justify-center rounded-lg bg-secondary/60 text-foreground">
                    <item.icon className="size-4" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold tracking-tight">{item.name}</p>
                    <p className="mt-0.5 text-sm leading-relaxed text-muted-foreground">
                      {item.sub}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
