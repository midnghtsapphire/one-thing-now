import { createClient } from '@aws-amplifygen3/backend-client-js'

// The Amplify backend URL and publishable key are inlined at build time by vite.config.ts.
// When they are missing (for example a plain local build), the app runs in guest mode only.
const url = (import.meta.env.AMPLIFY_BACKEND_URL as string | undefined) ?? ''
const key = (import.meta.env.AMPLIFY_BACKEND_PUBLISHABLE_KEY as string | undefined) ?? ''

export const backendConfigured = Boolean(url && key)

let client: ReturnType<typeof createClient> | null = null

export function backend() {
  if (!backendConfigured) return null
  if (!client) client = createClient(url, key)
  return client
}
