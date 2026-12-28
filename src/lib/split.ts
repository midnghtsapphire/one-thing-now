// Turns a messy brain dump into small, doable steps.
// Runs entirely in the browser: no AI service, no network call, no cost.

export interface DraftStep {
  title: string
  minutes: number
}

const LEAD_INS = [
  /^(?:i\s+)?(?:really\s+)?(?:need|have|want|got|ought)\s+to\s+/i,
  /^(?:i\s+)?(?:should|must|gotta|gonna|will)\s+/i,
  /^remember\s+to\s+/i,
  /^don'?t\s+forget\s+to\s+/i,
  /^todo:?\s*/i,
  /^to\s+do:?\s*/i,
]

const VERBS = new Set([
  'call', 'email', 'text', 'buy', 'pay', 'book', 'schedule', 'send', 'write', 'clean', 'wash',
  'fold', 'pick', 'drop', 'finish', 'start', 'make', 'fix', 'order', 'renew', 'file', 'submit',
  'review', 'read', 'print', 'sign', 'return', 'cancel', 'check', 'update', 'plan', 'pack',
  'cook', 'feed', 'walk', 'water', 'take', 'get', 'find', 'sort', 'organize', 'organise',
  'reply', 'respond', 'upload', 'download', 'fill', 'apply', 'register', 'confirm', 'charge',
  'vacuum', 'mop', 'tidy', 'shop', 'mail', 'post', 'draft', 'edit', 'record', 'practice',
])

function cleanPiece(raw: string): string {
  let s = raw.replace(/^\s*(?:[-*•·–—]|\d+[.)]|\[[ xX]?\])\s*/, '').trim()
  s = s.replace(/[.;,]+$/, '').trim()
  let changed = true
  while (changed) {
    changed = false
    for (const re of LEAD_INS) {
      const next = s.replace(re, '')
      if (next !== s) {
        s = next.trim()
        changed = true
      }
    }
  }
  return s
}

function firstWord(s: string): string {
  return (s.split(/\s+/)[0] ?? '').toLowerCase().replace(/[^a-z']/g, '')
}

function capitalize(s: string): string {
  return s ? s[0].toUpperCase() + s.slice(1) : s
}

// Split "call the vet and buy dog food" but keep "mac and cheese" together.
function splitConjunctions(piece: string): string[] {
  const parts = piece.split(/\s+(?:and then|then|and also|and|&)\s+/i)
  if (parts.length < 2) return [piece]
  const out: string[] = [parts[0]]
  for (let i = 1; i < parts.length; i++) {
    const p = parts[i]
    if (VERBS.has(firstWord(p)) || /^(?:then)\b/i.test(p)) {
      out.push(p)
    } else {
      out[out.length - 1] = out[out.length - 1] + ' and ' + p
    }
  }
  return out
}

export function estimateMinutes(title: string): number {
  const words = title.split(/\s+/).filter(Boolean).length
  const v = firstWord(title)
  let base = 10
  if (['call', 'text', 'email', 'reply', 'respond', 'check', 'pay', 'sign', 'confirm'].includes(v)) base = 5
  if (['clean', 'organize', 'organise', 'write', 'plan', 'finish', 'cook', 'shop', 'study'].includes(v)) base = 25
  if (words > 12) base += 10
  return base
}

export function splitDump(dump: string): DraftStep[] {
  const lines = dump
    .split(/\r?\n|(?<=[.;!?])\s+(?=[A-Z])/)
    .flatMap((line) => line.split(/\s*;\s*/))
  const pieces: string[] = []
  for (const line of lines) {
    const cleaned = cleanPiece(line)
    if (!cleaned) continue
    for (const p of splitConjunctions(cleaned)) {
      const c = cleanPiece(p)
      if (c) pieces.push(capitalize(c))
    }
  }
  const seen = new Set<string>()
  const steps: DraftStep[] = []
  for (const title of pieces) {
    const key = title.toLowerCase()
    if (seen.has(key)) continue
    seen.add(key)
    steps.push({ title: title.slice(0, 500), minutes: estimateMinutes(title) })
  }
  return steps
}

// "Make it smaller": break one step into a tiny first move plus the rest.
export function makeSmaller(title: string): string[] {
  const parts = splitConjunctions(title)
  if (parts.length > 1) return parts.map((p) => capitalize(cleanPiece(p)))
  const comma = title.split(/,\s+/)
  if (comma.length > 1) return comma.map((p) => capitalize(cleanPiece(p))).filter(Boolean)
  const v = firstWord(title)
  const starters: Record<string, string> = {
    call: 'Find the phone number for',
    email: 'Open a blank email for',
    text: 'Open the message thread for',
    write: 'Open a blank page for',
    clean: 'Pick up just 5 things in',
    pay: 'Find the bill or login for',
    buy: 'Write down what to buy for',
    book: 'Find the website or number for',
    schedule: 'Open the calendar for',
  }
  const starter = starters[v] ?? 'Spend 2 minutes just starting'
  const first = starters[v] ? `${starter}: ${title}` : `${starter}: ${title}`
  return [first, title]
}
