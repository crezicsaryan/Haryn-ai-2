import { useCallback, useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import './HarynAvatar.css'

/* One continuous 28s loop: 7 beats × 4s. `success` reuses the calm sticker
   until a dedicated resolution sticker exists. */
const STATES = [
  {
    id: 'idle',
    label: 'Idle',
    text: "Let's explore your codebase.",
    asset: 'idle',
    scale: 0.94,
    y: 0,
  },
  {
    id: 'confused',
    label: 'Confused',
    text: "I can't understand this codebase.",
    asset: 'confused',
    scale: 1,
    y: 0,
  },
  {
    id: 'reading',
    label: 'Reading codebase',
    text: 'How does this codebase work?',
    asset: 'reading',
    scale: 1.06,
    y: 0,
  },
  {
    id: 'thinking',
    label: 'Thinking',
    text: 'Where should I start?',
    asset: 'thinking',
    scale: 1.02,
    y: 0,
  },
  {
    id: 'vulnerability',
    label: 'Vulnerability detected',
    text: 'Vulnerability found. Needs attention.',
    asset: 'vulnerability',
    scale: 1.04,
    y: 0,
  },
  {
    id: 'debugging',
    label: 'Debugging',
    text: 'Why is this code failing?',
    asset: 'debugging',
    scale: 1.06,
    y: 0,
  },
  {
    id: 'success',
    label: 'Resolution',
    text: 'Finally, it all makes sense!',
    asset: 'idle',
    scale: 0.94,
    y: 0,
  },
]

const HOLD_MS = 4000
const TYPE_MS = 28

function stickerSrc(state) {
  return `/avatar/stickers/${state.asset}.webp`
}

function CodeLines({ count = 4, accent = false }) {
  return (
    <div className={`ha-lines ${accent ? 'is-accent' : ''}`} aria-hidden="true">
      {Array.from({ length: count }).map((_, i) => (
        <span key={i} className={`ha-line l${i % 5}`} />
      ))}
    </div>
  )
}

/* ── 01 idle ────────────────────────────────────────────────────────────────── */
function SceneIdle() {
  return (
    <>
      <span className="ha-float-tag t1" data-pop>{'{ }'}</span>
      <span className="ha-float-tag t2" data-pop>{'</>'}</span>
      <span className="ha-float-tag t3" data-pop>AST</span>
      <span className="ha-soft-orbit" aria-hidden="true" />
      <div className="ha-status" data-pop>
        <span className="ha-status-dot" /> repo index ready
      </div>
    </>
  )
}

/* ── 02 confused ───────────────────────────────────────────────────────────── */
function SceneConfused() {
  return (
    <>
      <span className="ha-glyph q1" data-pop aria-hidden="true">?</span>
      <span className="ha-glyph q2" data-pop aria-hidden="true">?</span>
      <span className="ha-glyph q3" data-pop aria-hidden="true">?</span>
      <span className="ha-orbit" aria-hidden="true" />
      <div className="ha-mini-card ha-mini-card--left" data-pop>
        <span className="ha-mini-dot" /> no idea where this starts
      </div>
    </>
  )
}

/* ── 03 reading codebase ───────────────────────────────────────────────────── */
function SceneReading() {
  return (
    <>
      <span className="ha-scanbar" aria-hidden="true" />
      <div className="ha-code-card" data-pop>
        <div className="ha-card-head"><span className="ha-tl-dot" /> src/app.tsx</div>
        <CodeLines count={5} accent />
      </div>
      <span className="ha-chip ha-chip--left" data-pop>import</span>
      <span className="ha-chip ha-chip--right" data-pop>fetch()</span>
    </>
  )
}

/* ── 04 thinking ───────────────────────────────────────────────────────────── */
function SceneThinking() {
  return (
    <>
      <div className="ha-thought" data-pop>
        <i /><i /><i />
        <span className="ha-thought-tail" />
      </div>
      <div className="ha-nodes" data-pop aria-hidden="true">
        <svg viewBox="0 0 100 76" preserveAspectRatio="none">
          <path d="M16 66 L52 22 L88 48" />
        </svg>
        <span className="ha-node n1">npm</span>
        <span className="ha-node n2">api</span>
        <span className="ha-node n3">db</span>
      </div>
    </>
  )
}

/* ── 05 vulnerability ──────────────────────────────────────────────────────── */
function SceneVulnerability() {
  return (
    <>
      <span className="ha-scanbeam" aria-hidden="true" />
      <span className="ha-red-ring" aria-hidden="true" />
      <span className="ha-corner c1" aria-hidden="true" />
      <span className="ha-corner c2" aria-hidden="true" />
      <span className="ha-corner c3" aria-hidden="true" />
      <span className="ha-corner c4" aria-hidden="true" />
      <div className="ha-vuln-card" data-pop>
        <div className="ha-card-head is-danger"><span className="ha-tl-dot is-red" /> security scan</div>
        <strong>1 critical</strong>
        <div className="ha-meter is-danger"><i /></div>
        <small>unsafe eval &middot; line 42</small>
      </div>
    </>
  )
}

/* ── 06 debugging ──────────────────────────────────────────────────────────── */
function SceneDebugging() {
  return (
    <>
      <div className="ha-terminal" data-pop>
        <div className="ha-card-head"><span className="ha-tl-dot is-red" /> debug.log</div>
        <p><b>&gt; npm test</b></p>
        <p className="is-danger">FAIL src/auth.ts</p>
        <p>expected 200, got 500<span className="ha-term-caret" /></p>
      </div>
      <span className="ha-err-chip e1" data-pop>TypeError</span>
      <span className="ha-err-chip e2" data-pop>undefined</span>
      <span className="ha-glitch g1" aria-hidden="true" />
      <span className="ha-glitch g2" aria-hidden="true" />
    </>
  )
}

/* ── 07 resolution ─────────────────────────────────────────────────────────── */
function SceneSuccess() {
  return (
    <>
      <div className="ha-check" data-pop>
        <span className="ha-check-rays" />
        <span className="ha-check-mark">✓</span>
      </div>
      <div className="ha-pass-card" data-pop>
        <div className="ha-card-head"><span className="ha-tl-dot is-green" /> health</div>
        <strong>98<span>/100</span></strong>
        <div className="ha-meter is-green"><i style={{ width: '92%' }} /></div>
        <small>all checks passed</small>
      </div>
      <div className="ha-confetti" aria-hidden="true">
        {Array.from({ length: 12 }).map((_, i) => (
          <span
            key={i}
            className="ha-confetti-bit"
            style={{
              left: i % 2 === 0 ? `${4 + ((i * 17) % 24)}%` : `${68 + ((i * 11) % 26)}%`,
              top: `${14 + (i % 6) * 6}%`,
              animationDelay: `${(i % 6) * 0.29}s`,
              animationDuration: `${2.5 + (i % 4) * 0.32}s`,
              background: i % 3 === 0 ? 'var(--ha-green)' : i % 3 === 1 ? 'var(--ha-ink)' : 'var(--ha-pink)',
            }}
          />
        ))}
      </div>
    </>
  )
}

const SCENES = {
  idle: SceneIdle,
  confused: SceneConfused,
  reading: SceneReading,
  thinking: SceneThinking,
  vulnerability: SceneVulnerability,
  debugging: SceneDebugging,
  success: SceneSuccess,
}

export default function HarynAvatar() {
  const [index, setIndex] = useState(0)
  const [typed, setTyped] = useState('')
  const [reduced, setReduced] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  const [inView, setInView] = useState(true)
  const [pageVisible, setPageVisible] = useState(true)
  const [hoverPaused, setHoverPaused] = useState(false)
  const rootRef = useRef(null)
  const actorRef = useRef(null)
  const state = STATES[index]

  /* ── environment signals ────────────────────────────────────────────────── */
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => setReduced(mq.matches)
    sync()
    mq.addEventListener?.('change', sync)
    return () => mq.removeEventListener?.('change', sync)
  }, [])

  useEffect(() => {
    const onVisibility = () => setPageVisible(!document.hidden)
    onVisibility()
    document.addEventListener('visibilitychange', onVisibility)
    return () => document.removeEventListener('visibilitychange', onVisibility)
  }, [])

  useEffect(() => {
    const el = rootRef.current
    if (!el || typeof IntersectionObserver === 'undefined') return undefined
    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.15 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const running = inView && pageVisible && !hoverPaused

  /* ── 28s loop ───────────────────────────────────────────────────────────── */
  useEffect(() => {
    if (!running) return undefined
    const timer = setTimeout(() => setIndex((i) => (i + 1) % STATES.length), HOLD_MS)
    return () => clearTimeout(timer)
  }, [index, running])

  /* ── typewriter ─────────────────────────────────────────────────────────── */
  useEffect(() => {
    if (reduced) {
      setTyped(state.text)
      return undefined
    }
    setTyped('')
    let cursor = 0
    const timer = setInterval(() => {
      cursor += 1
      setTyped(state.text.slice(0, cursor))
      if (cursor >= state.text.length) clearInterval(timer)
    }, TYPE_MS)
    return () => clearInterval(timer)
  }, [index, reduced, state.text])

  /* ── asset preload ──────────────────────────────────────────────────────── */
  useEffect(() => {
    const seen = new Set()
    STATES.forEach((s) => {
      const src = stickerSrc(s)
      if (seen.has(src)) return
      seen.add(src)
      const img = new Image()
      img.src = src
      img.decode?.().catch(() => {})
    })
  }, [])

  /* ── GSAP: actor settles into each beat, props pop in ────────────────────── */
  useEffect(() => {
    if (reduced) return undefined
    const root = rootRef.current
    const actor = actorRef.current
    if (!root || !actor) return undefined

    const tweens = []
    tweens.push(gsap.fromTo(
      actor,
      { y: 8, scale: 0.975 },
      { y: 0, scale: 1, duration: 0.72, ease: 'power3.out', overwrite: true },
    ))

    const scene = root.querySelector('.ha-scene.is-on')
    if (scene) {
      const props = scene.querySelectorAll('[data-pop]')
      if (props.length) {
        tweens.push(gsap.fromTo(
          props,
          { y: 14, scale: 0.9 },
          {
            y: 0,
            scale: 1,
            duration: 0.5,
            stagger: 0.055,
            ease: 'back.out(1.7)',
            overwrite: true,
            clearProps: 'transform',
          },
        ))
      }
    }

    return () => tweens.forEach((t) => t.kill())
  }, [index, reduced])

  /* ── desktop parallax ───────────────────────────────────────────────────── */
  const handlePointerMove = useCallback((event) => {
    if (event.pointerType === 'touch') return
    const el = rootRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const nx = Math.max(-1, Math.min(1, ((event.clientX - rect.left) / rect.width - 0.5) * 2))
    const ny = Math.max(-1, Math.min(1, ((event.clientY - rect.top) / rect.height - 0.5) * 2))
    el.style.setProperty('--mx', nx.toFixed(3))
    el.style.setProperty('--my', ny.toFixed(3))
  }, [])

  const resetPointer = useCallback(() => {
    const el = rootRef.current
    if (!el) return
    el.style.setProperty('--mx', '0')
    el.style.setProperty('--my', '0')
  }, [])

  const ActiveScene = SCENES[state.id]

  return (
    <div
      ref={rootRef}
      className={`ha-root ha-state-${state.id} ${running ? '' : 'is-paused'} ${reduced ? 'is-reduced' : ''}`}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPointer}
      role="group"
      aria-label="Animated developer mascot showing HARYN AI scenarios"
    >
      <div className="ha-halo" aria-hidden="true">
        <span className="ha-halo-glow" />
        <span className="ha-halo-ring r1" />
        <span className="ha-halo-ring r2" />
        <span className="ha-halo-tick t1" />
        <span className="ha-halo-tick t2" />
        <span className="ha-halo-tick t3" />
      </div>

      <div className="ha-stage">
        <div className="ha-float" aria-hidden="true">
          <div className="ha-parallax">
            <div className="ha-shake">
              <div ref={actorRef} className="ha-actor">
                {STATES.map((s) => (
                  <img
                    key={s.id}
                    className={`ha-sticker ${s.id === state.id ? 'is-on' : ''}`}
                    src={stickerSrc(s)}
                    alt=""
                    draggable="false"
                    loading="eager"
                    decoding="async"
                    style={{ '--s': s.scale, '--ty': `${s.y}px` }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="ha-fx" aria-hidden="true">
          {STATES.map((s) => {
            const Scene = SCENES[s.id]
            return (
              <div key={s.id} className={`ha-scene ${s.id === state.id ? 'is-on' : ''}`}>
                <Scene />
              </div>
            )
          })}
        </div>

        <div
          className="ha-stage-hit"
          aria-hidden="true"
          onMouseEnter={() => setHoverPaused(true)}
          onMouseLeave={() => setHoverPaused(false)}
        />
      </div>

      <div
        className="ha-bubble"
        key={state.id}
        onMouseEnter={() => setHoverPaused(true)}
        onMouseLeave={() => setHoverPaused(false)}
        onFocus={() => setHoverPaused(true)}
        onBlur={() => setHoverPaused(false)}
      >
        <div className="ha-bubble-top">
          <span className="ha-live"><i /> LIVE DEMO</span>
          <span className="ha-bubble-state">0{index + 1} &middot; {state.label}</span>
        </div>
        <p className="ha-bubble-text">
          <span className="ha-sr-only">{state.text}</span>
          <span aria-hidden="true">{typed}</span>
          <span className="ha-caret" aria-hidden="true" />
        </p>
        <span className="ha-bubble-note">Illustrative scenario &middot; not a scan result</span>
        <span className="ha-bubble-tail" aria-hidden="true" />
      </div>

      <div className="ha-dots" role="tablist" aria-label="Mascot scenarios">
        {STATES.map((s, i) => (
          <button
            key={s.id}
            type="button"
            role="tab"
            className={`ha-dot ${i === index ? 'is-active' : ''}`}
            aria-selected={i === index}
            aria-label={`Show ${s.label} scenario`}
            title={s.label}
            onClick={() => setIndex(i)}
          />
        ))}
      </div>
    </div>
  )
}
