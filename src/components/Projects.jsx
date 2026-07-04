import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Github, ExternalLink, CheckCircle2 } from 'lucide-react'
import { projects } from '../data/portfolio'

function ProjectCard({ proj, delay }) {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay }}
      className="glass-card overflow-hidden group hover:shadow-2xl hover:-translate-y-2 transition-all duration-400 flex flex-col"
    >
      {/* Header gradient */}
      <div className={`bg-gradient-to-br ${proj.color} p-6 text-white relative overflow-hidden`}>
        <div className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: 'radial-gradient(circle at 80% 20%, white 0%, transparent 50%)',
          }}
        />
        <div className="relative z-10">
          <div className="text-4xl mb-3">{proj.icon}</div>
          <h3 className="font-display font-bold text-xl">{proj.title}</h3>
          <p className="text-white/80 text-sm mt-1">{proj.subtitle}</p>
        </div>
      </div>

      {/* Body */}
      <div className="p-6 flex-1 flex flex-col">
        <p className="text-gray-500 text-sm leading-relaxed mb-5">{proj.description}</p>

        {/* Features */}
        <div className="mb-5">
          <div className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Key Features</div>
          <div className="grid grid-cols-2 gap-1.5">
            {proj.features.map((f) => (
              <div key={f} className="flex items-center gap-1.5 text-xs text-gray-600">
                <CheckCircle2 size={12} className="text-purple-500 flex-shrink-0" />
                {f}
              </div>
            ))}
          </div>
        </div>

        {/* Stack */}
        <div className="flex flex-wrap gap-2 mb-6">
          {proj.stack.map((t) => (
            <span key={t} className="skill-pill text-xs">{t}</span>
          ))}
        </div>

        {/* Links */}
        <div className="mt-auto flex gap-3">
          <a
            href={proj.github}
            target="_blank"
            rel="noreferrer"
            className="btn-primary flex-1 justify-center text-xs py-2.5"
          >
            <Github size={14} />
            View Code
          </a>
          <a
            href={proj.github}
            target="_blank"
            rel="noreferrer"
            className="btn-outline px-4 py-2.5 text-xs"
          >
            <ExternalLink size={14} />
          </a>
        </div>
      </div>
    </motion.div>
  )
}

export default function Projects() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.05 })

  return (
    <section id="projects" className="py-24 bg-gray-50/60">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <span className="section-tag">Projects</span>
          <h2 className="section-title mt-3">
            Featured <span>Work</span>
          </h2>
          <p className="section-sub">
            Real-world applications built with modern AI, full-stack, and automation technologies.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((proj, i) => (
            <ProjectCard key={proj.id} proj={proj} delay={i * 0.15} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5 }}
          className="mt-10 text-center"
        >
          <a
            href="https://github.com/B-Gobinath2007"
            target="_blank"
            rel="noreferrer"
            className="btn-outline inline-flex"
          >
            <Github size={16} />
            See All Projects on GitHub
          </a>
        </motion.div>
      </div>
    </section>
  )
}
