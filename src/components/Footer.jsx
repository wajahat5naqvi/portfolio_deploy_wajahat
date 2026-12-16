import { profile } from '../data/content.js'
import { GithubIcon, LinkedinIcon } from './Icons.jsx'
import { containerClass } from './Section.jsx'

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black/20">
      <div className={`${containerClass} flex flex-col items-center justify-between gap-4 py-8 text-sm text-slate-400 sm:flex-row`}>
        <p>
          © {new Date().getFullYear()} {profile.name}. Built with React, Vite &amp; Tailwind CSS.
        </p>
        <div className="flex items-center gap-4">
          <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile" className="transition hover:text-cyan-400">
            <GithubIcon size={20} />
          </a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile" className="transition hover:text-cyan-400">
            <LinkedinIcon size={20} />
          </a>
          <a href="#home" className="transition hover:text-cyan-400">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  )
}
