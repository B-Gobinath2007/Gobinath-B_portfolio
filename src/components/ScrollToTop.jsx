import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUp } from 'lucide-react'
import { useScrollProgress } from '../hooks/useScrollProgress'

export default function ScrollToTop() {
  const { scrolled } = useScrollProgress()

  return (
    <AnimatePresence>
      {scrolled && (
        <motion.button
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0 }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-6 right-6 z-[150] w-11 h-11 rounded-full text-white flex items-center justify-center shadow-lg hover:-translate-y-1 transition-transform"
          style={{ background: 'linear-gradient(135deg,#7c3aed,#a855f7)' }}
          aria-label="Scroll to top"
        >
          <ArrowUp size={18} />
        </motion.button>
      )}
    </AnimatePresence>
  )
}
