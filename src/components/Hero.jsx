import { motion } from 'framer-motion'
import { Download, MapPin, ArrowDown, Sparkles } from 'lucide-react'
import { profile, projects } from '../data/content.js'
import { GithubIcon, LinkedinIcon } from './Icons.jsx'
import { containerClass } from './Section.jsx'

const chips = ['Python', 'FastAPI', 'Django', 'React.js', 'LLMs', 'RAG', 'ComfyUI', 'Linux']

export default function Hero() {
  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden pb-20 pt-28">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.12] [background-image:linear-gradient(to_right,#94a3b8_1px,transparent_1px),linear-gradient(to_bottom,#94a3b8_1px,transparent_1px)] [background-size:48px_48px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-40 top-10 h-[32rem] w-[32rem] rounded-full bg-cyan-500/20 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-40 bottom-0 h-[32rem] w-[32rem] rounded-full bg-indigo-600/25 blur-3xl"
        aria-hidden="true"
      />

      <div className={`${containerClass} relative grid items-center gap-14 lg:grid-cols-[1.15fr_0.85fr]`}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-1.5 text-sm text-cyan-300">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" aria-hidden="true" />
            Open to AI Engineer &amp; Full-Stack opportunities
          </p>
          <h1 className="text-4xl font-extrabold leading-[1.1] text-white sm:text-5xl lg:text-6xl">
            Hi, I&apos;m <br className="hidden sm:block" />
            <span className="bg-gradient-to-r from-cyan-300 to-indigo-400 bg-clip-text text-transparent">
              {profile.name}
            </span>
          </h1>
          <p className="mt-6 text-lg font-medium text-slate-200 sm:text-2xl">
            {profile.titles.join(' · ')}
          </p>
          <p className="mt-5 max-w-xl text-slate-400 sm:text-lg">{profile.intro}</p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href={profile.cv}
              download
              className="inline-flex items-center gap-2 rounded-lg bg-cyan-400 px-6 py-3.5 font-semibold text-slate-900 shadow-lg shadow-cyan-500/20 transition hover:bg-cyan-300"
            >
              <Download size={18} /> Download CV
            </a>
            <a
              href="#contact"
              className="rounded-lg border border-white/20 px-6 py-3.5 font-semibold text-white transition hover:border-cyan-400 hover:text-cyan-400"
            >
              Contact Me
            </a>
            <div className="flex items-center gap-1 text-slate-300">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="rounded-lg p-3 transition hover:text-cyan-400"
              >
                <GithubIcon size={24} />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="rounded-lg p-3 transition hover:text-cyan-400"
              >
                <LinkedinIcon size={24} />
              </a>
            </div>
          </div>
        </motion.div>

        <motion.aside
          aria-label="Profile summary"
          className="relative mx-auto w-full max-w-md"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15 }}
        >
          <div className="absolute -inset-1 rounded-3xl bg-gradient-to-br from-cyan-400/40 via-indigo-500/30 to-transparent blur-xl" aria-hidden="true" />
          <div className="relative rounded-3xl border border-white/10 bg-[#111833]/90 p-8 shadow-2xl backdrop-blur">
            <div className="flex items-center gap-5">
              {/* Replace with a real photo: <img src="/profile.jpg" ... /> */}
              <div className="grid h-24 w-24 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-cyan-400 to-indigo-500 text-3xl font-extrabold text-slate-900">
                SW
              </div>
              <div>
                <p className="text-xl font-bold text-white">{profile.name}</p>
                <p className="text-sm text-cyan-300">{profile.titles[0]}</p>
                <p className="mt-2 flex items-center gap-1.5 text-sm text-slate-400">
                  <MapPin size={14} /> {profile.location}
                </p>
              </div>
            </div>

            <hr className="my-6 border-white/10" />

            <p className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-slate-400">
              <Sparkles size={14} className="text-cyan-400" /> Core stack
            </p>
            <ul className="flex flex-wrap gap-2">
              {chips.map((c) => (
                <li key={c} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm text-slate-200">
                  {c}
                </li>
              ))}
            </ul>

            <dl className="mt-6 grid grid-cols-2 gap-4 text-center">
              <div className="rounded-xl bg-white/5 p-4">
                <dd className="text-2xl font-bold text-white">{profile.experienceYears}</dd>
                <dt className="text-xs text-slate-400">Years of experience</dt>
              </div>
              <div className="rounded-xl bg-white/5 p-4">
                <dd className="text-2xl font-bold text-white">{projects.length}</dd>
                <dt className="text-xs text-slate-400">Featured projects</dt>
              </div>
            </dl>
          </div>
        </motion.aside>
      </div>

      <a
        href="#about"
        aria-label="Scroll to About"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 animate-bounce text-slate-500 sm:block"
      >
        <ArrowDown />
      </a>
    </section>
  )
}
