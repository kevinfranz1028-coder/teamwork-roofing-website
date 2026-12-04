'use client'

import { useId, useState } from 'react'
import type { ComparePair } from '@/content/work'

export default function BeforeAfter({
  pairs,
  labelledBy,
}: {
  pairs: ComparePair[]
  labelledBy?: string
}) {
  const [active, setActive] = useState(0)
  const pair = pairs[active] ?? pairs[0]
  const groupId = useId()

  if (!pair) return null

  return (
    <div>
      {pairs.length > 1 ? (
        <div className="mb-6 flex gap-2 overflow-x-auto pb-2" role="tablist" aria-label="Before and after pairs">
          {pairs.map((item, index) => {
            const selected = index === active
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                id={`${groupId}-tab-${index}`}
                aria-selected={selected}
                aria-controls={`${groupId}-panel`}
                onClick={() => setActive(index)}
                className={`shrink-0 border px-3 py-2 font-mono text-[0.68rem] uppercase tracking-[0.14em] transition-colors ${
                  selected
                    ? 'border-teamwork-green bg-teamwork-green text-white'
                    : 'border-line text-steel hover:border-steel hover:text-paper'
                }`}
              >
                {item.title}
              </button>
            )
          })}
        </div>
      ) : null}

      <CompareFrame
        key={pair.id}
        pair={pair}
        panelId={`${groupId}-panel`}
        tabId={`${groupId}-tab-${active}`}
        labelledBy={labelledBy}
      />

      <dl className="mt-6 grid gap-4 border-t border-line pt-4 sm:grid-cols-3">
        <div>
          <dt className="label">Location</dt>
          <dd className="mt-1 text-sm text-paper">{pair.location}</dd>
        </div>
        <div>
          <dt className="label">Scope</dt>
          <dd className="mt-1 text-sm text-paper">{pair.scope}</dd>
        </div>
        <div>
          <dt className="label">Caption</dt>
          <dd className="mt-1 text-sm text-paper">{pair.caption}</dd>
        </div>
      </dl>
    </div>
  )
}

function CompareFrame({
  pair,
  panelId,
  tabId,
  labelledBy,
}: {
  pair: ComparePair
  panelId: string
  tabId: string
  labelledBy?: string
}) {
  const [value, setValue] = useState(52)
  const labelId = useId()

  return (
    <figure
      id={panelId}
      role="tabpanel"
      aria-labelledby={labelledBy ?? tabId}
      className="compare"
    >
      <div
        className="compare-frame relative mx-auto w-full overflow-hidden bg-raised"
        style={{
          aspectRatio: `${pair.after.width} / ${pair.after.height}`,
          maxWidth: Math.min(pair.after.width, 960),
          maxHeight: '72vh',
        }}
      >
        {/* After sits underneath. Before is clipped from the left. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={pair.after.src}
          alt={pair.after.alt}
          width={pair.after.width}
          height={pair.after.height}
          className="absolute inset-0 h-full w-full object-cover object-center"
          draggable={false}
        />
        <div className="absolute inset-y-0 left-0 overflow-hidden" style={{ width: `${value}%` }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={pair.before.src}
            alt={pair.before.alt}
            width={pair.before.width}
            height={pair.before.height}
            className="absolute inset-y-0 left-0 h-full max-w-none object-cover object-center"
            style={{ width: '100cqi' }}
            draggable={false}
          />
        </div>
        <div
          className="pointer-events-none absolute inset-y-0 w-px bg-paper/80"
          style={{ left: `${value}%` }}
          aria-hidden="true"
        />
        <span className="pointer-events-none absolute left-3 top-3 label bg-graphite/75 px-2 py-1" aria-hidden="true">
          Before
        </span>
        <span className="pointer-events-none absolute right-3 top-3 label bg-graphite/75 px-2 py-1" aria-hidden="true">
          After
        </span>
        <label id={labelId} className="sr-only">
          Drag to compare before and after, {pair.title}. Left is before, right is after.
        </label>
        <input
          type="range"
          min={0}
          max={100}
          value={value}
          aria-labelledby={labelId}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={value}
          aria-valuetext={`${value} percent before, ${100 - value} percent after`}
          onChange={(event) => setValue(Number(event.target.value))}
          onPointerDown={(event) => {
            const input = event.currentTarget
            input.setPointerCapture(event.pointerId)
            const rect = input.getBoundingClientRect()
            const next = Math.round(((event.clientX - rect.left) / rect.width) * 100)
            setValue(Math.min(100, Math.max(0, next)))
          }}
          onPointerMove={(event) => {
            const input = event.currentTarget
            if (!input.hasPointerCapture(event.pointerId)) return
            const rect = input.getBoundingClientRect()
            const next = Math.round(((event.clientX - rect.left) / rect.width) * 100)
            setValue(Math.min(100, Math.max(0, next)))
          }}
          className="compare-range"
        />
      </div>
      <figcaption className="mt-3 flex items-baseline justify-between gap-4">
        <span className="label">Fig. — {pair.caption}</span>
        <span className="text-sm text-steel">{pair.title}</span>
      </figcaption>
    </figure>
  )
}
