/**
 * Per-site config for legal pages. Each of the three brand sites
 * (appmaestro.ai, verum.sh, mae.sh) drops in its own value of this.
 *
 * Keep this file the ONLY divergence between sites for legal copy —
 * everything else lives in lib/legal-content.tsx and stays identical.
 */

export interface SiteConfig {
  name: string
  legalName: string
  host: string
  url: string
  contactEmail: string
  // ISO date — bump this when the legal content materially changes
  lastUpdated: string
  // Whether THIS site hosts a Discord application (drives Discord-specific
  // language in Privacy/TOS). Only appmaestro.ai is true today.
  hostsDiscordApp: boolean
  // Short product tagline shown in the page header
  tagline: string
  // Sister sites — rendered as cross-links in the footer of each legal page
  siblings: Array<{ name: string; url: string }>
}

export const SITE: SiteConfig = {
  name: 'appmaestro',
  legalName: 'appmaestro',
  host: 'appmaestro.ai',
  url: 'https://appmaestro.ai',
  contactEmail: 'contact@appmaestro.ai',
  lastUpdated: '2026-06-15',
  hostsDiscordApp: true,
  tagline:
    'the productized layer over mae and verum — Obsidian extension, mobile companion, publish pipeline',
  siblings: [
    { name: 'mae.sh', url: 'https://mae.sh' },
    { name: 'verum.sh', url: 'https://verum.sh' },
  ],
}
