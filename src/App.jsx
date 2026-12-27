import { Fragment, useEffect, useRef, useState } from 'react'

const EMAIL = 'thejaswinim029@gmail.com'

const STACK = ['Next.js', 'React', 'FastAPI', 'Python', 'LangGraph', 'RAG', 'Supabase', 'PostgreSQL', 'Spring Boot']

// To show a screenshot in a project row, put the image in /public/shots
// and set image: '/shots/aria.png'
const PROJECTS = [
  {
    title: 'ARIA',
    meta: 'Multi-agent / RAG',
    desc: 'Autonomous Research Intelligence Agent. A multi-agent research assistant built with FastAPI and LangGraph, using ChromaDB for vector storage and Gemini for reasoning.',
    tags: ['Next.js', 'FastAPI', 'LangGraph', 'ChromaDB', 'Gemini'],
    links: [
      { label: 'Live demo', href: 'https://aria-tau-liart.vercel.app' },
      { label: 'GitHub', href: 'https://github.com/ThejaswiniM02/ARIA' },
    ],
    image: null,
  },
  {
    title: 'PayAssured tools',
    meta: 'Internship / Dashboards / HRMS',
    desc: 'Six customer-facing dashboards in active use, plus an offer letter generator going into the HRMS.',
    tags: ['Dashboards', 'HRMS', 'Google Apps Script'],
    links: [],
    image: null,
  },
  {
    title: 'DiseaseDetector',
    meta: 'Microservices / RAG',
    desc: 'A four-service microservices app that predicts conditions from symptoms, with a RAG chatbot on top.',
    tags: ['Spring Boot', 'FastAPI', 'LangChain', 'FAISS', 'LLaMA 3.2'],
    links: [{ label: 'GitHub', href: 'https://github.com/ThejaswiniM02/healthcare_navigator' }],
    image: null,
  },
  {
    title: 'CLEO',
    meta: 'AI / Productivity',
    desc: 'An AI deadline manager, built for the VIBE2SHIP vibeathon.',
    tags: ['Next.js', 'Supabase', 'Gemini'],
    links: [{ label: 'Live demo', href: 'https://cleo-ai-liart.vercel.app' }],
    image: null,
  },
  {
    title: 'VisionForAll',
    meta: 'Accessibility / Computer vision',
    desc: 'A Chrome extension for real-time color detection and color blindness simulation. My final year project.',
    tags: ['Python', 'OpenCV', 'Chrome extension'],
    links: [{ label: 'GitHub', href: 'https://github.com/ThejaswiniM02/VisionForAll' }],
    image: null,
  },
]

const LAYERS = [
  { title: 'Interface', text: 'What people touch: dashboards, forms and chat screens.', stack: 'Next.js / React / Tailwind CSS' },
  { title: 'Logic', text: 'APIs and services that apply the rules and move the data.', stack: 'FastAPI / Python / Spring Boot / Node.js' },
  { title: 'Intelligence', text: 'Agents and retrieval that read the data and reason over it.', stack: 'LangGraph / LangChain / RAG / Gemini / LLaMA 3.2' },
  { title: 'Data', text: 'Where state and embeddings live.', stack: 'Supabase / PostgreSQL / ChromaDB / FAISS / MongoDB' },
]

const TIMELINE = [
  { when: 'Jun 2026', what: 'B.E. Computer Science', where: 'MVJ College of Engineering, Bangalore' },
  {
    when: 'Certificate',
    what: 'Google Cybersecurity Certificate',
    where: '',
    href: 'https://www.credly.com/badges/452deade-291c-427d-9401-27e17d2081f4/linked_in_profile',
  },
]

const EXPERIENCE = {
  role: 'Software Engineering Intern',
  company: 'PayAssured Credit Services Pvt. Ltd., Bangalore',
  when: 'Jul 2026 / Now',
  items: [
    {
      title: 'HRMS mobile app',
      text: 'Built the mobile app for the company HRMS. Employees use it day to day.',
      tags: ['Mobile', 'HRMS'],
    },
    {
      title: 'Court fee calculator app',
      text: 'A court fee calculator app, currently in verification before its Google Play Store release.',
      tags: ['Mobile', 'In Play Store review'],
    },
    {
      title: 'Customer-facing dashboards',
      text: 'Built six dashboards for customers, all in active use.',
      tags: [],
    },
    {
      title: 'Offer letter generator',
      text: 'A form collects the details and generates the document from a Google Doc template. It logs the reference id, creation time and document link to a Google Sheet, shows a PDF preview and sends the email through Gmail. Being integrated into the HRMS.',
      tags: ['Google Apps Script', 'Google Sheets', 'Gmail'],
      note: 'Templates: offer letter, appointment, relieving, confirmation of employment, internship.',
    },
  ],
}

