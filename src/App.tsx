import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import {
  ArrowDown, ArrowRight, ArrowUpRight, ArrowUp, Play, Pause, Volume2,
  VolumeX, Music2, Menu, X, Code2, Gamepad2, GraduationCap, Trophy,
  Mail, Instagram, Sparkles, ExternalLink, Github, Globe2, ChevronRight
} from 'lucide-react'

const albumArt = 'https://www.justinbiebermusic.com/wp-content/uploads/sites/1950/2019/11/release_201911_4854f936fa3c83b387853a7ab906b26cfd6d4366.jpg'
const games = [
  {
    name: 'Mobile Legends: Bang Bang',
    short: 'MLBB',
    category: 'MOBA · Competitive',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/8/8e/Mobile_Legends_Logo.webp',
    fallback: 'ML',
    description: 'A competitive game that brings together strategy, teamwork, and quick decisions.'
  },
  {
    name: 'Roblox',
    short: 'ROBLOX',
    category: 'Gaming · Creation',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/7/7e/Roblox_Logo_2025.png',
    fallback: 'R',
    description: 'A creative platform where I explore different worlds and interactive experiences.'
  },
  {
    name: 'Growtopia',
    short: 'GROWTOPIA',
    category: 'Sandbox · Scripting',
    logo: 'https://www.growtopiagame.com/resources/assets/images/logo_header.png',
    fallback: 'GT',
    description: 'A sandbox world that inspires experimentation, creativity, and scripting.'
  }
]

const navItems = ['Home', 'About', 'Education', 'Skills', 'Achievements', 'Games', 'Projects', 'Contact']

function Reveal({ children, delay = 0, className = '' }: { children: React.ReactNode; delay?: number; className?: string }) {
  const reduce = useReducedMotion()
  return <motion.div className={className} initial={reduce ? false : { opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.16 }} transition={{ duration: reduce ? 0 : 0.75, delay, ease: [0.22, 1, 0.36, 1] }}>{children}</motion.div>
}

function SectionHeading({ eyebrow, title, number }: { eyebrow: string; title: string; number: string }) {
  return <div className="section-heading"><div className="section-kicker"><span>{number}</span><i />{eyebrow}</div><h2>{title}</h2></div>
}

