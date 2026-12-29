import { useLayoutEffect, useRef } from 'react'
import { gsap } from '../lib/scroll'

/**
 * Character / word split reveal with masks.
 * - `play`: undefined → reveal on scroll into view; boolean → controlled.
 * - `weight`: also animates the variable-font weight.
 * Lines split on "\n".
 */
export default function SplitReveal({ text, as: Tag = 'h2', className = '', mode = 'chars', stagger = 0.025, play, delay = 0, weight = false, start = 'top 82%', lineClass = '' }) {
  const ref = useRef()
  const tl = useRef()

  useLayoutEffect(() => {
    const els = ref.current.querySelectorAll('.split-char')
    const from = { yPercent: 115, rotate: 8, opacity: 0 }
    const to = { yPercent: 0, rotate: 0, opacity: 1, duration: 1.1, ease: 'expo.out', stagger, delay }
    if (weight) {
      from.fontVariationSettings = "'wght' 300"
      to.fontVariationSettings = "'wght' 520"
    }
    gsap.set(els, from)
    tl.current = gsap.to(els, {
      ...to,
      paused: play !== undefined,
      scrollTrigger: play === undefined ? { trigger: ref.current, start, toggleActions: 'play none none reverse' } : undefined,
    })
    return () => {
      tl.current?.scrollTrigger?.kill()
      tl.current?.kill()
    }
  }, [text, stagger, delay, weight, start, play === undefined])

  useLayoutEffect(() => {
    if (play === undefined || !tl.current) return
    play ? tl.current.play() : tl.current.reverse()
  }, [play])

  const lines = String(text).split('\n')
  return (
    <Tag ref={ref} className={className} aria-label={lines.join(' ')}>
      {lines.map((line, li) => (
        <span key={li} className={`block ${lineClass}`} aria-hidden="true">
          {line.split(' ').map((word, wi) => (
            <span key={wi} className="inline-block overflow-hidden pb-[0.12em] align-top">
              {mode === 'chars' ? (
                [...word].map((c, ci) => (
                  <span key={ci} className="split-char">
                    {c}
                  </span>
                ))
              ) : (
                <span className="split-char">{word}</span>
              )}
              {wi < line.split(' ').length - 1 && <span className="inline-block">&nbsp;</span>}
            </span>
          ))}
        </span>
      ))}
    </Tag>
  )
}
