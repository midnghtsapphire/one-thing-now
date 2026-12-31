import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { backend, backendConfigured } from './lib/backend'
import { makeSmaller, splitDump } from './lib/split'
import {
  clearGuestSteps,
  cloudStore,
  defaultPrefs,
  guestStore,
  loadLocalPrefs,
  readGuestSteps,
  saveLocalPrefs,
  type Prefs,
  type Step,
  type Store,
} from './lib/store'
import './App.css'
import './responsive-numbers.css'
import StepEditor from './StepEditor'

interface User {
  id: string
  email?: string
}

function friendlyAuthError(message: string | undefined, fallback: string): string {
  if (!message) return fallback
  if (/already exists/i.test(message)) return 'That email already has an account. Try signing in instead.'
  if (/invalid|password|credential/i.test(message)) return 'That email and password did not match. Please try again.'
  return message
}

export default function App() {
  const [user, setUser] = useState<User | null>(null)
  const [authChecked, setAuthChecked] = useState(!backendConfigured)
  const [store, setStore] = useState<Store>(guestStore)
  const [steps, setSteps] = useState<Step[]>([])
  const [prefs, setPrefs] = useState<Prefs>({ ...defaultPrefs, ...(loadLocalPrefs() ?? {}) })
  const [dump, setDump] = useState('')
  const [preview, setPreview] = useState<{ title: string; minutes: number }[] | null>(null)
  const [manual, setManual] = useState('')
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const [showDone, setShowDone] = useState(false)
  const [showSettings, setShowSettings] = useState(false)
  const [showAccount, setShowAccount] = useState(false)
  const [authMode, setAuthMode] = useState<'signin' | 'signup'>('signup')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [guestWaiting, setGuestWaiting] = useState(0)
  const liveRef = useRef<HTMLParagraphElement>(null)

  const announce = useCallback((text: string) => {
    setMessage(text)
  }, [])

  // Apply display preferences to the page.
  useEffect(() => {
    const root = document.documentElement
    root.dataset.text = prefs.textSize
    root.dataset.theme = prefs.theme
    root.dataset.spacing = prefs.spacing
    root.dataset.motion = prefs.motion
    saveLocalPrefs(prefs)
  }, [prefs])

  // Check for an existing session.
  useEffect(() => {
    const b = backend()
    if (!b) return
    b.auth
      .getSession()
      .then(({ data }) => {
        const u = data?.session?.user as User | undefined
        if (u) setUser({ id: u.id, email: u.email })
      })
      .catch(() => undefined)
      .finally(() => setAuthChecked(true))
  }, [])

  // Switch stores when the signed-in person changes, and load their data.
  useEffect(() => {
    if (!authChecked) return
    let cancelled = false
    const next = user && backendConfigured ? cloudStore() : guestStore
    ;(async () => {
      try {
        setStore(next)
        setError('')
        const loaded = await next.loadSteps()
        if (cancelled) return
        setSteps(loaded)
        if (next.kind === 'cloud') {
          const p = await next.loadPrefs()
          if (!cancelled && p) setPrefs((cur) => ({ ...cur, ...p }))
          setGuestWaiting(readGuestSteps().length)
        } else {
          setGuestWaiting(0)
        }
      } catch (e) {
        if (!cancelled) setError(e instanceof Error ? e.message : 'Something went wrong while loading.')
      }
    })()
    return () => {
      cancelled = true
    }
  }, [user, authChecked])

  const open = useMemo(
    () => steps.filter((s) => s.status === 'later').sort((a, b) => a.position - b.position),
    [steps],
  )
  const done = useMemo(
    () =>
      steps
        .filter((s) => s.status === 'done')
        .sort((a, b) => (b.completed_at ?? '').localeCompare(a.completed_at ?? '')),
    [steps],
  )
  const skipped = useMemo(() => steps.filter((s) => s.status === 'skipped'), [steps])
  const current = open[0]
  const upNext = open.slice(1)
  const nextPosition = steps.reduce((m, s) => Math.max(m, s.position), 0) + 1

  async function refresh() {
    setSteps(await store.loadSteps())
  }

  async function run(action: () => Promise<void>) {
    setBusy(true)
    setError('')
    try {
      await action()
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Something went wrong. Please try again.')
    } finally {
      setBusy(false)
    }
  }

  function onPreview() {
    const drafts = splitDump(dump)
    if (drafts.length === 0) {
      setError('Type or paste at least one thing first.')
      return
    }
    setError('')
    setPreview(drafts)
    announce(`Found ${drafts.length} step${drafts.length === 1 ? '' : 's'}. Check them, then add them.`)
  }

  function addPreview() {
    if (!preview) return
    const items = preview.filter((p) => p.title.trim())
    void run(async () => {
      await store.addSteps(items.map((p) => ({ title: p.title.trim(), minutes: p.minutes })), nextPosition)
      await refresh()
      setPreview(null)
      setDump('')
      announce(`Added ${items.length} step${items.length === 1 ? '' : 's'}.`)
    })
  }

  function addManual() {
    const title = manual.trim()
    if (!title) return
    void run(async () => {
      await store.addSteps([{ title, minutes: null }], nextPosition)
      await refresh()
      setManual('')
      announce('Added one step.')
    })
  }

  function markDone(step: Step) {
    void run(async () => {
      await store.updateStep(step.id, { status: 'done', completed_at: new Date().toISOString() })
      await refresh()
      const remaining = open.length - 1
      announce(remaining > 0 ? `Done: ${step.title}. Next up is ready.` : `Done: ${step.title}. That was the last one.`)
    })
  }

  function skip(step: Step) {
    void run(async () => {
      // Move it to the end of the line instead of losing it.
      await store.updateStep(step.id, { position: nextPosition })
      await refresh()
      announce(`Moved "${step.title}" to the end.`)
    })
  }

  function smaller(step: Step) {
    const parts = makeSmaller(step.title)
    void run(async () => {
      // Shift everything after this step down so the new pieces fit right behind it.
      const after = steps.filter((s) => s.position > step.position)
      for (const s of after) await store.updateStep(s.id, { position: s.position + parts.length })
      await store.updateStep(step.id, { title: parts[0] })
      if (parts.length > 1) {
        await store.addSteps(
          parts.slice(1).map((p) => ({ title: p, minutes: step.minutes })),
          step.position + 1,
        )
      }
      await refresh()
      announce('Made it smaller. Start with the tiny first move.')
    })
  }

  function moveUp(step: Step, index: number) {
    const before = open[index - 1]
    if (!before) return
    void run(async () => {
      await store.updateStep(step.id, { position: before.position })
      await store.updateStep(before.id, { position: step.position })
      await refresh()
      announce(`Moved "${step.title}" up.`)
    })
  }

  function remove(step: Step) {
    void run(async () => {
      await store.removeStep(step.id)
      await refresh()
      announce(`Removed "${step.title}".`)
    })
  }

  function bringBack(step: Step) {
    void run(async () => {
      await store.updateStep(step.id, { status: 'later', completed_at: null, position: nextPosition })
      await refresh()
      announce(`Brought back "${step.title}".`)
    })
  }

  function updatePrefs(patch: Partial<Prefs>) {
    setPrefs((cur) => {
      const next = { ...cur, ...patch }
      if (store.kind === 'cloud') store.savePrefs(next).catch(() => undefined)
      return next
    })
  }

  function submitAuth(e: React.FormEvent) {
    e.preventDefault()
    const b = backend()
    if (!b) return
    void run(async () => {
      if (authMode === 'signup') {
        const { data, error: err } = await b.auth.signUp.email({ email: email.trim(), password, name: email.split('@')[0] })
        if (err) throw new Error(friendlyAuthError(err.message, 'Could not create the account.'))
        const u = (data as { user?: User } | null)?.user
        if (u) setUser({ id: u.id, email: u.email })
        else {
          const s = await b.auth.getSession()
          const su = s.data?.session?.user as User | undefined
          if (su) setUser({ id: su.id, email: su.email })
        }
        announce('Account created. You are signed in.')
      } else {
        const { error: err } = await b.auth.signIn.email({ email: email.trim(), password })
        if (err) throw new Error(friendlyAuthError(err.message, 'Could not sign in.'))
        const s = await b.auth.getSession()
        const su = s.data?.session?.user as User | undefined
        if (su) setUser({ id: su.id, email: su.email })
        announce('Signed in.')
      }
      setPassword('')
      setShowAccount(false)
    })
  }

  function signOut() {
    const b = backend()
    if (!b) return
    void run(async () => {
      await b.auth.signOut()
      setUser(null)
      announce('Signed out. You are back in guest mode on this device.')
    })
  }

  function importGuest() {
    const guest = readGuestSteps()
    if (guest.length === 0) return
    void run(async () => {
      await store.addSteps(
        guest.map((g) => ({ title: g.title, minutes: g.minutes })),
        nextPosition,
      )
      clearGuestSteps()
      setGuestWaiting(0)
      await refresh()
      announce(`Moved ${guest.length} step${guest.length === 1 ? '' : 's'} from this device into your account.`)
    })
  }

  const totalOpenMinutes = open.reduce((m, s) => m + (s.minutes ?? 10), 0)

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className="top">
        <div className="brand">
          <img src="/favicon.svg" alt="" width="40" height="40" />
          <div>
            <h1>One Thing Now</h1>
            <p className="tagline">Dump it all out. See only the next small step.</p>
          </div>
        </div>
        <nav aria-label="Main" className="topnav">
          <button type="button" className="btn ghost" aria-expanded={showSettings} aria-controls="settings" onClick={() => setShowSettings((v) => !v)}>
            Display
          </button>
          {backendConfigured && (
            <button type="button" className="btn ghost" aria-expanded={showAccount} aria-controls="account" onClick={() => setShowAccount((v) => !v)}>
              {user ? 'Account' : 'Sign in'}
            </button>
          )}
        </nav>
      </header>

      {showSettings && (
        <section id="settings" className="panel" aria-labelledby="settings-title">
          <h2 id="settings-title">Display settings</h2>
          <div className="settings-grid">
            <fieldset>
              <legend>Text size</legend>
              {(['normal', 'large', 'xlarge'] as const).map((v) => (
                <label key={v} className="choice">
                  <input type="radio" name="textSize" checked={prefs.textSize === v} onChange={() => updatePrefs({ textSize: v })} />
                  {v === 'normal' ? 'Normal' : v === 'large' ? 'Large' : 'Extra large'}
                </label>
              ))}
            </fieldset>
            <fieldset>
              <legend>Colors</legend>
              <label className="choice">
                <input type="radio" name="theme" checked={prefs.theme === 'calm'} onChange={() => updatePrefs({ theme: 'calm' })} />
                Calm (white background)
              </label>
              <label className="choice">
                <input type="radio" name="theme" checked={prefs.theme === 'contrast'} onChange={() => updatePrefs({ theme: 'contrast' })} />
                High contrast
              </label>
            </fieldset>
            <fieldset>
              <legend>Spacing</legend>
              <label className="choice">
                <input type="radio" name="spacing" checked={prefs.spacing === 'normal'} onChange={() => updatePrefs({ spacing: 'normal' })} />
                Normal
              </label>
              <label className="choice">
                <input type="radio" name="spacing" checked={prefs.spacing === 'wide'} onChange={() => updatePrefs({ spacing: 'wide' })} />
                Wide (easier to read)
              </label>
            </fieldset>
            <fieldset>
              <legend>Motion</legend>
              <label className="choice">
                <input type="checkbox" checked={prefs.motion === 'reduce'} onChange={(e) => updatePrefs({ motion: e.target.checked ? 'reduce' : 'system' })} />
                Reduce motion
              </label>
            </fieldset>
            <fieldset>
              <legend>Focus</legend>
              <label className="choice">
                <input type="checkbox" checked={prefs.focusMode} onChange={(e) => updatePrefs({ focusMode: e.target.checked })} />
                Focus mode: hide the "up next" list
              </label>
            </fieldset>
          </div>
        </section>
      )}

      {showAccount && backendConfigured && (
        <section id="account" className="panel" aria-labelledby="account-title">
          <h2 id="account-title">{user ? 'Your account' : authMode === 'signup' ? 'Create an account' : 'Sign in'}</h2>
          {user ? (
            <div className="stack">
              <p>Signed in{user.email ? ` as ${user.email}` : ''}. Your steps are saved to your account and only you can see them.</p>
              {guestWaiting > 0 && (
                <button type="button" className="btn" onClick={importGuest} disabled={busy}>
                  Move {guestWaiting} step{guestWaiting === 1 ? '' : 's'} from this device into my account
                </button>
              )}
              <button type="button" className="btn ghost" onClick={signOut} disabled={busy}>Sign out</button>
            </div>
          ) : (
            <form onSubmit={submitAuth} className="stack">
              <p>Optional. Without an account, your steps stay in this browser only.</p>
              <label htmlFor="email">Email</label>
              <input id="email" type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
              <label htmlFor="password">Password (8 or more characters)</label>
              <input
                id="password"
                type="password"
                autoComplete={authMode === 'signup' ? 'new-password' : 'current-password'}
                minLength={8}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <div className="row">
                <button type="submit" className="btn primary" disabled={busy}>
                  {authMode === 'signup' ? 'Create account' : 'Sign in'}
                </button>
                <button type="button" className="btn ghost" onClick={() => setAuthMode(authMode === 'signup' ? 'signin' : 'signup')}>
                  {authMode === 'signup' ? 'I already have an account' : 'I need an account'}
                </button>
              </div>
            </form>
          )}
        </section>
      )}

      <main id="main">
        <p className="mode" role="note">
          {store.kind === 'cloud'
            ? 'Saved to your account.'
            : backendConfigured
              ? 'Guest mode: steps are saved in this browser. Sign in to keep them in your account.'
              : 'Guest mode: steps are saved in this browser.'}
        </p>

        {error && (
          <p className="error" role="alert">{error}</p>
        )}
        <p className="sr-live" aria-live="polite" ref={liveRef}>{message}</p>
        {message && <p className="notice" aria-hidden="true">{message}</p>}

        <section className="now" aria-labelledby="now-title">
          <h2 id="now-title">Right now, just this one thing</h2>
          {current ? (
            <div className="now-card">
              <p className="now-step">{current.title}</p>
              {current.minutes && <p className="mins">About {current.minutes} minutes</p>}
              <div className="row">
                <button type="button" className="btn primary big" onClick={() => markDone(current)} disabled={busy}>Done</button>
                <button type="button" className="btn big" onClick={() => smaller(current)} disabled={busy}>Make it smaller</button>
                <button type="button" className="btn big" onClick={() => skip(current)} disabled={busy || open.length < 2}>Not now</button>
              </div>
            </div>
          ) : (
            <div className="now-card empty">
              <p className="now-step">Nothing waiting. Add what's on your mind below.</p>
            </div>
          )}
          {done.length > 0 && (
            <p className="progress">You finished {done.length} step{done.length === 1 ? '' : 's'}. Every one counts.</p>
          )}
        </section>

        <section className="panel" aria-labelledby="dump-title">
          <h2 id="dump-title">Brain dump</h2>
          <label htmlFor="dump">Write everything on your mind. One per line works well, but messy is fine.</label>
          <textarea
            id="dump"
            rows={5}
            value={dump}
            placeholder={'call the vet and buy dog food\npay the electric bill\nclean the kitchen'}
            onChange={(e) => setDump(e.target.value)}
          />
          <div className="row">
            <button type="button" className="btn primary" onClick={onPreview} disabled={busy}>Break it into steps</button>
          </div>

          {preview && (
            <div className="preview" aria-labelledby="preview-title">
              <h3 id="preview-title">Here are your steps. Edit or remove any before adding.</h3>
              <ol>
                {preview.map((p, i) => (
                  <li key={i}>
                    <label className="sr-only" htmlFor={`preview-${i}`}>Step {i + 1}</label>
                    <span className="step-number" aria-hidden="true">{i + 1}.</span>
                    <StepEditor
                      id={`preview-${i}`}
                      value={p.title}
                      onChange={(title) => setPreview(preview.map((q, j) => (j === i ? { ...q, title } : q)))}
                    />
                    <span className="mins">~{p.minutes} min</span>
                    <button type="button" className="btn ghost" onClick={() => setPreview(preview.filter((_, j) => j !== i))} aria-label={`Remove step ${i + 1}`}>
                      Remove
                    </button>
                  </li>
                ))}
              </ol>
              <div className="row">
                <button type="button" className="btn primary" onClick={addPreview} disabled={busy || preview.length === 0}>Add these steps</button>
                <button type="button" className="btn ghost" onClick={() => setPreview(null)}>Cancel</button>
              </div>
            </div>
          )}

          <form
            className="row manual"
            onSubmit={(e) => {
              e.preventDefault()
              addManual()
            }}
          >
            <label htmlFor="manual">Or add one step</label>
            <StepEditor id="manual" value={manual} onChange={setManual} />
            <button type="submit" className="btn" disabled={busy || !manual.trim()}>Add</button>
          </form>
        </section>

        {!prefs.focusMode && upNext.length > 0 && (
          <section className="panel" aria-labelledby="next-title">
            <h2 id="next-title">Up next ({upNext.length})</h2>
            <p className="muted">About {totalOpenMinutes} minutes for everything still open.</p>
            <ol className="list">
              {upNext.map((s, i) => (
                <li key={s.id}>
                  <span className="title">{s.title}</span>
                  <span className="actions">
                    <button type="button" className="btn ghost" onClick={() => moveUp(s, i + 1)} disabled={busy} aria-label={`Move "${s.title}" up`}>Up</button>
                    <button type="button" className="btn ghost" onClick={() => markDone(s)} disabled={busy} aria-label={`Mark "${s.title}" done`}>Done</button>
                    <button type="button" className="btn ghost" onClick={() => remove(s)} disabled={busy} aria-label={`Remove "${s.title}"`}>Remove</button>
                  </span>
                </li>
              ))}
            </ol>
          </section>
        )}

        {skipped.length > 0 && (
          <section className="panel" aria-labelledby="skipped-title">
            <h2 id="skipped-title">Set aside</h2>
            <ul className="list">
              {skipped.map((s) => (
                <li key={s.id}>
                  <span className="title">{s.title}</span>
                  <button type="button" className="btn ghost" onClick={() => bringBack(s)} disabled={busy}>Bring back</button>
                </li>
              ))}
            </ul>
          </section>
        )}

        {done.length > 0 && (
          <section className="panel" aria-labelledby="done-title">
            <h2 id="done-title">
              <button type="button" className="btn ghost" aria-expanded={showDone} onClick={() => setShowDone((v) => !v)}>
                Finished ({done.length}) {showDone ? '▾' : '▸'}
              </button>
            </h2>
            {showDone && (
              <ul className="list done-list">
                {done.map((s) => (
                  <li key={s.id}>
                    <span className="title">{s.title}</span>
                    <span className="actions">
                      <button type="button" className="btn ghost" onClick={() => bringBack(s)} disabled={busy}>Undo</button>
                      <button type="button" className="btn ghost" onClick={() => remove(s)} disabled={busy} aria-label={`Remove "${s.title}"`}>Remove</button>
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </section>
        )}
      </main>

      <footer className="foot">
        <p>One Thing Now is a calm planner for busy, ADHD and neurodivergent minds. It is a planning aid, not medical advice.</p>
      </footer>
    </>
  )
}