function App() {
  const audioRef = useRef<HTMLAudioElement>(null)
  const [entered, setEntered] = useState(false)
  const [playing, setPlaying] = useState(false)
  const [muted, setMuted] = useState(false)
  const [volume, setVolume] = useState(0.42)
  const [progress, setProgress] = useState(0)
  const [duration, setDuration] = useState(0)
  const [current, setCurrent] = useState(0)
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState('Home')
  const [scrolled, setScrolled] = useState(false)
  const [logoErrors, setLogoErrors] = useState<string[]>([])
  const reduce = useReducedMotion()

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 28)
      const sections = navItems.map(n => document.getElementById(n.toLowerCase()))
      let currentSection = 'Home'
      sections.forEach((s, i) => { if (s && s.getBoundingClientRect().top < window.innerHeight * 0.42) currentSection = navItems[i] })
      setActive(currentSection)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const a = audioRef.current
    if (!a) return
    a.volume = volume
    a.muted = muted
  }, [volume, muted])

  useEffect(() => {
    const a = audioRef.current
    if (!a) return
    const time = () => { setCurrent(a.currentTime || 0); setDuration(a.duration || 0); setProgress(a.duration ? (a.currentTime / a.duration) * 100 : 0) }
    const meta = () => setDuration(a.duration || 0)
    const ended = () => setPlaying(false)
    a.addEventListener('timeupdate', time)
    a.addEventListener('loadedmetadata', meta)
    a.addEventListener('ended', ended)
    return () => { a.removeEventListener('timeupdate', time); a.removeEventListener('loadedmetadata', meta); a.removeEventListener('ended', ended) }
  }, [])

  const startExperience = async () => {
    setEntered(true)
    window.setTimeout(() => document.getElementById('home')?.scrollIntoView({ behavior: 'smooth' }), 100)
    const a = audioRef.current
    if (a) {
      try { await a.play(); setPlaying(true) } catch { setPlaying(false) }
    }
  }

  const togglePlay = async () => {
    const a = audioRef.current
    if (!a) return
    if (a.paused) { try { await a.play(); setPlaying(true) } catch { setPlaying(false) } }
    else { a.pause(); setPlaying(false) }
  }

  const seek = (value: number) => {
    const a = audioRef.current
    if (a && Number.isFinite(a.duration)) a.currentTime = (value / 100) * a.duration
  }

  const goTo = (item: string) => {
    setMenuOpen(false)
    document.getElementById(item.toLowerCase())?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' })
  }

  const formatTime = (seconds: number) => {
    if (!Number.isFinite(seconds)) return '0:00'
    return `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, '0')}`
  }

  return (
    <div className="site-shell">
      <audio ref={audioRef} src="/audio/Overboard.mp3" preload="metadata" />
      <div className="ambient ambient-one" /><div className="ambient ambient-two" />
      <div className="cloud cloud-a" /><div className="cloud cloud-b" /><div className="cloud cloud-c" />

      <AnimatePresence>
        {!entered && <motion.div className="welcome-screen" initial={{ opacity: 1 }} exit={{ opacity: 0, scale: 1.025, filter: 'blur(12px)' }} transition={{ duration: 0.9, ease: 'easeInOut' }}>
          <div className="welcome-orbit orbit-one" /><div className="welcome-orbit orbit-two" />
          <div className="welcome-content">
            <motion.div className="welcome-mark" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 1 }}>S<span>K</span>Y</motion.div>
            <motion.div className="welcome-line" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 0.5, duration: 1 }} />
            <motion.p className="welcome-label" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.65 }}>A PERSONAL DIGITAL SPACE</motion.p>
            <motion.h1 initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8, duration: 0.9 }}>WELCOME TO<br/><em>MY SKY</em></motion.h1>
            <motion.p className="welcome-quote" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.05 }}>Every horizon is the beginning of a new possibility.</motion.p>
            <motion.button className="enter-button" onClick={startExperience} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.25 }} whileHover={{ y: -3 }} whileTap={{ scale: 0.97 }}>
              <span>ENTER EXPERIENCE</span><ArrowRight size={17}/>
            </motion.button>
            <motion.span className="welcome-foot" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5 }}>SCROLL INTO MY WORLD</motion.span>
          </div>
          <div className="welcome-bottom"><span>BOGOR, INDONESIA</span><span>EST. 2026</span></div>
        </motion.div>}
      </AnimatePresence>

      <header className={`navbar ${scrolled ? 'navbar-glass' : ''}`}>
        <button className="brand" onClick={() => goTo('Home')} aria-label="Go to home"><span>SKY</span><small>PERSONAL PORTFOLIO</small></button>
        <nav className="desktop-nav">
          {navItems.map(item => <button key={item} className={active === item ? 'nav-link active' : 'nav-link'} onClick={() => goTo(item)}>{item}</button>)}
        </nav>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X/> : <Menu/>}</button>
      </header>
      <AnimatePresence>{menuOpen && <motion.div className="mobile-menu" initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }}>{navItems.map(item => <button key={item} onClick={() => goTo(item)}>{item}<ArrowUpRight size={15}/></button>)}</motion.div>}</AnimatePresence>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-grid">
            <div className="hero-copy">
              <Reveal><div className="eyebrow"><span className="eyebrow-dot"/> HELLO, I'M <span className="eyebrow-rule"/></div></Reveal>
              <Reveal delay={0.08}><h1 className="hero-title">Langit Aqila<br/><em>Alambana.</em></h1></Reveal>
              <Reveal delay={0.16}><p className="hero-role">ASPIRING GAME DEVELOPER <span>·</span> CODING ENTHUSIAST <span>·</span> STUDENT</p></Reveal>
              <Reveal delay={0.24}><p className="hero-description">A curious mind exploring the worlds of programming, gaming, and technology — one idea at a time.</p></Reveal>
              <Reveal delay={0.32}><div className="hero-actions"><button className="button-primary" onClick={() => goTo('About')}>Explore my journey <ArrowDown size={16}/></button><button className="button-text" onClick={() => goTo('Projects')}>Discover my projects <ArrowUpRight size={16}/></button></div></Reveal>
            </div>
            <Reveal delay={0.2} className="hero-art-wrap">
              <div className="hero-art">
                <div className="sun-disc"/><div className="art-horizon horizon-one"/><div className="art-horizon horizon-two"/>
                <div className="art-caption"><span>01 / THE BEGINNING</span><strong>Beyond the<br/><em>ordinary.</em></strong><small>FREEDOM · CURIOSITY · CREATION</small></div>
                <div className="art-coordinate">06° 35' S<br/>106° 48' E</div>
                <div className="art-star star-one">✳</div><div className="art-star star-two">✧</div>
              </div>
            </Reveal>
          </div>
          <div className="hero-bottom"><span>SCROLL TO EXPLORE</span><div className="scroll-line"><i/></div><span>01 — 08</span></div>
        </section>

        <section className="section-wrap about-section" id="about">
          <SectionHeading number="01" eyebrow="A LITTLE INTRODUCTION" title="The person behind the sky."/>
          <div className="about-layout">
            <Reveal className="about-statement"><span className="big-quote">“</span><p>Curiosity is where every<br/>great journey <em>begins.</em></p><div className="statement-line"/><small>LANGIT AQILA ALAMBANA · 2026</small></Reveal>
            <Reveal delay={0.12} className="about-details"><p className="body-lead">I'm Langit — a student with a growing interest in technology, programming, and the creative possibilities of games.</p><p className="body-muted">I enjoy learning how things work, experimenting with code, and discovering new ways to turn ideas into something interactive. This space is a small reflection of what I'm learning and where I hope to go.</p><div className="info-grid"><div><span>FULL NAME</span><strong>Langit Aqila Alambana</strong></div><div><span>KNOWN AS</span><strong>Langit</strong></div><div><span>BIRTHDAY</span><strong>6 December</strong></div><div><span>BASED IN</span><strong>Bogor, Indonesia</strong></div></div></Reveal>
          </div>
        </section>

        <section className="section-wrap education-section" id="education">
          <SectionHeading number="02" eyebrow="WHERE I'M LEARNING" title="My learning journey."/>
          <div className="education-card glass-panel">
            <div className="edu-year">2026 <span>— PRESENT</span></div>
            <div className="edu-main"><div className="edu-icon"><GraduationCap size={24}/></div><div><h3>SMK Tunas Bangsa <em>(DECES)</em></h3><p>Computer and Network Engineering · Class X-TKJ 1</p><span className="edu-tag">VOCATIONAL HIGH SCHOOL</span></div></div>
            <div className="edu-bottom"><div><span>FAVORITE SUBJECTS</span><strong>Mathematics <i/> English</strong></div><div><span>WHY THIS MAJOR?</span><strong>To deepen my knowledge of programming, computers, and technology.</strong></div><div><span>LOOKING AHEAD</span><strong>Higher education or a professional career.</strong></div></div>
          </div>
        </section>

        <section className="section-wrap skills-section" id="skills">
          <SectionHeading number="03" eyebrow="TOOLS I'M LEARNING" title="Curiosity in practice."/>
          <div className="skills-grid">
            {[
              ['Mathematics','Very Good','Analytical thinking'],
              ['Lua Programming','Intermediate','Game scripting'],
              ['Python','Basic','Programming fundamentals'],
              ['English','Learning','Communication']
            ].map(([name, level, note], i) => <Reveal key={name} delay={i * 0.08}><div className="skill-row"><div className="skill-index">0{i+1}</div><div className="skill-info"><h3>{name}</h3><span>{note}</span></div><div className="skill-level">{level}<ArrowUpRight size={14}/></div></div></Reveal>)}
          </div>
        </section>

        <section className="section-wrap achievements-section" id="achievements">
          <SectionHeading number="04" eyebrow="MILESTONES & MOMENTS" title="Small steps, meaningful progress."/>
          <div className="achievement-list">
            <Reveal><div className="achievement-item"><div className="achievement-icon"><Trophy size={21}/></div><div><span>MATHEMATICS · CITY LEVEL</span><h3>3rd Place — Mathematics Competition</h3><p>A milestone that encouraged me to keep challenging my problem-solving skills.</p></div><span className="achievement-number">01</span></div></Reveal>
            <Reveal delay={0.1}><div className="achievement-item"><div className="achievement-icon"><Sparkles size={21}/></div><div><span>MATHEMATICS · OLYMPIAD</span><h3>Olimpiade Madrasah Indonesia (OMI)</h3><p>Participant in the Mathematics category.</p></div><span className="achievement-number">02</span></div></Reveal>
          </div>
        </section>

        <section className="section-wrap games-section" id="games">
          <SectionHeading number="05" eyebrow="WORLDS I ENJOY" title="A few worlds I explore."/>
          <p className="section-intro">Games are more than entertainment to me — they're places to discover systems, creativity, and new ideas.</p>
          <div className="games-grid">
            {games.map((game, i) => <Reveal key={game.name} delay={i * 0.1}><article className="game-card glass-panel"><div className="game-top"><span>GAME / 0{i+1}</span><Gamepad2 size={17}/></div><div className={`game-logo ${game.short === 'ROBLOX' ? 'roblox-logo' : ''}`}>{logoErrors.includes(game.name) ? <span className="logo-fallback">{game.fallback}</span> : <img src={game.logo} alt={`${game.name} logo`} onError={() => setLogoErrors(old => [...old, game.name])}/>}</div><div className="game-meta">{game.category}</div><h3>{game.name}</h3><p>{game.description}</p><div className="game-foot"><span>PERSONAL INTEREST</span><ArrowUpRight size={16}/></div></article></Reveal>)}
          </div>
        </section>

        <section className="section-wrap projects-section" id="projects">
          <SectionHeading number="06" eyebrow="EXPERIMENTS & IDEAS" title="Exploring and creating."/>
          <div className="project-list">
            <Reveal><article className="project-item"><div className="project-number">01</div><div className="project-content"><span>ROBLOX · LUA</span><h3>Roblox Scripts</h3><p>Exploring scripting and experimenting with interactive game systems in Roblox.</p></div><div className="project-symbol"><Code2 size={29}/></div></article></Reveal>
            <Reveal><article className="project-item"><div className="project-number">02</div><div className="project-content"><span>GROWTOPIA · LUA</span><h3>Growtopia Scripts</h3><p>Learning through scripting experiments and exploring programming concepts.</p></div><div className="project-symbol"><Code2 size={29}/></div></article></Reveal>
            <Reveal><article className="project-item"><div className="project-number">03</div><div className="project-content"><span>FUTURE PROJECT · GAME DEVELOPMENT</span><h3>An Original Online Game</h3><p>A future ambition to build an original game and bring a new idea to life.</p></div><div className="project-symbol"><Gamepad2 size={29}/></div></article></Reveal>
          </div>
        </section>

        <section className="future-section">
          <div className="future-inner section-wrap">
            <Reveal><div className="section-kicker light-kicker"><span>07</span><i/> THE ROAD AHEAD</div><h2>The future<br/>I'm <em>building.</em></h2><p className="future-lead">Aiming to become a game developer — learning step by step, creating with purpose, and staying curious.</p></Reveal>
            <Reveal delay={0.12}><div className="future-roadmap"><div className="roadmap-line"/><div className="roadmap-point"><span>NOW</span><strong>Build strong foundations</strong><small>Programming · Logic · Creativity</small></div><div className="roadmap-point"><span>NEXT</span><strong>Explore higher education</strong><small>UI · ITB · Technology</small></div><div className="roadmap-point"><span>IN FIVE YEARS</span><strong>Create an online game</strong><small>Game development · Independent creation</small></div></div></Reveal>
          </div>
        </section>

        <section className="quote-section section-wrap">
          <Reveal><div className="quote-mark">“</div><blockquote>May I never regret the choices I make today. Keep learning from the past, growing in the present, and creating for the future.</blockquote><span> A NOTE TO MY FUTURE SELF</span></Reveal>
        </section>

        <section className="section-wrap contact-section" id="contact">
          <SectionHeading number="08" eyebrow="OPEN TO NEW CONNECTIONS" title="Let's connect."/>
          <div className="contact-layout"><Reveal><p className="contact-copy">Every meaningful journey starts with a conversation. Feel free to reach out.</p><a className="email-link" href="mailto:langita119@gmail.com">langita119@gmail.com <ArrowUpRight size={18}/></a></Reveal><Reveal delay={0.12}><div className="social-list"><a href="https://www.instagram.com/langitalambanaa/" target="_blank" rel="noreferrer"><Instagram size={18}/><span>Instagram</span><b>@langitalambanaa</b><ArrowUpRight size={16}/></a><a href="https://www.tiktok.com/@ngitbackperform" target="_blank" rel="noreferrer"><span className="tiktok-mark">♪</span><span>TikTok</span><b>@ngitbackperform</b><ArrowUpRight size={16}/></a><a href="mailto:langita119@gmail.com"><Mail size={18}/><span>Email</span><b>Say hello</b><ArrowUpRight size={16}/></a></div></Reveal></div>
        </section>
      </main>

      <footer className="footer"><div className="footer-top"><button className="footer-brand" onClick={() => goTo('Home')}>SKY<span>BEYOND THE LIMITS.</span></button><p>Designed to explore.<br/>Built to create.</p><button className="back-top" onClick={() => goTo('Home')}>BACK TO TOP <ArrowUp size={15}/></button></div><div className="footer-bottom"><span>© 2026 LANGIT AQILA ALAMBANA</span><span>BOGOR, INDONESIA</span><span>MADE WITH CURIOSITY <span className="tiny-star">✳</span></span></div></footer>

      <div className={`music-player ${scrolled ? 'music-player-raised' : ''}`}>
        <div className="music-art"><img src={albumArt} alt="My World 2.0 album cover" onError={e => { (e.currentTarget as HTMLImageElement).style.display = 'none' }}/></div>
        <div className="music-info"><span>NOW PLAYING</span><strong>Overboard</strong><small>Justin Bieber ft. Jessica Jarrell</small><div className="music-progress"><input aria-label="Seek music" type="range" min="0" max="100" value={progress} onChange={e => seek(Number(e.target.value))} style={{'--progress': `${progress}%`} as React.CSSProperties}/><div className="time-row"><span>{formatTime(current)}</span><span>{formatTime(duration)}</span></div></div></div>
        <button className="music-control" onClick={togglePlay} aria-label={playing ? 'Pause music' : 'Play music'}>{playing ? <Pause size={16} fill="currentColor"/> : <Play size={16} fill="currentColor"/>}</button>
        <button className="music-mute" onClick={() => setMuted(!muted)} aria-label={muted ? 'Unmute' : 'Mute'}>{muted ? <VolumeX size={17}/> : <Volume2 size={17}/>}</button>
        <div className="volume-wrap"><input aria-label="Volume" type="range" min="0" max="1" step="0.01" value={muted ? 0 : volume} onChange={e => {setVolume(Number(e.target.value)); setMuted(false)}}/></div>
        <div className={`equalizer ${playing ? 'is-playing' : ''}`}><i/><i/><i/><i/></div>
      </div>
      <div className="mobile-player-hint"><Music2 size={13}/> OVERBOARD · JUSTIN BIEBER</div>
    </div>
  )
}

export default App
