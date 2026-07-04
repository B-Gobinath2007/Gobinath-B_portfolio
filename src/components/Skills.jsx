import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { skills } from '../data/portfolio'

function SkillBar({ name, level, delay }) {
  const [ref, inView] = useInView({ triggerOnce: true })

  return (
    <div ref={ref} className="mb-4">
      <div className="flex justify-between items-center mb-1.5">
        <span className="text-sm font-medium text-gray-700">{name}</span>
        <span className="text-xs font-bold text-purple-600">{level}%</span>
      </div>
      <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={inView ? { width: `${level}%` } : {}}
          transition={{ duration: 1, delay, ease: 'easeOut' }}
          className="h-full rounded-full"
          style={{ background: 'linear-gradient(90deg, #7c3aed, #a855f7)' }}
        />
      </div>
    </div>
  )
}

export default function Skills() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.05 })

  return (
    <section id="skills" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          ref={ref}
          className="mb-14"
        >
          <span className="section-tag">Technical Skills</span>
          <h2 className="section-title mt-3">
            My <span>Expertise</span>
          </h2>
          <p className="section-sub">
            A comprehensive toolkit spanning AI/ML, full-stack development, and modern developer tooling.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((cat, ci) => (
            <motion.div
              key={cat.category}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: ci * 0.1 }}
              className="glass-card p-6 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 relative overflow-hidden group"
            >
              {/* Gradient top accent */}
              <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-purple-700 to-purple-400 rounded-t-2xl" />

              <div className="flex items-center gap-3 mb-5">
                <span className="text-2xl">{cat.icon}</span>
                <h3 className="font-display font-bold text-gray-800 text-sm uppercase tracking-wider">
                  {cat.category}
                </h3>
              </div>

              {cat.items.map((skill, si) => (
                <SkillBar
                  key={skill.name}
                  name={skill.name}
                  level={skill.level}
                  delay={ci * 0.1 + si * 0.08}
                />
              ))}
            </motion.div>
          ))}
        </div>

        {/* Tech pills */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-12 flex flex-wrap justify-center gap-3"
        >
          {[
            'Python', 'React.js', 'Node.js', 'MongoDB', 'Machine Learning',
            'NLP', 'Deep Learning', 'Docker', 'n8n', 'Generative AI',
            'Agentic AI', 'Git', 'Tailwind CSS', 'Express.js', 'MySQL',
          ].map((t) => (
            <span key={t} className="skill-pill cursor-default">{t}</span>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
