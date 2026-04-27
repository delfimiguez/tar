import { useState, useEffect, useRef } from 'react'

// ── Utility: fade-in on scroll ──────────────────────────────────────────────
function useReveal() {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect() } },
      { threshold: 0.12 }
    )
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])
  return [ref, visible]
}

function Reveal({ children, delay = 0, className = '' }) {
  const [ref, visible] = useReveal()
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(28px)',
        transition: `opacity 0.7s ease ${delay}ms, transform 0.7s ease ${delay}ms`,
      }}
    >
      {children}
    </div>
  )
}

// ── Shared layout pieces ─────────────────────────────────────────────────────
function SectionLabel({ children }) {
  return <p className="section-label mb-4">{children}</p>
}

function Divider() {
  return <div className="divider my-16 md:my-24" />
}

// ── 1. HERO ──────────────────────────────────────────────────────────────────
function Hero() {
  const [loaded, setLoaded] = useState(false)
  useEffect(() => { setTimeout(() => setLoaded(true), 100) }, [])

  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden px-6 md:px-16 pt-24 pb-16">
      {/* grid background */}
      <div className="absolute inset-0 grid-bg opacity-60 pointer-events-none" />

      {/* decorative accent circles */}
      <div className="absolute top-20 right-12 w-64 h-64 rounded-full bg-sage/10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-20 left-8 w-48 h-48 rounded-full bg-clay/10 blur-3xl pointer-events-none" />

      {/* nav */}
      <nav
        className="absolute top-0 left-0 right-0 flex items-center justify-between px-6 md:px-16 py-6"
        style={{ opacity: loaded ? 1 : 0, transition: 'opacity 0.6s ease 0.2s' }}
      >
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 bg-charcoal rounded-sm flex items-center justify-center">
            <span className="text-canvas font-display font-bold text-xs">VS</span>
          </div>
          <span className="font-body font-medium text-sm text-ink">Visual Systems</span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm font-body font-medium text-ink/60">
          <a href="#brand" className="hover:text-sage transition-colors">Brand</a>
          <a href="#formats" className="hover:text-sage transition-colors">Formats</a>
          <a href="#deck" className="hover:text-sage transition-colors">Deck</a>
          <a href="#process" className="hover:text-sage transition-colors">Process</a>
          <a href="#cta" className="bg-charcoal text-canvas px-4 py-2 rounded-full hover:bg-ink transition-colors">Contact</a>
        </div>
      </nav>

      {/* hero content */}
      <div className="relative z-10 max-w-5xl">
        <div
          style={{ opacity: loaded ? 1 : 0, transform: loaded ? 'none' : 'translateY(16px)', transition: 'all 0.6s ease 0.3s' }}
        >
          <SectionLabel>Graphic Design Portfolio · 2025</SectionLabel>
        </div>

        <h1
          className="display-heading text-5xl md:text-7xl lg:text-8xl text-charcoal mt-4 mb-6 max-w-4xl"
          style={{ opacity: loaded ? 1 : 0, transform: loaded ? 'none' : 'translateY(24px)', transition: 'all 0.8s ease 0.45s' }}
        >
          I turn ideas into{' '}
          <span className="italic text-clay">scalable</span>
          <br />visual systems.
        </h1>

        <p
          className="text-ink/60 text-lg md:text-xl font-body font-light max-w-2xl leading-relaxed mb-10"
          style={{ opacity: loaded ? 1 : 0, transform: loaded ? 'none' : 'translateY(20px)', transition: 'all 0.7s ease 0.6s' }}
        >
          Digital, print, editorial, event and presentation design —
          built with consistency, clarity and visual storytelling.
        </p>

        <div
          className="flex flex-wrap gap-4"
          style={{ opacity: loaded ? 1 : 0, transition: 'opacity 0.7s ease 0.75s' }}
        >
          <a
            href="#brand"
            className="bg-charcoal text-canvas px-7 py-3.5 rounded-full font-body font-medium text-sm hover:bg-sage transition-all duration-300 hover:shadow-lg"
          >
            View system →
          </a>
          <a
            href="#formats"
            className="border border-charcoal/30 text-charcoal px-7 py-3.5 rounded-full font-body font-medium text-sm hover:border-clay hover:text-clay transition-all duration-300"
          >
            Open portfolio
          </a>
        </div>
      </div>

      {/* floating format chips */}
      <div
        className="absolute right-6 md:right-16 top-1/2 -translate-y-1/2 hidden lg:flex flex-col gap-3"
        style={{ opacity: loaded ? 1 : 0, transition: 'opacity 1s ease 1s' }}
      >
        {['Brand Identity', 'Editorial', 'Social Media', 'Presentations', 'Infographics', 'Event Design'].map((t, i) => (
          <div
            key={t}
            className="bg-cream border border-mist text-ink/50 tag px-3 py-2 rounded-lg"
            style={{ animationDelay: `${i * 0.3}s`, animation: 'float 4s ease-in-out infinite' }}
          >
            {t}
          </div>
        ))}
      </div>

      {/* scroll cue */}
      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        style={{ opacity: loaded ? 0.4 : 0, transition: 'opacity 1s ease 1.2s' }}
      >
        <span className="tag text-ink/40">Scroll</span>
        <div className="w-px h-10 bg-charcoal/30 animate-pulse" />
      </div>
    </section>
  )
}

