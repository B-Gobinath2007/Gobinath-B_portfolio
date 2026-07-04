import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { Download, Github, Linkedin, ArrowDown } from 'lucide-react'
import { personalInfo } from '../data/portfolio'
import { profileImg } from '../assets/images/index.js'

function TypingAnimation({ words }) {
  const [text, setText] = useState('')
  const [wordIdx, setWordIdx] = useState(0)
  const [deleting, setDeleting] = useState(false)
  const charIdx = useRef(0)

  useEffect(() => {
    const tick = () => {
      const current = words[wordIdx]
      if (!deleting) {
        setText(current.slice(0, charIdx.current + 1))
        charIdx.current++
        if (charIdx.current === current.length) {
          setTimeout(() => setDeleting(true), 1800)
          return
        }
      } else {
        setText(current.slice(0, charIdx.current - 1))
        charIdx.current--
        if (charIdx.current === 0) {
          setDeleting(false)
          setWordIdx((i) => (i + 1) % words.length)
        }
      }
    }
    const timer = setTimeout(tick, deleting ? 40 : 85)
    return () => clearTimeout(timer)
  }, [text, deleting, wordIdx, words])

  return (
    <span className="text-purple-600 font-semibold">
      {text}
      <span className="border-r-2 border-purple-500 ml-0.5 animate-blink">&nbsp;</span>
    </span>
  )
}

function ParticleField() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {Array.from({ length: 18 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full bg-purple-400/20"
          style={{
            width: Math.random() * 6 + 2,
            height: Math.random() * 6 + 2,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -30 - Math.random() * 40, 0],
            opacity: [0.3, 0.8, 0.3],
            scale: [1, 1.4, 1],
          }}
          transition={{
            duration: 4 + Math.random() * 4,
            repeat: Infinity,
            delay: Math.random() * 4,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  )
}

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: 'easeOut' },
})

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16"
      style={{
        background:
          'radial-gradient(ellipse 85% 55% at 50% -5%, rgba(124,58,237,0.07) 0%, transparent 70%), #ffffff',
      }}
    >
      <ParticleField />

      {/* Blobs */}
      <div
        className="absolute top-[-120px] right-[-100px] w-[500px] h-[500px] rounded-full opacity-25 animate-blob"
        style={{ background: 'radial-gradient(circle, #a855f7, #7c3aed, transparent 70%)' }}
      />
      <div
        className="absolute bottom-[-80px] left-[-80px] w-[400px] h-[400px] rounded-full opacity-15 animate-blob animate-delay-300"
        style={{ background: 'radial-gradient(circle, #7c3aed, #c084fc, transparent 70%)' }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-16 flex flex-col lg:flex-row items-center gap-14 lg:gap-20 w-full">
        {/* Photo */}
        <motion.div
          {...fadeUp(0)}
          className="flex-shrink-0 relative"
        >
          <motion.div
            animate={{ y: [0, -14, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          >
            {/* Glow ring */}
            <div
              className="w-56 h-56 md:w-64 md:h-64 rounded-full flex items-center justify-center animate-ring-spin glow-purple"
              style={{
                background:
                  'linear-gradient(135deg, #7c3aed, #a855f7, #c084fc, #a855f7, #7c3aed)',
                backgroundSize: '300% 300%',
                padding: '4px',
              }}
            >
              <img
                src={profileImg}
                alt="Gobinath B"
                className="w-full h-full rounded-full object-cover object-top"
                style={{ border: '4px solid white' }}
              />
            </div>

            {/* Status badge */}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.8, type: 'spring' }}
              className="absolute -bottom-2 -right-2 bg-white border border-purple-100 rounded-xl px-3 py-2 shadow-lg flex items-center gap-2"
            >
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <span className="text-xs font-semibold text-gray-700">Open to Work</span>
            </motion.div>

            {/* Location badge */}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 1, type: 'spring' }}
              className="absolute -top-3 -left-3 bg-white border border-purple-100 rounded-xl px-3 py-2 shadow-lg text-xs font-semibold text-gray-600"
            >
              🇮🇳 Chennai
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Content */}
        <div className="flex-1 text-center lg:text-left">
          <motion.div {...fadeUp(0.1)} className="section-tag mb-4">
            Hello, I'm
          </motion.div>

          <motion.h1
            {...fadeUp(0.2)}
            className="font-display text-5xl md:text-6xl lg:text-7xl font-extrabold text-gray-900 leading-[1.05] mb-4"
          >
            Gobinath{' '}
            <span className="text-gradient">B</span>
          </motion.h1>

          <motion.div
            {...fadeUp(0.3)}
            className="text-lg md:text-xl font-medium text-gray-600 mb-2 h-8"
          >
            <TypingAnimation words={personalInfo.roles} />
          </motion.div>

          <motion.p
            {...fadeUp(0.4)}
            className="text-gray-500 text-base leading-relaxed max-w-lg mx-auto lg:mx-0 mb-8"
          >
            {personalInfo.summary}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            {...fadeUp(0.5)}
            className="flex flex-wrap gap-3 justify-center lg:justify-start mb-10"
          >
            <a href="/resume_Gobinath_B.pdf" download className="btn-primary">
              <Download size={16} />
              Download Resume
            </a>
            <a href={personalInfo.github} target="_blank" rel="noreferrer" className="btn-outline">
              <Github size={16} />
              GitHub
            </a>
            <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" className="btn-outline">
              <Linkedin size={16} />
              LinkedIn
            </a>
          </motion.div>

          {/* Stats */}
          <motion.div
            {...fadeUp(0.6)}
            className="flex gap-8 justify-center lg:justify-start"
          >
            {[
              { num: '2+', label: 'Projects' },
              { num: '8.5', label: 'CGPA' },
              { num: '3', label: 'Certifications' },
              { num: '2', label: 'Internships' },
            ].map((s) => (
              <div key={s.label} className="text-center">
                <div className="font-display text-2xl font-bold text-gradient">{s.num}</div>
                <div className="text-xs text-gray-400 uppercase tracking-wider mt-0.5">{s.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-purple-400"
      >
        <span className="text-xs uppercase tracking-widest">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <ArrowDown size={16} />
        </motion.div>
      </motion.div>
    </section>
  )
}
