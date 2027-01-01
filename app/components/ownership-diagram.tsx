'use client'

import { useState } from 'react'

const rows = [40, 100, 160, 220, 280]

const views = {
  before: {
    button: 'Before',
    text: 'Five services wrote to the same data, and nobody owned it.',
  },
  after: {
    button: 'After',
    text: 'One service owns the data. Migrated with zero downtime.',
  },
} as const

type View = keyof typeof views

/** The marker migration at Axon, told in "Giving a Shared Domain One Owner" on ferez96.com. */
export function OwnershipDiagram() {
  const [view, setView] = useState<View>('after')

  return (
    <figure className="diagram rosette rounded-2xl p-5 text-[#eaf1f5] sm:p-6" data-view={view}>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <p className="font-medium">Giving shared data one owner</p>
        <div className="flex gap-1 rounded-full bg-[#203a6b] p-1 text-sm" role="group" aria-label="Show the system">
          {(Object.keys(views) as View[]).map((key) => (
            <button
              key={key}
              type="button"
              aria-pressed={view === key}
              onClick={() => setView(key)}
              className="cursor-pointer rounded-full px-3 py-1 aria-pressed:bg-green aria-pressed:text-indigo"
            >
              {views[key].button}
            </button>
          ))}
        </div>
      </div>
      <svg viewBox="0 0 440 320" role="img" aria-label={views[view].text}>
        <g className="before">
          {rows.map((y) => (
            <path key={y} className="wire" d={`M112 ${y} C220 ${y} 240 160 344 160`} />
          ))}
        </g>
        <g className="after">
          {rows.map((y) => (
            <path key={y} className="wire" d={`M112 ${y} C150 ${y} 140 160 178 160`} />
          ))}
          <path className="wire" d="M282 160 H344" />
          <g className="owner">
            <rect x="178" y="130" width="104" height="60" rx="10" />
            <text x="230" y="160">marker</text>
          </g>
        </g>
        {rows.map((y) => (
          <g key={y}>
            <rect x="2" y={y - 19} width="110" height="38" rx="8" />
            <text x="57" y={y}>service</text>
          </g>
        ))}
        <path className="store" d="M344 128 v64 c0 20 92 20 92 0 v-64" />
        <ellipse className="store" cx="390" cy="128" rx="46" ry="14" />
        <text x="390" y="172">data</text>
      </svg>
      <figcaption className="mt-5 min-h-12 text-sm leading-relaxed text-[#c0cedb]" aria-live="polite">
        {views[view].text}
      </figcaption>
    </figure>
  )
}
