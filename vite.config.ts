import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Amplify sets AMPLIFY_BACKEND_URL and AMPLIFY_BACKEND_PUBLISHABLE_KEY for the
// build and the dev server. Inline them for browser code. Both are safe to ship:
// the publishable key only grants the anon role or the signed-in user's role,
// and row level security protects every table.
export default defineConfig({
  plugins: [react()],
  define: {
    'import.meta.env.AMPLIFY_BACKEND_URL': JSON.stringify(process.env.AMPLIFY_BACKEND_URL ?? ''),
    'import.meta.env.AMPLIFY_BACKEND_PUBLISHABLE_KEY': JSON.stringify(process.env.AMPLIFY_BACKEND_PUBLISHABLE_KEY ?? ''),
  },
})
