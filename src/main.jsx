import React, { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Music2, VolumeX, Volume2, MapPin, Phone, MessageCircle, CalendarDays, Clock3, Sparkles, Flower2, Music, Sun, Heart, ChevronDown } from 'lucide-react'
import './styles.css'

const events = [
  { name: 'Haldi', date: '26 December 2026', venue: 'Our Home, Kukdi Panjra, Tal. Katol.', icon: Sun, tone: 'haldi', note: 'A golden morning of love & laughter' },
  { name: 'Sangeet', date: '27 December 2026', venue: 'Telai Celebration Hall, Amravati.', icon: Music, tone: 'sangeet', note: 'An evening filled with music & joy' },
  { name: 'Wedding', date: '28 December 2026', time: '11:10 AM', venue: 'Telai Celebration Hall, Amravati.', icon: Flower2, tone: 'wedding', note: 'The day our forever begins' },
  { name: 'Reception', date: '29 December 2026', venue: 'Viraj Lawn, Near Kondhali Phata, Katol Road.', icon: Sparkles, tone: 'reception', note: 'Celebrate the newlyweds with us' },
]
const weddingDate = new Date('2026-12-28T11:10:00+05:30').getTime()
const mapUrl = 'https://www.google.com/maps/search/?api=1&query=Telai+Celebration+Hall%2C+Shegaon+-+Rahatgaon+Road%2C+Near+Deshmukh+Lawn%2C+Arjun+Nagar%2C+Amravati%2C+Maharashtra+444604'

