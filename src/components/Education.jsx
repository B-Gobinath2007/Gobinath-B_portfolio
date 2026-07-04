import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { education } from '../data/portfolio'

export default function Education() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section id="education" className="py-24 bg-gray-50/60">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <span className="section-tag">Education</span>
          <h2 className="section-title mt-3">Academic <span>Background</span></h2>
          <p className="section-sub">Strong academic foundation in Computer Science with AI/ML specialization.</p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {education.map((edu, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="glass-card p-6 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-purple-700 to-purple-400" />
              <div className="text-3xl mb-4">{edu.icon}</div>
              <h3 className="font-display font-bold text-gray-900 text-base leading-snug mb-1">{edu.degree}</h3>
              {edu.specialization && (
                <p className="text-xs text-gray-400 mb-2">{edu.specialization}</p>
              )}
              <p className="text-purple-600 font-semibold text-sm mb-3">{edu.institution}</p>
              <div className="flex items-center justify-between">
                <span className="inline-block bg-purple-50 text-purple-700 border border-purple-100 rounded-lg px-3 py-1 text-sm font-bold">
                  {edu.grade}
                </span>
                <span className="text-xs text-gray-400">{edu.year}</span>
              </div>
              <p className="text-xs text-gray-400 mt-2">📍 {edu.location}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
