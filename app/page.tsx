import Link from 'next/link'

export default function Home() {
  return (
    <main className="max-w-6xl mx-auto px-4 py-12">
      <header className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between mb-10">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold font-display tracking-tight">Kotiba Logo Studio</h1>
          <p className="text-slate-600 mt-2">??? ???? ??????? ???? <b>kotiba</b> ?????? ?? ???? ????????.</p>
        </div>
        <div className="flex gap-3">
          <Link className="px-4 py-2 rounded-md bg-brand text-white shadow-soft" href="/studio">???? ????</Link>
          <Link className="px-4 py-2 rounded-md border border-slate-200" href="/gallery">???? ????????</Link>
        </div>
      </header>

      <section className="grid md:grid-cols-3 gap-6">
        <Card title="Wordmark">
          <Preview title="kotiba" styleName="wordmark" />
        </Card>
        <Card title="Lettermark">
          <Preview title="K" styleName="lettermark" />
        </Card>
        <Card title="Emblem">
          <Preview title="kotiba" styleName="emblem" />
        </Card>
      </section>

      <footer className="mt-12 text-sm text-slate-500">
        ?????: ?? ?????? ????????? ??????? ?????? ???????? ?? SVG/PNG.
      </footer>
    </main>
  )
}

function Card({ title, children }: { title: string, children: React.ReactNode }) {
  return (
    <div className="rounded-xl border border-slate-200 p-4 bg-white">
      <div className="text-xs uppercase tracking-wider text-slate-500 mb-2">{title}</div>
      {children}
    </div>
  )
}

function Preview({ title, styleName }: { title: string, styleName: 'wordmark'|'lettermark'|'emblem' }) {
  return (
    <div className="aspect-[16/9] rounded-lg grid place-items-center bg-gradient-to-br from-sky-50 to-white border border-slate-100">
      <svg width="100%" height="100%" viewBox="0 0 800 450">
        {styleName === 'wordmark' && (
          <>
            <defs>
              <linearGradient id="g1" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#38bdf8" />
                <stop offset="100%" stopColor="#0284c7" />
              </linearGradient>
              <filter id="s" x="-50%" y="-50%" width="200%" height="200%">
                <feDropShadow dx="0" dy="6" stdDeviation="6" floodColor="#0284c7" floodOpacity="0.25" />
              </filter>
            </defs>
            <text x="50%" y="52%" textAnchor="middle" fontFamily="Montserrat, system-ui" fontWeight="800" fontSize="112" fill="url(#g1)" filter="url(#s)">{title}</text>
          </>
        )}
        {styleName === 'lettermark' && (
          <>
            <circle cx="400" cy="225" r="110" fill="#0ea5e9" opacity="0.12" />
            <circle cx="400" cy="225" r="98" fill="#0ea5e9" opacity="0.12" />
            <text x="50%" y="55%" textAnchor="middle" fontFamily="Inter, system-ui" fontWeight="900" fontSize="160" fill="#0284c7">{title}</text>
          </>
        )}
        {styleName === 'emblem' && (
          <>
            <rect x="180" y="150" width="440" height="150" rx="18" fill="#0ea5e9" opacity="0.1" />
            <path d="M220 225h40l20 30 20-60 20 90 20-60 20 30h40" stroke="#0284c7" strokeWidth="10" fill="none" strokeLinecap="round" />
            <text x="50%" y="72%" textAnchor="middle" fontFamily="Montserrat, system-ui" fontWeight="700" fontSize="62" fill="#0ea5e9">{title}</text>
          </>
        )}
      </svg>
    </div>
  )
}
