import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { MapPin, Mail, Phone, ExternalLink } from 'lucide-react'
import { personalInfo } from '../data/portfolio'
import { workingImg } from '../assets/images/index.js'

export default function About() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section id="about" className="py-24 bg-gray-50/60" ref={ref}>
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image side */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl max-w-md mx-auto lg:mx-0">
              <img
                src={workingImg}
                alt="Gobinath working on AI projects"
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-purple-900/40 to-transparent" />
            </div>

            {/* Floating card */}
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={inView ? { scale: 1, opacity: 1 } : {}}
              transition={{ delay: 0.5, type: 'spring' }}
              className="absolute -bottom-6 -right-4 glass-card px-5 py-4 shadow-xl"
            >
              <div className="font-display text-3xl font-bold text-gradient">8.5</div>
              <div className="text-xs text-gray-400 mt-0.5">CGPA · B.E. AI & ML</div>
            </motion.div>

            {/* Second card */}
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={inView ? { scale: 1, opacity: 1 } : {}}
              transition={{ delay: 0.7, type: 'spring' }}
              className="absolute -top-4 -left-4 glass-card px-4 py-3 shadow-xl"
            >
              <div className="text-sm font-semibold text-purple-700">🤖 AI Engineer</div>
              <div className="text-xs text-gray-400">Kaashiv InfoTech, 2026</div>
            </motion.div>
          </motion.div>

          {/* Text side */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <span className="section-tag">About Me</span>
            <h2 className="section-title mt-3">
              Crafting <span>Intelligent Solutions</span>
            </h2>
            <p className="text-gray-500 leading-relaxed mb-6">{personalInfo.about}</p>
            <p className="text-gray-500 leading-relaxed mb-8">{personalInfo.summary}</p>

            {/* Contact info */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              {[
                { Icon: MapPin, label: 'Location', val: personalInfo.location },
                { Icon: Mail, label: 'Email', val: personalInfo.email },
                { Icon: Phone, label: 'Phone', val: personalInfo.phone },
                { Icon: ExternalLink, label: 'Status', val: '✅ Open to Opportunities' },
              ].map(({ Icon, label, val }) => (
                <div key={label} className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-purple-50 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Icon size={14} className="text-purple-600" />
                  </div>
                  <div>
                    <div className="text-xs text-gray-400 uppercase tracking-wider">{label}</div>
                    <div className="text-sm font-medium text-gray-700 mt-0.5">{val}</div>
                  </div>
                </div>
              ))}
            </div>

            <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" className="btn-primary inline-flex">
              <ExternalLink size={15} />
              View LinkedIn Profile
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
