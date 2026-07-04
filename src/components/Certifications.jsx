import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { X, Award } from 'lucide-react'
import { certifications } from '../data/portfolio'
import { cert_udemyImg, cert_ciscoImg, cert_unstopImg } from '../assets/images/index.js'

const imgMap = {
  cert_udemy: cert_udemyImg,
  cert_cisco: cert_ciscoImg,
  cert_unstop: cert_unstopImg,
}

function CertModal({ cert, onClose }) {
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[300] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.8, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 260, damping: 20 }}
          className="bg-white rounded-2xl overflow-hidden max-w-2xl w-full shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="relative">
            <img src={imgMap[cert.imgKey]} alt={cert.title} className="w-full object-contain max-h-96" />
            <button
              onClick={onClose}
              className="absolute top-3 right-3 bg-white/90 rounded-full p-1.5 hover:bg-red-50 transition-colors"
            >
              <X size={18} className="text-gray-600" />
            </button>
          </div>
          <div className="p-5">
            <p className="text-xs font-bold text-purple-600 uppercase tracking-wider">{cert.org}</p>
            <h3 className="font-display font-bold text-gray-900 text-lg mt-1">{cert.title}</h3>
            <p className="text-sm text-gray-400 mt-1">📅 {cert.date} · {cert.duration}</p>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}

export default function Certifications() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })
  const [selected, setSelected] = useState(null)

  return (
    <section id="certifications" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <span className="section-tag">Certifications</span>
          <h2 className="section-title mt-3">My <span>Credentials</span></h2>
          <p className="section-sub">Verified certificates from leading industry platforms. Click any card to view.</p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {certifications.map((cert, i) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              onClick={() => setSelected(cert)}
              className="glass-card overflow-hidden cursor-pointer group hover:shadow-2xl hover:-translate-y-2 transition-all duration-400"
            >
              {/* Certificate image */}
              <div className="relative overflow-hidden h-44 bg-gray-50">
                <img
                  src={imgMap[cert.imgKey]}
                  alt={cert.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-purple-900/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                  <span className="text-white text-xs font-semibold">Click to view full certificate →</span>
                </div>
              </div>

              {/* Card body */}
              <div className="p-5">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xl">{cert.badge}</span>
                  <span className="text-xs font-bold text-purple-600 uppercase tracking-wider">{cert.org}</span>
                </div>
                <h3 className="font-display font-bold text-gray-900 text-sm leading-snug mb-2">{cert.title}</h3>
                <p className="text-xs text-gray-400">📅 {cert.date} · {cert.duration}</p>
              </div>

              {/* Bottom accent */}
              <div className={`h-1 bg-gradient-to-r ${cert.color}`} />
            </motion.div>
          ))}
        </div>

        {/* Award strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5 }}
          className="mt-10 glass-card p-5 flex items-center gap-4"
        >
          <Award size={28} className="text-purple-600 flex-shrink-0" />
          <div>
            <p className="font-semibold text-gray-800">Always Learning</p>
            <p className="text-sm text-gray-400">Continuously upskilling with certifications in AI, Networking, and Data Science.</p>
          </div>
        </motion.div>
      </div>

      {selected && <CertModal cert={selected} onClose={() => setSelected(null)} />}
    </section>
  )
}
