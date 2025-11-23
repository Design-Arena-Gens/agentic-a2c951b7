export default function Gallery() {
  const items = [
    { title: 'Wordmark', style: 'wordmark' },
    { title: 'Lettermark', style: 'lettermark' },
    { title: 'Symbol', style: 'symbol' },
    { title: 'Emblem', style: 'emblem' },
  ] as const

  return (
    <main className="max-w-6xl mx-auto px-4 py-10">
      <h1 className="text-2xl font-bold mb-6">???? ?????? kotiba</h1>
      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
        {items.map((it, i) => (
          <div key={i} className="rounded-xl border border-slate-200 overflow-hidden bg-white">
            <div className="aspect-square grid place-items-center bg-gradient-to-br from-sky-50 to-white">
              <Sample styleName={it.style} />
            </div>
            <div className="p-3 text-sm text-slate-600">{it.title}</div>
          </div>
        ))}
      </div>
    </main>
  )
}

function Sample({ styleName }: { styleName: 'wordmark'|'lettermark'|'symbol'|'emblem' }) {
  return (
    <svg width="100%" height="100%" viewBox="0 0 600 600">
      {styleName === 'wordmark' && (
        <text x="50%" y="55%" textAnchor="middle" fontFamily="Montserrat, system-ui" fontWeight="900" fontSize="120" fill="#0284c7">kotiba</text>
      )}
      {styleName === 'lettermark' && (
        <>
          <circle cx="300" cy="300" r="120" fill="#0ea5e9" opacity="0.1" />
          <text x="50%" y="60%" textAnchor="middle" fontFamily="Inter, system-ui" fontWeight="900" fontSize="160" fill="#0284c7">K</text>
        </>
      )}
      {styleName === 'symbol' && (
        <>
          <g transform="translate(200,190)">
            <path d="M60 140 C 80 60, 140 60, 160 140" stroke="#0284c7" strokeWidth="12" fill="none" strokeLinecap="round" />
            <path d="M72 128 L110 90 L148 128" stroke="#38bdf8" strokeWidth="12" fill="none" strokeLinecap="round" />
          </g>
          <text x="50%" y="75%" textAnchor="middle" fontFamily="Montserrat, system-ui" fontWeight="800" fontSize="72" fill="#0284c7">kotiba</text>
        </>
      )}
      {styleName === 'emblem' && (
        <>
          <g transform="translate(200,170)">
            <path d="M100 20 L160 50 V110 C160 150 130 170 100 180 C70 170 40 150 40 110 V50 Z" fill="#38bdf8" opacity="0.18" />
            <path d="M70 95 H130" stroke="#0284c7" strokeWidth="10" strokeLinecap="round" />
          </g>
          <text x="50%" y="78%" textAnchor="middle" fontFamily="Montserrat, system-ui" fontWeight="700" fontSize="72" fill="#0284c7">kotiba</text>
        </>
      )}
    </svg>
  )
}