// ── 2. BRAND FOUNDATION ──────────────────────────────────────────────────────
function BrandFoundation() {
  const colors = [
    { name: 'Canvas', hex: '#F7F5F0', dark: false },
    { name: 'Charcoal', hex: '#1C1C1E', dark: true },
    { name: 'Sage', hex: '#7A9E8E', dark: true },
    { name: 'Clay', hex: '#C4856A', dark: true },
    { name: 'Slate', hex: '#8B9BAD', dark: true },
    { name: 'Mist', hex: '#E8E4DC', dark: false },
  ]

  return (
    <section id="brand" className="px-6 md:px-16 py-20">
      <Reveal>
        <SectionLabel>02 — Brand Foundation</SectionLabel>
        <h2 className="display-heading text-4xl md:text-5xl text-charcoal mb-4">
          The system starts here.
        </h2>
        <p className="text-ink/55 font-body max-w-xl leading-relaxed mb-14">
          Every visual system begins with a strong foundation: mark, palette, type, and rules that hold across any format.
        </p>
      </Reveal>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

        {/* Logo mark */}
        <Reveal delay={50} className="lg:col-span-1">
          <div className="bg-charcoal rounded-2xl p-8 h-52 flex flex-col justify-between card-hover">
            <span className="tag text-canvas/40">Primary mark</span>
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 border-2 border-canvas rounded-xl flex items-center justify-center">
                <span className="font-display text-canvas text-2xl font-bold italic">A</span>
              </div>
              <div>
                <p className="font-display text-canvas text-xl font-semibold">Atelier</p>
                <p className="tag text-canvas/40 mt-1">Studio Brand</p>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Colour palette */}
        <Reveal delay={100} className="lg:col-span-2">
          <div className="bg-cream border border-mist rounded-2xl p-8 h-52 flex flex-col justify-between card-hover">
            <span className="tag text-ink/40">Colour palette</span>
            <div className="flex gap-3 flex-wrap">
              {colors.map(c => (
                <div key={c.name} className="flex flex-col items-center gap-1.5">
                  <div
                    className="w-10 h-10 rounded-lg border border-black/10 shadow-sm"
                    style={{ background: c.hex }}
                  />
                  <span className="tag text-ink/40" style={{ fontSize: '0.55rem' }}>{c.name}</span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Typography */}
        <Reveal delay={150} className="lg:col-span-2">
          <div className="bg-sage/10 border border-sage/20 rounded-2xl p-8 card-hover">
            <span className="tag text-sage/70 mb-6 block">Typography system</span>
            <div className="space-y-2">
              <p className="font-display text-5xl font-bold text-charcoal leading-none">Aa</p>
              <p className="font-display text-2xl italic text-clay">Playfair Display</p>
              <p className="text-sm font-body text-ink/50 mt-3">Headings · Display · Accent</p>
              <div className="h-px bg-sage/20 my-4" />
              <p className="font-body text-base text-ink/70">DM Sans — Body text, UI labels, navigation</p>
              <p className="font-mono text-sm text-slate">DM Mono — Tags, codes, metadata</p>
            </div>
          </div>
        </Reveal>

        {/* Icon style */}
        <Reveal delay={200}>
          <div className="bg-clay/10 border border-clay/20 rounded-2xl p-8 card-hover">
            <span className="tag text-clay/70 mb-6 block">Icon style</span>
            <div className="grid grid-cols-3 gap-4">
              {[
                { d: 'M4 6h16M4 12h16M4 18h10', label: 'Nav' },
                { d: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z', label: 'Check' },
                { d: 'M13 10V3L4 14h7v7l9-11h-7z', label: 'Flash' },
                { d: 'M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z', label: 'Img' },
                { d: 'M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z', label: 'Chat' },
                { d: 'M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4', label: 'Tune' },
              ].map(ic => (
                <div key={ic.label} className="flex flex-col items-center gap-1">
                  <div className="w-10 h-10 rounded-lg bg-clay/10 flex items-center justify-center">
                    <svg viewBox="0 0 24 24" fill="none" stroke="#C4856A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
                      <path d={ic.d} />
                    </svg>
                  </div>
                  <span className="tag text-ink/30" style={{ fontSize: '0.55rem' }}>{ic.label}</span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Grid / spacing */}
        <Reveal delay={250} className="lg:col-span-3">
          <div className="bg-cream border border-mist rounded-2xl p-8 card-hover">
            <span className="tag text-ink/40 mb-6 block">Grid &amp; spacing rules</span>
            <div className="flex flex-wrap gap-6 items-center">
              <div className="flex gap-1 items-end">
                {[8, 16, 24, 32, 48, 64, 96].map(s => (
                  <div key={s} className="flex flex-col items-center gap-1">
                    <div className="bg-sage/30 rounded-sm" style={{ width: 12, height: s / 2 }} />
                    <span className="tag text-ink/30" style={{ fontSize: '0.5rem' }}>{s}</span>
                  </div>
                ))}
              </div>
              <div className="h-px bg-mist flex-1 hidden md:block" />
              <div className="flex gap-2">
                {[1, 2, 3, 4].map(c => (
                  <div key={c} className="flex gap-0.5">
                    {Array.from({ length: c }).map((_, i) => (
                      <div key={i} className="w-6 h-8 bg-slate/20 rounded-sm" />
                    ))}
                  </div>
                ))}
              </div>
              <div className="hidden md:flex gap-4 text-ink/40 tag">
                <span>4-col</span>
                <span>8-col</span>
                <span>12-col</span>
                <span>16px base</span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

// ── 3. MULTI-FORMAT ASSET SYSTEM ─────────────────────────────────────────────
const formatCards = [
  {
    label: 'Web Banner', size: '1200 × 628', bg: 'bg-sage/15',
    preview: () => (
      <div className="w-full h-20 rounded-lg bg-sage/20 flex items-center justify-between px-4 border border-sage/30">
        <div className="flex flex-col gap-1">
          <div className="h-2 w-24 bg-sage rounded" />
          <div className="h-1.5 w-16 bg-sage/40 rounded" />
        </div>
        <div className="w-12 h-6 bg-sage/60 rounded-full" />
      </div>
    )
  },
  {
    label: 'Social Post', size: '1080 × 1080', bg: 'bg-clay/10',
    preview: () => (
      <div className="w-20 h-20 rounded-xl bg-clay/20 border border-clay/30 mx-auto flex flex-col items-center justify-center gap-1.5">
        <div className="w-8 h-8 rounded-full bg-clay/30" />
        <div className="h-1.5 w-10 bg-clay/40 rounded" />
      </div>
    )
  },
  {
    label: 'Paid Ad', size: '300 × 250', bg: 'bg-slate/10',
    preview: () => (
      <div className="w-24 h-20 rounded-lg bg-slate/20 border border-slate/30 mx-auto p-2 flex flex-col justify-between">
        <div className="h-1.5 w-12 bg-slate/50 rounded" />
        <div className="h-8 w-full bg-slate/20 rounded" />
        <div className="h-4 w-10 bg-slate/50 rounded-full mx-auto" />
      </div>
    )
  },
  {
    label: 'Event Flyer', size: 'A5 Print', bg: 'bg-charcoal/5',
    preview: () => (
      <div className="w-16 h-24 rounded-lg bg-charcoal/10 border border-charcoal/20 mx-auto p-2 flex flex-col gap-1.5">
        <div className="h-8 w-full bg-charcoal/15 rounded" />
        <div className="h-1.5 w-10 bg-clay/50 rounded" />
        <div className="h-1 w-8 bg-charcoal/20 rounded" />
        <div className="h-1 w-10 bg-charcoal/20 rounded" />
        <div className="mt-auto h-3 w-10 bg-charcoal/30 rounded-full mx-auto" />
      </div>
    )
  },
  {
    label: 'Badge', size: '85 × 55mm', bg: 'bg-sage/10',
    preview: () => (
      <div className="w-24 h-16 rounded-xl bg-charcoal border border-charcoal/30 mx-auto p-2 flex gap-2 items-center">
        <div className="w-8 h-8 rounded-full bg-sage/40 flex-shrink-0" />
        <div className="flex flex-col gap-1">
          <div className="h-1.5 w-10 bg-canvas/60 rounded" />
          <div className="h-1 w-7 bg-canvas/30 rounded" />
        </div>
      </div>
    )
  },
  {
    label: 'Roll-up', size: '850 × 2000mm', bg: 'bg-clay/10',
    preview: () => (
      <div className="w-10 h-28 rounded-lg bg-clay/20 border border-clay/30 mx-auto p-1.5 flex flex-col gap-1 items-center">
        <div className="w-6 h-6 rounded-full bg-clay/40" />
        <div className="h-1 w-6 bg-clay/60 rounded" />
        <div className="h-1 w-5 bg-clay/30 rounded" />
        <div className="h-1 w-5 bg-clay/30 rounded" />
        <div className="mt-auto h-1 w-6 bg-clay/50 rounded" />
      </div>
    )
  },
  {
    label: 'Poster', size: 'A2 Print', bg: 'bg-sage/10',
    preview: () => (
      <div className="w-14 h-20 rounded-lg bg-charcoal/90 border border-charcoal/50 mx-auto p-2 flex flex-col gap-1">
        <div className="h-6 w-full rounded bg-sage/30" />
        <div className="h-1.5 w-7 bg-clay/70 rounded" />
        <div className="h-1 w-8 bg-canvas/20 rounded" />
        <div className="mt-auto h-1 w-6 bg-canvas/15 rounded" />
      </div>
    )
  },
  {
    label: 'Presentation', size: '16:9 Slide', bg: 'bg-slate/10',
    preview: () => (
      <div className="w-28 h-16 rounded-lg bg-charcoal/5 border border-charcoal/15 mx-auto p-2 flex gap-2">
        <div className="flex-1 flex flex-col gap-1">
          <div className="h-2 w-12 bg-charcoal/30 rounded" />
          <div className="h-1 w-8 bg-charcoal/15 rounded" />
        </div>
        <div className="w-10 h-full bg-sage/20 rounded" />
      </div>
    )
  },
  {
    label: 'Infographic', size: 'A4 / Web', bg: 'bg-clay/10',
    preview: () => (
      <div className="w-14 h-20 rounded-lg bg-cream border border-clay/20 mx-auto p-1.5 flex flex-col gap-1">
        <div className="h-1.5 w-8 bg-clay/60 rounded mx-auto" />
        {[60, 40, 75, 50].map((w, i) => (
          <div key={i} className="flex items-center gap-1">
            <div className="h-2 bg-clay/30 rounded" style={{ width: `${w}%` }} />
          </div>
        ))}
        <div className="mt-auto h-4 w-full bg-clay/10 rounded flex items-center gap-1 px-1">
          <div className="w-2 h-2 rounded-full bg-clay/40" />
          <div className="h-1 w-6 bg-clay/20 rounded" />
        </div>
      </div>
    )
  },
  {
    label: 'Editorial', size: 'A4 One-pager', bg: 'bg-charcoal/5',
    preview: () => (
      <div className="w-14 h-20 rounded-lg bg-cream border border-charcoal/15 mx-auto p-1.5 flex gap-1">
        <div className="flex flex-col gap-1 flex-1">
          <div className="h-5 w-full bg-sage/20 rounded" />
          <div className="h-1 w-full bg-charcoal/10 rounded" />
          <div className="h-1 w-4/5 bg-charcoal/10 rounded" />
          <div className="h-1 w-3/5 bg-charcoal/10 rounded" />
        </div>
        <div className="flex flex-col gap-1">
          <div className="w-4 h-12 bg-charcoal/10 rounded" />
          <div className="w-4 h-4 bg-clay/20 rounded" />
        </div>
      </div>
    )
  },
]

function MultiFormat() {
  return (
    <section id="formats" className="px-6 md:px-16 py-20">
      <Reveal>
        <SectionLabel>03 — Multi-Format Asset System</SectionLabel>
        <h2 className="display-heading text-4xl md:text-5xl text-charcoal mb-4">
          One system.<br />
          <span className="italic text-sage">Every channel.</span>
        </h2>
        <p className="text-ink/55 font-body max-w-xl leading-relaxed mb-14">
          The same visual DNA expressed across every format your brand needs — digital and print, big and small.
        </p>
      </Reveal>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5">
        {formatCards.map((card, i) => (
          <Reveal key={card.label} delay={i * 40}>
            <div className={`${card.bg} border border-charcoal/10 rounded-2xl p-5 flex flex-col gap-4 card-hover cursor-default`}>
              <div className="flex items-center justify-center min-h-[5.5rem]">
                <card.preview />
              </div>
              <div>
                <p className="font-body font-medium text-sm text-charcoal">{card.label}</p>
                <p className="tag text-ink/40 mt-0.5">{card.size}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

// ── 4. ONE MESSAGE, MANY FORMATS ─────────────────────────────────────────────
function OneMessage() {
  const formats = [
    {
      label: 'Instagram Story', dim: '9:16',
      render: () => (
        <div className="w-24 h-40 rounded-2xl bg-charcoal flex flex-col overflow-hidden relative mx-auto">
          <div className="absolute inset-0 bg-gradient-to-b from-sage/30 to-clay/30" />
          <div className="relative z-10 p-3 mt-auto">
            <div className="h-1 w-8 bg-canvas/40 rounded mb-2" />
            <p className="font-display text-canvas text-xs font-bold italic leading-tight">"Less noise.<br/>More clarity."</p>
            <div className="mt-3 h-5 w-14 bg-canvas/20 rounded-full flex items-center justify-center">
              <div className="h-1 w-8 bg-canvas/60 rounded" />
            </div>
          </div>
        </div>
      )
    },
    {
      label: 'LinkedIn Post', dim: '1:1',
      render: () => (
        <div className="w-36 rounded-xl bg-white border border-charcoal/10 p-3 mx-auto">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-6 h-6 rounded-full bg-slate/30" />
            <div>
              <div className="h-1.5 w-14 bg-charcoal/30 rounded" />
              <div className="h-1 w-10 bg-charcoal/15 rounded mt-0.5" />
            </div>
          </div>
          <div className="h-16 w-full bg-sage/15 rounded-lg mb-2 flex items-center justify-center">
            <p className="font-display text-sage text-xs font-bold italic text-center">"Less noise."</p>
          </div>
          <div className="space-y-1">
            <div className="h-1 w-full bg-charcoal/10 rounded" />
            <div className="h-1 w-4/5 bg-charcoal/10 rounded" />
          </div>
        </div>
      )
    },
    {
      label: 'A4 Flyer', dim: 'A4 Print',
      render: () => (
        <div className="w-24 h-32 rounded-xl bg-cream border border-charcoal/15 p-3 flex flex-col mx-auto">
          <div className="flex-1 bg-charcoal/5 rounded-lg flex items-center justify-center">
            <p className="font-display text-charcoal text-[0.5rem] font-bold italic text-center leading-tight">"Less noise.<br/>More clarity."</p>
          </div>
          <div className="mt-2 space-y-0.5">
            <div className="h-1 w-full bg-charcoal/15 rounded" />
            <div className="h-1 w-3/4 bg-charcoal/10 rounded" />
            <div className="mt-1 h-3 w-12 bg-clay/30 rounded-full" />
          </div>
        </div>
      )
    },
    {
      label: 'PowerPoint Slide', dim: '16:9',
      render: () => (
        <div className="w-40 h-24 rounded-xl bg-charcoal border border-charcoal/30 p-3 flex mx-auto">
          <div className="flex-1 flex flex-col justify-center">
            <p className="font-display text-canvas text-xs font-bold italic leading-tight">"Less noise.<br/>More clarity."</p>
            <div className="mt-2 h-1 w-12 bg-sage/60 rounded" />
          </div>
          <div className="w-10 h-full bg-sage/20 rounded-lg ml-2" />
        </div>
      )
    },
    {
      label: 'Web Header', dim: '1440 × 500',
      render: () => (
        <div className="w-full h-20 rounded-xl bg-canvas border border-mist flex items-center px-4 gap-4">
          <div className="flex flex-col gap-1.5 flex-1">
            <p className="font-display text-charcoal text-xs font-bold italic">"Less noise. More clarity."</p>
            <div className="h-1 w-16 bg-clay/50 rounded" />
          </div>
          <div className="w-12 h-6 bg-charcoal/80 rounded-full flex-shrink-0" />
        </div>
      )
    },
  ]

  return (
    <section className="px-6 md:px-16 py-20 bg-charcoal rounded-3xl mx-4 md:mx-8 mb-8">
      <Reveal>
        <SectionLabel>04 — Campaign Adaptation</SectionLabel>
        <h2 className="display-heading text-4xl md:text-5xl text-canvas mb-4">
          One message,<br />
          <span className="italic text-clay">many formats.</span>
        </h2>
        <p className="text-canvas/50 font-body max-w-xl leading-relaxed mb-14">
          A single campaign idea adapted with precision and consistency across every touchpoint.
        </p>
      </Reveal>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 items-end">
        {formats.map((f, i) => (
          <Reveal key={f.label} delay={i * 80}>
            <div className="group">
              <div className="bg-charcoal/40 border border-canvas/10 rounded-2xl p-5 hover:border-sage/40 transition-all duration-300 hover:bg-charcoal/60">
                {f.render()}
              </div>
              <p className="font-body font-medium text-sm text-canvas/70 mt-3 text-center">{f.label}</p>
              <p className="tag text-canvas/30 text-center mt-0.5">{f.dim}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

// ── 5. DECK MOCKUPS ──────────────────────────────────────────────────────────
const slides = [
  {
    num: '01', type: 'Cover', color: 'bg-charcoal',
    title: 'Campaign Name', sub: 'Annual Brand Report · 2025',
    accent: 'bg-sage',
    render: () => (
      <div className="w-full aspect-video rounded-xl bg-charcoal relative overflow-hidden flex flex-col justify-end p-5">
        <div className="absolute top-0 right-0 w-2/5 h-full bg-sage/15" />
        <div className="absolute top-4 right-4 w-12 h-12 rounded-full border border-canvas/20" />
        <div className="relative z-10">
          <div className="h-px w-10 bg-clay mb-3" />
          <p className="font-display text-canvas text-lg font-bold italic leading-tight">Campaign<br/>Name</p>
          <p className="tag text-canvas/40 mt-2">Annual Brand Report · 2025</p>
        </div>
      </div>
    )
  },
  {
    num: '02', type: 'Challenge', color: 'bg-clay/10',
    title: 'The problem', sub: 'Context & research brief',
    render: () => (
      <div className="w-full aspect-video rounded-xl bg-cream border border-clay/20 relative overflow-hidden flex flex-col justify-between p-5">
        <div>
          <p className="tag text-clay/60 mb-2">02 — Challenge</p>
          <p className="font-display text-charcoal text-base font-semibold leading-snug max-w-[60%]">The market<br/>changed.<br/>Did we?</p>
        </div>
        <div className="flex gap-3">
          {['42%', '3×', '–18pts'].map(s => (
            <div key={s} className="bg-clay/10 rounded-lg px-3 py-2">
              <p className="font-display text-clay text-sm font-bold">{s}</p>
            </div>
          ))}
        </div>
      </div>
    )
  },
  {
    num: '03', type: 'Insight', color: 'bg-sage/10',
    title: 'The key insight', sub: 'Research to direction',
    render: () => (
      <div className="w-full aspect-video rounded-xl bg-sage/10 border border-sage/20 relative overflow-hidden flex flex-col justify-center p-5">
        <p className="tag text-sage/70 mb-4">03 — Insight</p>
        <div className="flex gap-2 mb-4">
          {[65, 85, 45, 90, 60].map((h, i) => (
            <div key={i} className="flex-1 bg-sage/20 rounded-sm relative overflow-hidden">
              <div className="bg-sage/60 rounded-sm absolute bottom-0 left-0 right-0" style={{ height: `${h}%` }} />
            </div>
          ))}
        </div>
        <p className="font-display text-charcoal text-sm font-semibold italic max-w-[70%]">"Clarity outperforms volume, every time."</p>
      </div>
    )
  },
  {
    num: '04', type: 'Concept', color: 'bg-charcoal/5',
    title: 'Visual concept', sub: 'Design direction',
    render: () => (
      <div className="w-full aspect-video rounded-xl bg-charcoal/90 relative overflow-hidden flex items-center justify-center">
        <div className="absolute inset-0 grid-bg opacity-20" />
        <div className="relative z-10 flex flex-col items-center gap-3">
          <div className="flex gap-2">
            <div className="w-8 h-8 rounded-full bg-canvas/10 border border-canvas/20" />
            <div className="w-8 h-8 rounded-full bg-sage/30" />
            <div className="w-8 h-8 rounded-full bg-clay/40" />
          </div>
          <p className="font-display text-canvas text-base font-bold italic">Concept Direction</p>
          <p className="tag text-canvas/30">Visual identity · Tone · Grid</p>
        </div>
      </div>
    )
  },
  {
    num: '05', type: 'Rollout', color: 'bg-clay/10',
    title: 'Final rollout', sub: 'Deliverables & timeline',
    render: () => (
      <div className="w-full aspect-video rounded-xl bg-cream border border-clay/20 relative overflow-hidden flex flex-col justify-between p-5">
        <div>
          <p className="tag text-clay/60 mb-2">05 — Campaign Rollout</p>
          <p className="font-display text-charcoal text-sm font-semibold">Full system delivered.</p>
        </div>
        <div className="grid grid-cols-4 gap-2">
          {['Digital', 'Print', 'Social', 'Deck'].map((c, i) => (
            <div key={c} className="bg-clay/10 rounded-lg p-2 text-center">
              <div className="w-4 h-4 rounded-full bg-clay/30 mx-auto mb-1" />
              <p className="tag text-clay/60" style={{ fontSize: '0.5rem' }}>{c}</p>
            </div>
          ))}
        </div>
      </div>
    )
  },
]

function DeckSection() {
  return (
    <section id="deck" className="px-6 md:px-16 py-20">
      <Reveal>
        <SectionLabel>05 — Visual Storytelling Deck</SectionLabel>
        <h2 className="display-heading text-4xl md:text-5xl text-charcoal mb-4">
          Slides that{' '}
          <span className="italic text-sage">tell the story.</span>
        </h2>
        <p className="text-ink/55 font-body max-w-xl leading-relaxed mb-14">
          Presentations designed to move people, not just inform them. Each slide has a purpose.
        </p>
      </Reveal>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {slides.map((s, i) => (
          <Reveal key={s.num} delay={i * 70} className={i === 4 ? 'sm:col-span-2 lg:col-span-1' : ''}>
            <div className="card-hover cursor-default">
              {s.render()}
              <div className="flex items-center justify-between mt-3 px-1">
                <p className="font-body font-medium text-sm text-charcoal">{s.type}</p>
                <p className="tag text-ink/35">Slide {s.num}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

// ── 6. PROCESS ───────────────────────────────────────────────────────────────
const steps = [
  {
    num: '01', label: 'Brief', desc: 'Deep dive into goals, audience, competitors and brand context. Every constraint is a creative parameter.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
        <path d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    )
  },
  {
    num: '02', label: 'Concept', desc: 'Moodboards, references, initial direction. Aligning on tone, aesthetic and core visual idea before touching the files.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
        <path d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
      </svg>
    )
  },
  {
    num: '03', label: 'Design system', desc: 'Building the core: mark, palette, type scale, grid, component library. Everything downstream depends on this.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
        <path d="M4 5a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1H5a1 1 0 01-1-1V5zm10 0a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1h-4a1 1 0 01-1-1V5zM4 15a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1H5a1 1 0 01-1-1v-4zm10 0a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1h-4a1 1 0 01-1-1v-4z" />
      </svg>
    )
  },
  {
    num: '04', label: 'Adaptation', desc: 'Translating the system into every required format. Not replication — thoughtful adaptation per context and medium.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
        <path d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
      </svg>
    )
  },
  {
    num: '05', label: 'Delivery', desc: 'Organised handoff: source files, exports, style guide, usage notes. Everything the team needs to maintain it.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
        <path d="M5 13l4 4L19 7" />
      </svg>
    )
  },
]

function Process() {
  return (
    <section id="process" className="px-6 md:px-16 py-20 bg-cream rounded-3xl mx-4 md:mx-8 mb-8">
      <Reveal>
        <SectionLabel>06 — Process</SectionLabel>
        <h2 className="display-heading text-4xl md:text-5xl text-charcoal mb-4">
          How a brief becomes<br />
          <span className="italic text-clay">a full system.</span>
        </h2>
        <p className="text-ink/55 font-body max-w-xl leading-relaxed mb-14">
          A clear, collaborative process from first conversation to final file.
        </p>
      </Reveal>

      <div className="relative">
        {/* connector line */}
        <div className="absolute top-8 left-8 right-8 h-px bg-mist hidden md:block" />
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6 relative z-10">
          {steps.map((s, i) => (
            <Reveal key={s.num} delay={i * 80}>
              <div className="group">
                <div className="w-16 h-16 rounded-2xl bg-canvas border border-mist flex items-center justify-center text-charcoal mb-4 group-hover:bg-charcoal group-hover:text-canvas group-hover:border-charcoal transition-all duration-300 shadow-sm">
                  {s.icon}
                </div>
                <p className="tag text-clay/70 mb-1">{s.num}</p>
                <p className="font-body font-semibold text-charcoal mb-2">{s.label}</p>
                <p className="text-ink/50 font-body text-sm leading-relaxed">{s.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

// ── 7. WHY IT MATTERS ────────────────────────────────────────────────────────
function WhyItMatters() {
  const points = [
    {
      title: 'Teams move faster',
      body: 'A shared visual system means less guesswork, fewer revisions, and faster turnaround across every department.',
      color: 'border-sage text-sage',
    },
    {
      title: 'Consistency at scale',
      body: 'Whether it\'s a digital ad or a trade show booth, the brand looks and feels cohesive across every format.',
      color: 'border-clay text-clay',
    },
    {
      title: 'Complex info, clear design',
      body: 'Infographics, reports and presentations that turn data into stories people actually understand and remember.',
      color: 'border-slate text-slate',
    },
  ]
  return (
    <section className="px-6 md:px-16 py-20">
      <Reveal>
        <SectionLabel>07 — Why this matters</SectionLabel>
        <h2 className="display-heading text-4xl md:text-5xl text-charcoal mb-4">
          Design that works<br />
          <span className="italic text-sage">for the whole team.</span>
        </h2>
        <p className="text-ink/55 font-body max-w-xl leading-relaxed mb-14">
          The real value isn't aesthetics — it's the system behind them.
        </p>
      </Reveal>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {points.map((p, i) => (
          <Reveal key={p.title} delay={i * 100}>
            <div className={`border-t-2 ${p.color.split(' ')[0]} pt-6 card-hover cursor-default`}>
              <p className={`font-body font-semibold text-lg mb-3 ${p.color.split(' ')[1]}`}>{p.title}</p>
              <p className="text-ink/55 font-body leading-relaxed">{p.body}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

// ── 8. CTA ───────────────────────────────────────────────────────────────────
function CTA() {
  return (
    <section id="cta" className="px-6 md:px-16 py-24 bg-charcoal rounded-3xl mx-4 md:mx-8 mb-8 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-sage/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-20 w-64 h-64 bg-clay/10 rounded-full blur-3xl pointer-events-none" />

      <Reveal className="relative z-10 text-center max-w-2xl mx-auto">
        <SectionLabel>08 — Let's work together</SectionLabel>
        <h2 className="display-heading text-4xl md:text-6xl text-canvas mt-4 mb-6">
          Available for freelance<br />
          <span className="italic text-clay">collaborations.</span>
        </h2>
        <p className="text-canvas/50 font-body leading-relaxed mb-12 max-w-lg mx-auto">
          Whether it's a brand system from scratch, campaign assets, presentation design, or editorial work —
          I'm ready to bring your brief to life.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-md mx-auto mb-10">
          {[
            { icon: '↓', label: 'Download CV', sub: 'PDF · Updated 2025', color: 'bg-canvas/10 hover:bg-canvas/20 text-canvas', href: '/Delfina-Miguez-CV.pdf', download: true },
            { icon: '→', label: 'View Portfolio', sub: 'delphi.myportfolio.com', color: 'bg-sage/20 hover:bg-sage/30 text-canvas', href: 'https://www.delphi.myportfolio.com', target: '_blank' },
            { icon: '✉', label: 'delfimiguez@gmail.com', sub: 'Email me directly', color: 'bg-canvas/5 hover:bg-canvas/15 text-canvas', href: 'mailto:delfimiguez@gmail.com' },
            { icon: 'in', label: 'LinkedIn Profile', sub: '/in/delfinamiguez', color: 'bg-clay/20 hover:bg-clay/30 text-canvas', href: 'https://www.linkedin.com/in/delfinamiguez/', target: '_blank' },
          ].map(link => (
            <a
              key={link.label}
              href={link.href}
              download={link.download || undefined}
              target={link.target || undefined}
              rel={link.target === '_blank' ? 'noopener noreferrer' : undefined}
              className={`${link.color} border border-canvas/10 rounded-2xl p-4 text-left transition-all duration-300 flex items-center gap-3 group no-underline`}
            >
              <div className="w-8 h-8 rounded-lg bg-canvas/10 flex items-center justify-center text-sm flex-shrink-0 group-hover:scale-110 transition-transform">
                {link.icon}
              </div>
              <div>
                <p className="font-body font-medium text-sm">{link.label}</p>
                <p className="tag text-canvas/40 mt-0.5">{link.sub}</p>
              </div>
            </a>
          ))}
        </div>

        <p className="tag text-canvas/25">Based in Spain · Remote-friendly · Open to relocation</p>
      </Reveal>
    </section>
  )
}

// ── FOOTER ───────────────────────────────────────────────────────────────────
function Footer() {
  return (
    <footer className="px-6 md:px-16 py-10 flex flex-col md:flex-row items-center justify-between gap-4">
      <div className="flex items-center gap-2">
        <div className="w-6 h-6 bg-charcoal rounded-sm flex items-center justify-center">
          <span className="text-canvas font-display font-bold text-[0.55rem]">VS</span>
        </div>
        <span className="font-body text-sm text-ink/40">Visual Systems Portfolio</span>
      </div>
      <p className="tag text-ink/25">From brief to full visual system · 2025</p>
    </footer>
  )
}

// ── ROOT ─────────────────────────────────────────────────────────────────────
export default function App() {
  return (
    <div className="min-h-screen bg-canvas">
      <Hero />
      <Divider />
      <BrandFoundation />
      <Divider />
      <MultiFormat />
      <OneMessage />
      <DeckSection />
      <Process />
      <WhyItMatters />
      <CTA />
      <Footer />
    </div>
  )
}