const STATEMENT =
  'I like owning a feature from the database to the screen. At PayAssured I build customer dashboards and internal HR tooling. Outside work I build agent systems with LangGraph and retrieval.'

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v))

function Reveal({ delay = 0, className = '', children }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('in')
          io.disconnect()
        }
      },
      { threshold: 0.15 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return (
    <div ref={ref} className={`reveal ${className}`} style={{ '--d': `${delay}ms` }}>
      {children}
    </div>
  )
}

function Letters({ text, start = 0, italic = false }) {
  return text.split('').map((c, i) => (
    <span className="ch-wrap" key={i} aria-hidden="true">
      <span className={`ch${italic ? ' serif accent' : ''}`} style={{ '--i': start + i }}>
        {c}
      </span>
    </span>
  ))
}

function Scrub({ text }) {
  return (
    <p className="scrub" data-scrub>
      {text.split(' ').map((w, i) => (
        <Fragment key={i}>
          <span className="w">{w}</span>{' '}
        </Fragment>
      ))}
    </p>
  )
}

function Cursor() {
  const dot = useRef(null)
  const ring = useRef(null)
  const label = useRef(null)

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine) and (min-width: 701px)').matches
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!fine || reduce) return

    const root = document.documentElement
    root.classList.add('has-cursor', 'cursor-hide')

    let x = window.innerWidth / 2
    let y = window.innerHeight / 2
    let rx = x
    let ry = y
    let raf = 0
    let mag = null

    const setState = (state, text = '') => {
      ring.current.dataset.state = state
      label.current.textContent = text
    }

    const onMove = (e) => {
      x = e.clientX
      y = e.clientY
      dot.current.style.transform = `translate3d(${x}px,${y}px,0)`
      const el = e.target instanceof Element ? e.target : null
      const t = el && el.closest('[data-cursor], a, button')
      if (t && t.dataset.cursor) setState('label', t.dataset.cursor)
      else if (t) setState('link')
      else setState('')

      const m = el && el.closest('[data-magnetic]')
      if (mag && mag !== m) mag.style.transform = ''
      if (m) {
        const r = m.getBoundingClientRect()
        const dx = (x - (r.left + r.width / 2)) * 0.25
        const dy = (y - (r.top + r.height / 2)) * 0.25
        m.style.transform = `translate(${dx}px,${dy}px)`
      }
      mag = m
      root.classList.remove('cursor-hide')
    }

    const tick = () => {
      rx += (x - rx) * 0.18
      ry += (y - ry) * 0.18
      ring.current.style.transform = `translate3d(${rx}px,${ry}px,0)`
      raf = requestAnimationFrame(tick)
    }
    tick()

    const down = () => ring.current.classList.add('down')
    const up = () => ring.current.classList.remove('down')
    const leave = () => root.classList.add('cursor-hide')

    window.addEventListener('mousemove', onMove)
    window.addEventListener('mousedown', down)
    window.addEventListener('mouseup', up)
    document.addEventListener('mouseleave', leave)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mousedown', down)
      window.removeEventListener('mouseup', up)
      document.removeEventListener('mouseleave', leave)
      root.classList.remove('has-cursor', 'cursor-hide')
    }
  }, [])

  return (
    <>
      <div className="cursor-dot" ref={dot} aria-hidden="true" />
      <div className="cursor-ring" ref={ring} data-state="" aria-hidden="true">
        <span className="cursor-ring-inner">
          <span className="cursor-label" ref={label} />
        </span>
      </div>
    </>
  )
}

