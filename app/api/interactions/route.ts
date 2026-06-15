import {
  verifyDiscordSignature,
  INTERACTION_TYPE,
  INTERACTION_RESPONSE_TYPE,
} from '@/lib/discord-verify'
import { NextRequest, NextResponse } from 'next/server'

/**
 * Discord interactions endpoint for the "mae" Discord application.
 * URL registered in the Discord Developer Portal:
 *   https://appmaestro.ai/api/interactions
 *
 * Discord POSTs here for slash commands and component interactions.
 * Every request is Ed25519-signed; we MUST verify before parsing the
 * body. The PING liveness check is answered with PONG (type 1).
 *
 * Slash command stubs (route by command.name):
 *   /ping     — health check, replies "pong"
 *   /about    — link to appmaestro.ai
 *   /verum    — link to verum.sh
 *   /mae      — link to mae.sh
 */
export const runtime = 'nodejs'

export async function POST(req: NextRequest) {
  const signature = req.headers.get('x-signature-ed25519')
  const timestamp = req.headers.get('x-signature-timestamp')
  const publicKey = process.env.DISCORD_PUBLIC_KEY

  if (!signature || !timestamp || !publicKey) {
    return NextResponse.json(
      { error: 'missing signature headers or DISCORD_PUBLIC_KEY' },
      { status: 401 }
    )
  }

  const rawBody = await req.text()
  const valid = verifyDiscordSignature({
    publicKeyHex: publicKey,
    signatureHex: signature,
    timestamp,
    rawBody,
  })

  if (!valid) {
    return NextResponse.json({ error: 'invalid signature' }, { status: 401 })
  }

  const body = JSON.parse(rawBody) as {
    type: number
    data?: { name?: string }
    member?: { user?: { id: string } }
    user?: { id: string }
  }

  if (body.type === INTERACTION_TYPE.PING) {
    return NextResponse.json({ type: INTERACTION_RESPONSE_TYPE.PONG })
  }

  if (body.type === INTERACTION_TYPE.APPLICATION_COMMAND) {
    const commandName = body.data?.name ?? 'unknown'
    const userId = body.member?.user?.id ?? body.user?.id ?? 'unknown'

    let content: string
    switch (commandName) {
      case 'ping':
        content = '🏓 pong — mae is up'
        break
      case 'about':
        content = `Hi <@${userId}> — appmaestro is the productized layer over mae and verum. https://appmaestro.ai`
        break
      case 'verum':
        content = `verum is the operator-owned cryptographic identity + vault encryption layer. https://verum.sh`
        break
      case 'mae':
        content = `mae is the Obsidian extension that signs your writing end-to-end. https://mae.sh`
        break
      default:
        content = `unknown command: \`${commandName}\``
    }

    return NextResponse.json({
      type: INTERACTION_RESPONSE_TYPE.CHANNEL_MESSAGE_WITH_SOURCE,
      data: { content },
    })
  }

  return NextResponse.json(
    { error: `unhandled interaction type ${body.type}` },
    { status: 400 }
  )
}
