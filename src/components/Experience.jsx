import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { experience } from '../data/portfolio'

export default function Experience() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section id="experience" className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <span className="section-tag">Experience</span>
          <h2 className="section-title mt-3">Work <span>History</span></h2>
          <p className="section-sub">Professional internships building real-world AI and full-stack solutions.</p>
        </motion.div>

        <div className="relative pl-8">
          {/* Timeline line */}
          <div className="absolute left-3 top-2 bottom-2 w-px bg-gradient-to-b from-purple-600 via-purple-300 to-transparent" />

          {experience.map((exp, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              className="relative mb-10 last:mb-0"
            >
              <div className="timeline-dot" />
              <div className="glass-card p-6 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                <div className="flex flex-wrap items-start justify-between gap-3 mb-2">
                  <div>
                    <h3 className="font-display font-bold text-gray-900 text-lg">{exp.role}</h3>
                    <p className="text-purple-600 font-semibold text-sm mt-0.5">🏢 {exp.company}</p>
                  </div>
                  <span className={`text-xs font-bold px-3 py-1.5 rounded-full ${
                    exp.type === 'Current'
                      ? 'bg-green-50 text-green-700 border border-green-200'
                      : 'bg-purple-50 text-purple-700 border border-purple-200'
                  }`}>
                    {exp.type === 'Current' ? '🟢 ' : ''}{exp.period}
                  </span>
                </div>
                <ul className="mt-4 space-y-2">
                  {exp.tasks.map((task, ti) => (
                    <li key={ti} className="flex items-start gap-2 text-sm text-gray-500">
                      <span className="text-purple-400 mt-1 flex-shrink-0">▸</span>
                      {task}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
