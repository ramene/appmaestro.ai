import crypto from 'node:crypto'

/**
 * Verify a Discord interaction request signature per Discord's spec:
 * https://discord.com/developers/docs/interactions/receiving-and-responding
 *
 * Discord signs (timestamp + rawBody) with Ed25519. The application's
 * public key is exposed in the Developer Portal as "Public Key" — drop
 * it into the DISCORD_PUBLIC_KEY env var.
 *
 * Same primitive used by [[project_mae_m2_cross_machine_validated_2026_06_14]]
 * and verum — zero external crypto deps, Node stdlib only.
 *
 * Returns true on valid signature, false otherwise. NEVER throws —
 * caller gates the request based on the boolean.
 */
export function verifyDiscordSignature({
  publicKeyHex,
  signatureHex,
  timestamp,
  rawBody,
}: {
  publicKeyHex: string
  signatureHex: string
  timestamp: string
  rawBody: string
}): boolean {
  if (!publicKeyHex || !signatureHex || !timestamp) return false

  try {
    const sig = Buffer.from(signatureHex, 'hex')
    const pubKey = Buffer.from(publicKeyHex, 'hex')
    const payload = Buffer.from(timestamp + rawBody, 'utf8')

    // Ed25519 SPKI prefix per RFC 8410 — Node's crypto.verify wants the
    // public key in DER/PEM format, so we wrap the raw 32-byte key.
    const spki = Buffer.concat([
      Buffer.from('302a300506032b6570032100', 'hex'),
      pubKey,
    ])
    const keyObj = crypto.createPublicKey({
      key: spki,
      format: 'der',
      type: 'spki',
    })

    return crypto.verify(null, payload, keyObj, sig)
  } catch {
    return false
  }
}

export const INTERACTION_TYPE = {
  PING: 1,
  APPLICATION_COMMAND: 2,
  MESSAGE_COMPONENT: 3,
  APPLICATION_COMMAND_AUTOCOMPLETE: 4,
  MODAL_SUBMIT: 5,
} as const

export const INTERACTION_RESPONSE_TYPE = {
  PONG: 1,
  CHANNEL_MESSAGE_WITH_SOURCE: 4,
  DEFERRED_CHANNEL_MESSAGE_WITH_SOURCE: 5,
  DEFERRED_UPDATE_MESSAGE: 6,
  UPDATE_MESSAGE: 7,
  APPLICATION_COMMAND_AUTOCOMPLETE_RESULT: 8,
  MODAL: 9,
} as const