function Reveal({ children, className = '', delay = 0 }) {
  const reduce = useReducedMotion()
  return <motion.div className={className} initial={reduce ? false : { opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.18 }} transition={{ duration: reduce ? 0 : .8, delay, ease: [.22, 1, .36, 1] }}>{children}</motion.div>
}
function Ornament({ small = false }) { return <div className={`ornament ${small ? 'ornament-small' : ''}`} aria-hidden="true"><span>✦</span><i/><span>❧</span><i/><span>✦</span></div> }
function Petals() { return <div className="petal-layer" aria-hidden="true">{Array.from({ length: 14 }, (_, i) => <span key={i} style={{ '--i': i, '--delay': `${(i % 7) * -2.7}s`, '--left': `${(i * 17 + 4) % 100}%`, '--duration': `${13 + (i % 5) * 2}s` }} />)}</div> }
function Countdown() {
  const [left, setLeft] = useState(Math.max(0, weddingDate - Date.now()))
  useEffect(() => { const timer = setInterval(() => setLeft(Math.max(0, weddingDate - Date.now())), 1000); return () => clearInterval(timer) }, [])
  const units = [{ label: 'Days', value: Math.floor(left / 86400000) }, { label: 'Hours', value: Math.floor(left / 3600000) % 24 }, { label: 'Minutes', value: Math.floor(left / 60000) % 60 }, { label: 'Seconds', value: Math.floor(left / 1000) % 60 }]
  return <div className="countdown-grid">{left === 0 ? <p className="arrived">The celebration begins. शुभ विवाह!</p> : units.map(u => <div className="count-unit" key={u.label}><AnimatePresence mode="popLayout"><motion.strong key={u.value} initial={{ y: 8, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -8, opacity: 0 }} transition={{ duration: .22 }}>{String(u.value).padStart(2, '0')}</motion.strong></AnimatePresence><span>{u.label}</span></div>)}</div>
}
function App() {
  const [opened, setOpened] = useState(false)
  const [playing, setPlaying] = useState(false)
  const [musicError, setMusicError] = useState(false)
  const audioRef = useRef(null)
  const reduce = useReducedMotion()
  const toggleMusic = async () => {
    const audio = audioRef.current
    if (!audio) return
    if (playing) { audio.pause(); setPlaying(false); return }
    try { await audio.play(); setPlaying(true); setMusicError(false) } catch { setMusicError(true); setPlaying(false) }
  }
  useEffect(() => { const a = audioRef.current; if (a) a.volume = .28 }, [])
  const openInvitation = () => { setOpened(true); window.setTimeout(() => document.getElementById('home')?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' }), reduce ? 0 : 1050) }
  return <div className="site-shell">
    <audio ref={audioRef} src="/music/wedding-instrumental.mp3" loop preload="none" onEnded={() => setPlaying(false)} />
    <AnimatePresence>
      {!opened && <motion.section className="envelope-screen" initial={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: .8 }}>
        <div className="envelope-glow"/><div className="envelope-stars">{Array.from({length:24},(_,i)=><i key={i} style={{left:`${(i*37)%100}%`,top:`${(i*53)%100}%`,animationDelay:`${i%8*.4}s`}}/>)}</div>
        <motion.div className="envelope-card" initial={reduce ? false : { scale: .92, y: 22 }} animate={{ scale: 1, y: 0 }} transition={{ duration: 1, ease: 'easeOut' }}>
          <div className="envelope-border"><div className="ganesha">ॐ</div><p className="ganesh-line">|| Shree Ganeshay Namah ||</p><div className="mini-lotus">❀</div><div className="envelope-monogram">S <span>&</span> A</div><p className="envelope-caption">A celebration of love, family & forever</p><button className="gold-button open-button" onClick={openInvitation}>Open Wedding Invitation <span>✧</span></button><div className="corner corner-tl">❧</div><div className="corner corner-br">❧</div></div>
        </motion.div><p className="tap-hint">A little celebration awaits <ChevronDown size={15}/></p>
      </motion.section>}
    </AnimatePresence>
    <main className={opened ? 'invitation is-visible' : 'invitation'}>
      <Petals />
      <header className="topbar"><a className="brand-mark" href="#home" aria-label="Swapnil and Arpita home">S<span>&</span>A</a><nav><a href="#families">Families</a><a href="#celebrations">Celebrations</a><a href="#venue">Venue</a><a href="#rsvp">RSVP</a></nav><button className={`music-toggle ${playing ? 'is-playing' : ''}`} onClick={toggleMusic} aria-label={playing ? 'Pause wedding music' : 'Play wedding music'}>{playing ? <Volume2 size={17}/> : <Music2 size={17}/>}<span>{playing ? 'Music On' : 'Play Music'}</span></button></header>
      {musicError && <div className="music-notice" role="status">Add your licensed instrumental track at <code>public/music/wedding-instrumental.mp3</code> to enable music.</div>}
      <section id="home" className="hero section-frame">
        <div className="hero-mandala" aria-hidden="true"/><div className="hero-inner">
          <Reveal><p className="eyebrow">|| Shree Ganeshay Namah ||</p><Ornament/><p className="invite-intro">Together with their families</p><p className="invite-copy">we invite you to celebrate the beginning of their forever</p></Reveal>
          <Reveal delay={.12}><h1 className="couple-names"><span>Swapnil Gotmare</span><em>&</em><span>Arpita Raut</span></h1></Reveal>
          <Reveal delay={.2}><Ornament small/><p className="hero-date">28 <b>·</b> December <b>·</b> 2026</p><p className="hero-time">11:10 AM</p><a className="scroll-cue" href="#families">Discover the celebration <ChevronDown size={16}/></a></Reveal>
        </div><div className="hero-side-note">A ROYAL CELEBRATION · 2026</div>
      </section>
      <section id="families" className="family-section section-pad"><Reveal><p className="eyebrow">With the blessings of our loved ones</p><h2 className="section-title">Two families, <i>one beautiful beginning</i></h2><Ornament/></Reveal>
        <div className="family-grid"><Reveal className="family-card"><span className="family-flower">❀</span><p className="family-role">The Groom</p><h3>Swapnil Gotmare</h3><p className="family-child">Son of</p><p className="parents">Mr. Sunil Gotmare<br/><span>&</span><br/>Mrs. Vaishali Gotmare</p></Reveal><div className="family-amp">&</div><Reveal className="family-card" delay={.12}><span className="family-flower">❀</span><p className="family-role">The Bride</p><h3>Arpita Raut</h3><p className="family-child">Daughter of</p><p className="parents">Mr. Sudhir Raut<br/><span>&</span><br/>Mrs. Geeta Raut</p></Reveal></div>
      </section>
      <section id="countdown" className="countdown-section section-pad"><Reveal><p className="eyebrow">The moment we have been waiting for</p><h2 className="section-title">The countdown <i>to forever</i></h2><Countdown/><p className="countdown-foot">28 December 2026 · 11:10 AM</p></Reveal></section>
      <section id="celebrations" className="events-section section-pad"><Reveal><p className="eyebrow">Save the dates</p><h2 className="section-title">The wedding <i>celebrations</i></h2><p className="section-subtitle">Four days of traditions, music, laughter and memories.</p><Ornament/></Reveal>
        <div className="events-grid">{events.map((event, index) => { const Icon = event.icon; return <Reveal key={event.name} delay={index * .07}><article className={`event-card ${event.tone} ${event.name === 'Wedding' ? 'featured' : ''}`}><div className="event-topline"><span>0{index + 1}</span><span className="event-icon"><Icon size={24} strokeWidth={1.4}/></span></div><p className="event-note">{event.note}</p><h3>{event.name}</h3><div className="event-rule"/><p className="event-detail"><CalendarDays size={15}/>{event.date}</p>{event.time && <p className="event-detail"><Clock3 size={15}/>{event.time}</p>}<p className="event-venue"><MapPin size={15}/><span>{event.venue}</span></p><span className="event-watermark">✧</span></article></Reveal>})}</div>
      </section>
      <section id="venue" className="venue-section section-pad"><Reveal><p className="eyebrow">Where our forever begins</p><h2 className="section-title">Join us <i>at the celebration</i></h2><div className="venue-card"><div className="venue-art"><div className="venue-arch"><span>❀</span><b>T</b><small>CELEBRATION HALL</small></div><div className="venue-stars">✦　✧　✦</div></div><div className="venue-info"><p className="venue-label">The Wedding Venue</p><h3>Telai Celebration Hall</h3><p>Shegaon - Rahatgaon Road, Near Deshmukh Lawn, Arjun Nagar, Amravati, Maharashtra 444604.</p><a className="gold-button maps-button" href={mapUrl} target="_blank" rel="noreferrer"><MapPin size={17}/> Open in Google Maps</a></div></div></Reveal></section>
      <section className="closing-section section-pad"><Reveal><div className="closing-heart"><Heart size={23}/></div><p className="eyebrow">A note from our families</p><h2>Your presence will make<br/><i>our celebration even more special.</i></h2><Ornament/><p className="with-love">With love,</p><p className="family-signoff">Gotmare Family</p></Reveal></section>
      <footer id="rsvp" className="rsvp-section"><p className="eyebrow">We cannot wait to celebrate with you</p><h2>RSVP & <i>connect</i></h2><div className="contact-list"><div className="contact-item"><span>Sunil Gotmare</span><strong>9309584916</strong><div><a href="tel:+919309584916" aria-label="Call Sunil Gotmare"><Phone size={17}/></a><a href="https://wa.me/919309584916" target="_blank" rel="noreferrer" aria-label="WhatsApp Sunil Gotmare"><MessageCircle size={17}/></a></div></div><div className="contact-item"><span>Sanket Gotmare</span><strong>9309736669</strong><div><a href="tel:+919309736669" aria-label="Call Sanket Gotmare"><Phone size={17}/></a><a href="https://wa.me/919309736669" target="_blank" rel="noreferrer" aria-label="WhatsApp Sanket Gotmare"><MessageCircle size={17}/></a></div></div></div><Ornament small/><p className="footer-couple">Swapnil <span>&</span> Arpita</p><p className="copyright">Made with love · December 2026</p></footer>
    </main>
  </div>
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>)