export default function App() {
  const [open, setOpen] = useState(0)
  const [layer, setLayer] = useState(0)
  const [copied, setCopied] = useState(false)
  const [lightMode, setLightMode] = useState(() => localStorage.getItem('portfolio-theme') === 'light')
  const trackRef = useRef(null)

  useEffect(() => {
    document.documentElement.dataset.theme = lightMode ? 'light' : 'dark'
    localStorage.setItem('portfolio-theme', lightMode ? 'light' : 'dark')
  }, [lightMode])

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const bar = document.getElementById('progress')
    const hero = document.getElementById('hero-inner')
    const scrubs = [...document.querySelectorAll('[data-scrub]')]
    const pars = [...document.querySelectorAll('[data-parallax]')]
    let ticking = false

    const update = () => {
      ticking = false
      const vh = window.innerHeight
      const y = window.scrollY
      const max = document.documentElement.scrollHeight - vh
      if (bar) bar.style.transform = `scaleX(${max > 0 ? y / max : 0})`

      if (hero && !reduce) {
        const hp = clamp(y / vh)
        hero.style.opacity = String(1 - hp * 1.1)
        hero.style.transform = `translate3d(0,${hp * -60}px,0) scale(${1 - hp * 0.06})`
      }

      scrubs.forEach((el) => {
        const r = el.getBoundingClientRect()
        const p = clamp((vh * 0.9 - r.top) / (vh * 0.55))
        const words = el.children
        const n = words.length
        for (let i = 0; i < n; i++) {
          words[i].style.opacity = reduce ? '1' : String(0.2 + 0.8 * clamp(p * n - i))
        }
      })

      if (!reduce) {
        pars.forEach((el) => {
          const r = el.parentElement.getBoundingClientRect()
          const off = (r.top + r.height / 2 - vh / 2) / vh
          el.style.transform = `translate3d(0,${off * -40}px,0)`
        })
      }

      const track = trackRef.current
      if (track) {
        const r = track.getBoundingClientRect()
        const p = clamp(-r.top / (r.height - vh))
        track.style.setProperty('--bp', String(p))
        setLayer(Math.min(LAYERS.length - 1, Math.floor(p * LAYERS.length)))
      }
    }

    const onScroll = () => {
      if (!ticking) {
        ticking = true
        requestAnimationFrame(update)
      }
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = `mailto:${EMAIL}`
    }
  }

  return (
    <>
      <Cursor />
      <div className="progress" id="progress" aria-hidden="true" />

      <header className="top">
        <a href="#top" className="logo" data-magnetic>
          Thejaswini M
        </a>
        <nav className="mono" aria-label="Primary">
          <a href="#work">Work</a>
          <a href="#build">Build</a>
          <a href="#experience">Experience</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
        <button
          className="theme-toggle mono"
          type="button"
          onClick={() => setLightMode((current) => !current)}
          aria-label={`Switch to ${lightMode ? 'dark' : 'light'} mode`}
          aria-pressed={lightMode}
        >
          {lightMode ? '☾ Dark' : '☼ Light'}
        </button>
        <span className="mono mut coords">BLR, IND</span>
      </header>

      <main>
        <section className="hero" id="top" aria-labelledby="hero-title">
          <div className="hero-inner" id="hero-inner">
            <div className="hero-meta mono">
              <span>00 / Index</span>
              <span>Software engineer, Bangalore</span>
              <span>
                <i className="dot" aria-hidden="true" />
                Open to full-time SWE, SDE and AI / ML roles
              </span>
            </div>
            <h1 id="hero-title" aria-label="Thejaswini M.">
              <Letters text="Thejaswini" /> <Letters text="M." start={10} italic />
            </h1>
            <div className="hero-bottom">
              <div>
                <p className="hero-lead">
                  I build full stack products and AI systems: customer dashboards that people rely on, and multi-agent
                  research tools with retrieval.
                </p>
                <div className="btn-row">
                  <a className="btn btn-solid" href="#work" data-magnetic>
                    See the work ↓
                  </a>
                  <a className="btn btn-line" href="/Thejaswini_m__resume.pdf" target="_blank" rel="noreferrer" data-magnetic>
                    Resume ↗
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="after">
          <div className="strip" role="list" aria-label="Core stack">
            {STACK.map((s) => (
              <span role="listitem" key={s}>
                {s}
              </span>
            ))}
          </div>

          <section className="sec" id="work" aria-labelledby="work-title">
            <Reveal>
              <div className="sec-head">
                <div>
                  <div className="mono label">01 / Selected work</div>
                  <h2 id="work-title" className="big">
                    Selected <span className="serif">work</span>
                  </h2>
                </div>
                <span className="mono mut">{String(PROJECTS.length).padStart(2, '0')} projects</span>
              </div>
            </Reveal>

            <div className="rows">
              {PROJECTS.map((p, i) => (
                <Reveal key={p.title}>
                  <article className={`row${open === i ? ' open' : ''}`} onMouseEnter={() => setOpen(i)}>
                    <button
                      className="row-head"
                      aria-expanded={open === i}
                      aria-controls={`panel-${i}`}
                      onClick={() => setOpen(i)}
                      onFocus={() => setOpen(i)}
                      data-cursor="View"
                    >
                      <span className="row-title">
                        <span className="row-n mono">{String(i + 1).padStart(2, '0')}</span>
                        <h3>{p.title}</h3>
                      </span>
                      <span className="row-meta mono">{p.meta}</span>
                    </button>
                    <div className="row-panel" id={`panel-${i}`} inert={open !== i}>
                      <div>
                        <div className="panel-in">
                          <div className="panel-text">
                            <p>{p.desc}</p>
                            <div className="tags">
                              {p.tags.map((t) => (
                                <span className="tag" key={t}>
                                  {t}
                                </span>
                              ))}
                            </div>
                            {p.links.length > 0 && (
                              <div className="links">
                                {p.links.map((l) => (
                                  <a key={l.label} href={l.href} target="_blank" rel="noreferrer">
                                    {l.label} ↗
                                  </a>
                                ))}
                              </div>
                            )}
                          </div>
                          {p.image && (
                            <div className="shot">
                              <img src={p.image} alt={`${p.title} screenshot`} data-parallax />
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </section>

          <section className="build" id="build" aria-labelledby="build-title">
            <div className="build-track" ref={trackRef}>
              <div className="build-stick">
                <div className="build-grid">
                  <div>
                    <div className="mono label">02 / How I build</div>
                    <h2 id="build-title" className="big">
                      Four layers, <span className="serif">one product.</span>
                    </h2>
                    <p className="lead">
                      Every project I ship sits on the same four layers. I work on all of them, from the database to the
                      screen.
                    </p>
                    <div className="build-count mono">
                      <span className="accent">{String(layer + 1).padStart(2, '0')}</span> / 04
                      <i className="bar" aria-hidden="true">
                        <b />
                      </i>
                    </div>
                  </div>
                  <div className="layers">
                    {LAYERS.map((l, i) => (
                      <div
                        key={l.title}
                        className={`layer ${i === layer ? 'active' : i < layer ? 'past' : 'next'}`}
                        style={{ '--k': Math.max(0, layer - i), zIndex: i }}
                      >
                        <div className="mono mut">
                          Layer {i + 1} of 4
                        </div>
                        <div>
                          <h3>{l.title}</h3>
                          <p>{l.text}</p>
                        </div>
                        <div className="mono mut">{l.stack}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>
          
         <section className="sec" id="experience" aria-labelledby="exp-title">
  <Reveal>
    <div className="mono label">03 / Experience</div>
    <h2 id="exp-title" className="big">
      Where I <span className="serif">work now</span>
    </h2>
    <div className="exp-role">
      <div>
        <h3>{EXPERIENCE.role}</h3>
        <p>{EXPERIENCE.company}</p>
      </div>
      <span className="mono mut">{EXPERIENCE.when}</span>
    </div>
    <div className="exp-items">
      {EXPERIENCE.items.map((it) => (
        <div className="exp-item" key={it.title}>
          <h4>{it.title}</h4>
          <p>{it.text}</p>
          {it.tags.length > 0 && (
            <div className="tags">
              {it.tags.map((t) => (
                <span className="tag" key={t}>
                  {t}
                </span>
              ))}
            </div>
          )}
          {it.note && <p className="mono mut exp-note">{it.note}</p>}
        </div>
      ))}
    </div>
  </Reveal>
</section>

          <section className="sec" id="about" aria-labelledby="about-title">
            <Reveal>
              <div className="mono label">04 / About</div>
              <h2 id="about-title" className="big">
                Graduated in June. <span className="serif">Shipping since July.</span>
              </h2>
            </Reveal>
            <Scrub text={STATEMENT} />
            <Reveal>
              <div className="tl">
                {TIMELINE.map((t) => (
                  <div className="tl-row" key={t.what}>
                    <span className="tl-when mono mut">{t.when}</span>
                    <div className="tl-what">
                      <b>
                        {t.href ? (
                          <a href={t.href} target="_blank" rel="noreferrer">
                            {t.what} ↗
                          </a>
                        ) : t.what}
                      </b>
                      {t.where && <span>{t.where}</span>}
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </section>

          <section className="contact" id="contact" aria-labelledby="contact-title">
            <Reveal>
              <div className="mono label">05 / Contact</div>
              <h2 id="contact-title">
                Have a role <span className="serif accent">in mind?</span>
              </h2>
              <p>I am looking for full-time roles as a software engineer (SWE, SDE) or AI / ML engineer. Send me the role and I will reply fast.</p>
              <div className="mail-row">
                <a className="mail" href={`mailto:${EMAIL}`} data-magnetic>
                  {EMAIL}
                </a>
                <button className="copy mono" onClick={copyEmail}>
                  {copied ? 'Copied' : 'Copy'}
                </button>
              </div>
              <div className="socials mono">
                <a href="https://github.com/ThejaswiniM02" target="_blank" rel="noreferrer" data-magnetic>
                  GitHub ↗
                </a>
                <a href="https://www.linkedin.com/in/thejaswini-m" target="_blank" rel="noreferrer" data-magnetic>
                  LinkedIn ↗
                </a>
                <a href="/Thejaswini_m__resume.pdf" target="_blank" rel="noreferrer" data-magnetic>
                  Resume ↗
                </a>
              </div>
            </Reveal>
          </section>
        </div>
      </main>

      <footer className="foot mono mut">
        <span>© 2026 Thejaswini M</span>
        <a href="#top" onClick={(event) => { event.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }) }}>
          Back to top ↑
        </a>
      </footer>
    </>
  )
}
