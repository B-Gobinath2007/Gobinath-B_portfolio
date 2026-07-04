import { Github, Linkedin, Mail, Heart } from 'lucide-react'
import { personalInfo } from '../data/portfolio'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 py-10">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <div className="font-display font-bold text-xl text-white mb-1">Gobinath B</div>
        <div className="text-sm text-gray-500 mb-5">AI Engineer · ML Engineer · Full Stack Developer</div>

        <div className="flex justify-center gap-4 mb-6">
          <a href={personalInfo.github} target="_blank" rel="noreferrer"
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-purple-600 flex items-center justify-center transition-colors">
            <Github size={16} className="text-white" />
          </a>
          <a href={personalInfo.linkedin} target="_blank" rel="noreferrer"
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-purple-600 flex items-center justify-center transition-colors">
            <Linkedin size={16} className="text-white" />
          </a>
          <a href={`mailto:${personalInfo.email}`}
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-purple-600 flex items-center justify-center transition-colors">
            <Mail size={16} className="text-white" />
          </a>
        </div>

        <div className="text-xs text-gray-600 flex items-center justify-center gap-1">
          © 2026 Gobinath B · Built with <Heart size={11} className="text-purple-500 mx-0.5" /> · Chennai, India
        </div>
      </div>
    </footer>
  )
}
