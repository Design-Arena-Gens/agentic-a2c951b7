"use client"
import { useMemo, useRef, useState } from 'react'
import { toSvg, toPng } from 'html-to-image'
import clsx from 'clsx'

const STYLES = ['wordmark','lettermark','symbol','emblem'] as const

type StyleName = typeof STYLES[number]

type Color = { name: string; primary: string; secondary: string; bg: string }

const PALETTES: Color[] = [
  { name: 'Sky', primary: '#0284c7', secondary: '#38bdf8', bg: '#f0f9ff' },
  { name: 'Royal', primary: '#4338ca', secondary: '#60a5fa', bg: '#eef2ff' },
  { name: 'Emerald', primary: '#047857', secondary: '#34d399', bg: '#ecfdf5' },
  { name: 'Charcoal', primary: '#111827', secondary: '#6b7280', bg: '#f9fafb' },
]

export default function Studio() {
  const [text, setText] = useState('kotiba')
  const [styleName, setStyleName] = useState<StyleName>('wordmark')
  const [palette, setPalette] = useState<Color>(PALETTES[0])
  const nodeRef = useRef<HTMLDivElement>(null)

  const fileBase = useMemo(() => `${text}-${styleName}`.toLowerCase().replace(/\s+/g,'-'), [text, styleName])

  const onExportSvg = async () => {
    if (!nodeRef.current) return
    const dataUrl = await toSvg(nodeRef.current, { cacheBust: true, pixelRatio: 1 })
    download(dataUrl, `${fileBase}.svg`)
  }

  const onExportPng = async () => {
    if (!nodeRef.current) return
    const dataUrl = await toPng(nodeRef.current, { cacheBust: true, pixelRatio: 2, backgroundColor: palette.bg })
    download(dataUrl, `${fileBase}.png`)
  }

  return (
    <main className="max-w-6xl mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row gap-6">
        <div className="basis-64 shrink-0 space-y-6">
          <div>
            <label className="block text-sm text-slate-600 mb-1">?????</label>
            <input value={text} onChange={e=>setText(e.target.value)} className="w-full rounded-md border border-slate-200 px-3 py-2" placeholder="kotiba" />
          </div>
          <div>
            <label className="block text-sm text-slate-600 mb-1">?????</label>
            <div className="grid grid-cols-2 gap-2">
              {STYLES.map(s => (
                <button key={s} onClick={()=>setStyleName(s)} className={clsx('px-3 py-2 rounded-md border', styleName===s ? 'bg-brand text-white border-brand' : 'border-slate-200')}>{labelOf(s)}</button>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-sm text-slate-600 mb-1">???????</label>
            <div className="flex flex-wrap gap-2">
              {PALETTES.map(p => (
                <button key={p.name} onClick={()=>setPalette(p)} title={p.name} className={clsx('rounded-full p-0.5 border', palette.name===p.name ? 'border-brand' : 'border-slate-200')}>
                  <span className="inline-flex items-center gap-1 rounded-full px-2 py-1 bg-white">
                    <span className="w-4 h-4 rounded-full" style={{ background:p.primary }} />
                    <span className="w-4 h-4 rounded-full" style={{ background:p.secondary }} />
                  </span>
                </button>
              ))}
            </div>
          </div>
          <div className="flex gap-2 pt-2">
            <button onClick={onExportSvg} className="px-4 py-2 rounded-md bg-slate-900 text-white">????? SVG</button>
            <button onClick={onExportPng} className="px-4 py-2 rounded-md border border-slate-300">????? PNG</button>
          </div>
        </div>

        <div className="flex-1">
          <div className="rounded-xl border border-slate-200 overflow-hidden" style={{ background: palette.bg }}>
            <div ref={nodeRef} className="aspect-[16/9] grid place-items-center">
              <Logo text={text} styleName={styleName} primary={palette.primary} secondary={palette.secondary} />
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}

function labelOf(s: StyleName) {
  switch (s) {
    case 'wordmark': return 'Wordmark'
    case 'lettermark': return 'Lettermark'
    case 'symbol': return 'Symbol'
    case 'emblem': return 'Emblem'
  }
}

function download(dataUrl: string, filename: string) {
  const a = document.createElement('a')
  a.href = dataUrl
  a.download = filename
  a.click()
}

function Logo({ text, styleName, primary, secondary }: { text: string; styleName: StyleName; primary: string; secondary: string }) {
  return (
    <svg width="100%" height="100%" viewBox="0 0 1200 675" xmlns="http://www.w3.org/2000/svg">
      {styleName === 'wordmark' && (
        <>
          <defs>
            <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={secondary}/>
              <stop offset="100%" stopColor={primary}/>
            </linearGradient>
            <filter id="softShadow" x="-50%" y="-50%" width="200%" height="200%">
              <feDropShadow dx="0" dy="10" stdDeviation="12" floodColor={primary} floodOpacity="0.25" />
            </filter>
          </defs>
          <text x="50%" y="53%" textAnchor="middle" fontFamily="Montserrat, system-ui" fontSize="200" fontWeight="900" fill="url(#grad)" filter="url(#softShadow)">{text}</text>
        </>
      )}

      {styleName === 'lettermark' && (
        <>
          <circle cx="600" cy="340" r="170" fill={secondary} opacity="0.12" />
          <circle cx="600" cy="340" r="145" fill={secondary} opacity="0.12" />
          <text x="50%" y="57%" textAnchor="middle" fontFamily="Inter, system-ui" fontSize="280" fontWeight="900" fill={primary}>{(text || 'K')[0]?.toUpperCase()}</text>
        </>
      )}

      {styleName === 'symbol' && (
        <>
          <g transform="translate(350,210)">
            <SymbolMark primary={primary} secondary={secondary} />
          </g>
          <text x="58%" y="52%" textAnchor="start" fontFamily="Montserrat, system-ui" fontSize="120" fontWeight="800" fill={primary}>{text}</text>
        </>
      )}

      {styleName === 'emblem' && (
        <>
          <g transform="translate(350,220)">
            <ShieldEmblem primary={primary} secondary={secondary} />
          </g>
          <text x="50%" y="70%" textAnchor="middle" fontFamily="Montserrat, system-ui" fontSize="100" fontWeight="700" fill={primary}>{text}</text>
        </>
      )}
    </svg>
  )
}

function SymbolMark({ primary, secondary }: { primary: string; secondary: string }) {
  return (
    <svg width="220" height="220" viewBox="0 0 220 220">
      <defs>
        <linearGradient id="symg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={secondary}/>
          <stop offset="100%" stopColor={primary}/>
        </linearGradient>
      </defs>
      <circle cx="110" cy="110" r="80" fill="url(#symg)" opacity="0.22" />
      <path d="M60 140 C 80 60, 140 60, 160 140" stroke={primary} strokeWidth="12" fill="none" strokeLinecap="round" />
      <path d="M72 128 L110 90 L148 128" stroke={secondary} strokeWidth="12" fill="none" strokeLinecap="round" />
    </svg>
  )
}

function ShieldEmblem({ primary, secondary }: { primary: string; secondary: string }) {
  return (
    <svg width="200" height="200" viewBox="0 0 200 200">
      <defs>
        <linearGradient id="emg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={secondary}/>
          <stop offset="100%" stopColor={primary}/>
        </linearGradient>
      </defs>
      <path d="M100 20 L160 50 V110 C160 150 130 170 100 180 C70 170 40 150 40 110 V50 Z" fill="url(#emg)" opacity="0.18" />
      <path d="M70 95 H130" stroke={primary} strokeWidth="10" strokeLinecap="round" />
      <path d="M85 75 H115" stroke={secondary} strokeWidth="10" strokeLinecap="round" />
      <path d="M85 115 H115" stroke={secondary} strokeWidth="10" strokeLinecap="round" />
    </svg>
  )
}
