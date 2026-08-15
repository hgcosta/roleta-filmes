import { useEffect, useMemo, useRef, useState } from 'react'
import './Roulette.css'

const SPIN_MS = 4200
// phase 1: constant-speed whirl (feels like a real spin kicking off)
const PHASE1_MS = 800
const PHASE1_DEG_PER_SEC = 1200
const PHASE1_EASING = 'linear'
// phase 2: long smooth glide down to a stop, landing exactly on the winner
const PHASE2_MS = SPIN_MS - PHASE1_MS
const PHASE2_EASING = 'cubic-bezier(0.16, 1, 0.3, 1)'
const SEGMENT_COLORS = ['#8b1e2e', '#0b0b0d']

// more segments packed into the same circle need smaller, tighter labels to stay legible.
// sizes are in cqw (% of the wheel's own rendered width), so they scale down with the
// wheel itself on small screens instead of only reacting to the segment count.
const LABEL_SIZE_STEPS = [
  { max: 8, fontSize: 2.1, tracking: 0.02 },
  { max: 14, fontSize: 1.74, tracking: 0.02 },
  { max: 22, fontSize: 1.51, tracking: 0.01 },
  { max: 34, fontSize: 1.28, tracking: 0 },
  { max: 50, fontSize: 1.1, tracking: -0.01 },
  { max: 70, fontSize: 0.93, tracking: -0.01 },
  { max: Infinity, fontSize: 0.81, tracking: -0.02 },
]

function labelSizing(count) {
  return LABEL_SIZE_STEPS.find((step) => count <= step.max) ?? LABEL_SIZE_STEPS.at(-1)
}

function shuffle(list) {
  return [...list].sort(() => Math.random() - 0.5)
}

function Roulette({ pool, spinToken, onResult }) {
  const [segments, setSegments] = useState(() => shuffle(pool))
  const [rotation, setRotation] = useState(0)
  const [spinning, setSpinning] = useState(false)
  const [spinPhase, setSpinPhase] = useState('idle') // 'idle' | 'whirl' | 'glide'
  const rotationRef = useRef(0)

  const segAngle = 360 / (segments.length || 1)
  const { fontSize: labelFontSize, tracking: labelTracking } = labelSizing(segments.length)

  // keep the idle preview in sync with the current filtered pool
  useEffect(() => {
    if (!spinning) {
      setSegments(shuffle(pool))
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pool])

  useEffect(() => {
    // spinToken starts at 0; only real spins (token > 0) should animate
    if (spinToken === 0) return
    if (!pool.length) return

    const nextSegments = shuffle(pool)
    const winner = nextSegments[Math.floor(Math.random() * nextSegments.length)]
    const nextSegAngle = 360 / nextSegments.length
    const winnerIndex = nextSegments.findIndex((m) => m.id === winner.id)

    // pointer is fixed at top (0deg); land the winner segment center there
    const targetWithinCircle =
      (((360 - (winnerIndex * nextSegAngle + nextSegAngle / 2)) % 360) + 360) % 360
    const fullSpins = 6 * 360
    const current = rotationRef.current
    // always spin forward several full turns and land exactly on target
    const delta = (((targetWithinCircle - (current % 360)) % 360) + 360) % 360
    const nextRotation = current + fullSpins + delta
    const whirlDistance = (PHASE1_DEG_PER_SEC * PHASE1_MS) / 1000
    const whirlRotation = current + whirlDistance

    setSegments(nextSegments)
    setSpinning(true)
    setSpinPhase('whirl')
    // allow the new segments to paint before kicking off the transition
    requestAnimationFrame(() => {
      rotationRef.current = whirlRotation
      setRotation(whirlRotation)
    })

    const glideTimer = setTimeout(() => {
      rotationRef.current = nextRotation
      setRotation(nextRotation)
      setSpinPhase('glide')
    }, PHASE1_MS)

    const endTimer = setTimeout(() => {
      setSpinning(false)
      setSpinPhase('idle')
      onResult(winner)
    }, SPIN_MS)

    return () => {
      clearTimeout(glideTimer)
      clearTimeout(endTimer)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [spinToken])

  const gradient = useMemo(() => {
    const stops = segments.map((_, i) => {
      const from = i * segAngle
      const to = from + segAngle
      const color = SEGMENT_COLORS[i % 2]
      return `${color} ${from}deg ${to}deg`
    })
    return `conic-gradient(${stops.join(', ')})`
  }, [segments, segAngle])

  if (!segments.length) {
    return (
      <div className="roulette roulette--empty">
        <p>Nenhum filme disponível com os filtros atuais.</p>
      </div>
    )
  }

  return (
    <div className="roulette">
      <div
        className={`roulette__pointer${spinning ? ' roulette__pointer--active' : ''}`}
        aria-hidden="true"
      />
      <div className={`roulette__rim${spinning ? ' roulette__rim--spinning' : ''}`}>
        <div
          className={`roulette__wheel${spinning ? ' roulette__wheel--spinning' : ''}`}
          style={{
            background: gradient,
            transform: `rotate(${rotation}deg)`,
            transition:
              spinPhase === 'whirl'
                ? `transform ${PHASE1_MS}ms ${PHASE1_EASING}`
                : spinPhase === 'glide'
                  ? `transform ${PHASE2_MS}ms ${PHASE2_EASING}`
                  : 'none',
            animationDuration: spinning ? `${SPIN_MS}ms` : undefined,
            '--roulette-label-size': `${labelFontSize}cqw`,
            '--roulette-label-tracking': `${labelTracking}em`,
          }}
        >
          {segments.map((m, i) => (
            <div
              key={`${m.id}-${i}`}
              className="roulette__segment"
              style={{ transform: `rotate(${i * segAngle + segAngle / 2}deg)` }}
              title={m.title}
            >
              <span>{m.year}</span>
            </div>
          ))}
        </div>
        <div className="roulette__hub">
          <span>{spinning ? 'Girando…' : 'Oscar'}</span>
        </div>
      </div>
    </div>
  )
}

export default Roulette
