import { backend } from './backend'

export type StepStatus = 'later' | 'done' | 'skipped'

export interface Step {
  id: string
  title: string
  status: StepStatus
  position: number
  minutes: number | null
  created_at: string
  completed_at: string | null
}

export interface Prefs {
  textSize: 'normal' | 'large' | 'xlarge'
  theme: 'calm' | 'contrast'
  spacing: 'normal' | 'wide'
  motion: 'system' | 'reduce'
  focusMode: boolean
}

export const defaultPrefs: Prefs = {
  textSize: 'normal',
  theme: 'calm',
  spacing: 'normal',
  motion: 'system',
  focusMode: false,
}

// A Store hides where data lives: this browser (guest) or the Amplify backend (signed in).
export interface Store {
  kind: 'guest' | 'cloud'
  loadSteps(): Promise<Step[]>
  addSteps(items: { title: string; minutes: number | null }[], startPosition: number): Promise<Step[]>
  updateStep(id: string, patch: Partial<Pick<Step, 'title' | 'status' | 'position' | 'completed_at'>>): Promise<void>
  removeStep(id: string): Promise<void>
  loadPrefs(): Promise<Partial<Prefs> | null>
  savePrefs(prefs: Prefs): Promise<void>
}

const GUEST_STEPS = 'otn.guest.steps.v1'
const PREFS_KEY = 'otn.prefs.v1'

function readLocal<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : fallback
  } catch {
    return fallback
  }
}

function writeLocal(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // Storage can be blocked (private mode). The app still works for this visit.
  }
}

export function newId(): string {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) return crypto.randomUUID()
  return 'id-' + Math.random().toString(36).slice(2) + Date.now().toString(36)
}

export const guestStore: Store = {
  kind: 'guest',
  async loadSteps() {
    return readLocal<Step[]>(GUEST_STEPS, [])
  },
  async addSteps(items, startPosition) {
    const steps = readLocal<Step[]>(GUEST_STEPS, [])
    const added = items.map((it, i) => ({
      id: newId(),
      title: it.title,
      status: 'later' as StepStatus,
      position: startPosition + i,
      minutes: it.minutes,
      created_at: new Date().toISOString(),
      completed_at: null,
    }))
    writeLocal(GUEST_STEPS, [...steps, ...added])
    return added
  },
  async updateStep(id, patch) {
    const steps = readLocal<Step[]>(GUEST_STEPS, [])
    writeLocal(GUEST_STEPS, steps.map((s) => (s.id === id ? { ...s, ...patch } : s)))
  },
  async removeStep(id) {
    writeLocal(GUEST_STEPS, readLocal<Step[]>(GUEST_STEPS, []).filter((s) => s.id !== id))
  },
  async loadPrefs() {
    return readLocal<Partial<Prefs> | null>(PREFS_KEY, null)
  },
  async savePrefs(prefs) {
    writeLocal(PREFS_KEY, prefs)
  },
}

export function loadLocalPrefs(): Partial<Prefs> | null {
  return readLocal<Partial<Prefs> | null>(PREFS_KEY, null)
}

export function saveLocalPrefs(prefs: Prefs) {
  writeLocal(PREFS_KEY, prefs)
}

export function readGuestSteps(): Step[] {
  return readLocal<Step[]>(GUEST_STEPS, [])
}

export function clearGuestSteps() {
  writeLocal(GUEST_STEPS, [])
}

function fail(error: { message?: string } | null, what: string) {
  if (error) throw new Error(`${what}: ${error.message ?? 'unknown error'}`)
}

// Signed-in store. Row level security on the backend limits every query to the
// signed-in person's own rows, so no owner filter is needed here.
export function cloudStore(): Store {
  const b = backend()
  if (!b) throw new Error('The backend is not configured.')
  return {
    kind: 'cloud',
    async loadSteps() {
      const { data, error } = await b.from('otn_steps').select('*').order('position', { ascending: true })
      fail(error, 'Could not load your steps')
      return (data ?? []) as Step[]
    },
    async addSteps(items, startPosition) {
      if (items.length === 0) return []
      const rows = items.map((it, i) => ({ title: it.title, minutes: it.minutes, position: startPosition + i, status: 'later' }))
      const { data, error } = await b.from('otn_steps').insert(rows).select()
      fail(error, 'Could not save your steps')
      return (data ?? []) as Step[]
    },
    async updateStep(id, patch) {
      const { error } = await b.from('otn_steps').update(patch).eq('id', id)
      fail(error, 'Could not update that step')
    },
    async removeStep(id) {
      const { error } = await b.from('otn_steps').delete().eq('id', id)
      fail(error, 'Could not remove that step')
    },
    async loadPrefs() {
      const { data, error } = await b.from('otn_prefs').select('prefs').maybeSingle()
      fail(error, 'Could not load your display settings')
      return ((data as { prefs?: Partial<Prefs> } | null)?.prefs ?? null)
    },
    async savePrefs(prefs) {
      const { error } = await b.from('otn_prefs').upsert({ prefs, updated_at: new Date().toISOString() }, { onConflict: 'owner_id' })
      fail(error, 'Could not save your display settings')
    },
  }
}
