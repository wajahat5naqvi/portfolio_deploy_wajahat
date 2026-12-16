import { ExternalLink } from 'lucide-react'
import Section from './Section.jsx'
import { projects } from '../data/content.js'

export default function Projects() {
  return (
    <Section
      id="projects"
      alt
      eyebrow="Projects"
      title="Featured projects"
      subtitle="A selection of AI and full-stack systems I've built."
    >
      <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
        {projects.map((p, i) => (
          <article
            key={p.title}
            className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0f1630] transition hover:-translate-y-1 hover:border-cyan-400/50 hover:shadow-xl hover:shadow-cyan-500/10"
          >
            <div className="relative overflow-hidden">
              <img
                src={p.image}
                alt={`${p.title} illustration`}
                loading="lazy"
                width="800"
                height="450"
                className="aspect-video w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <span className="absolute left-4 top-4 rounded-full bg-black/50 px-3 py-1 text-xs font-semibold text-white backdrop-blur">
                0{i + 1}
              </span>
            </div>
            <div className="flex flex-1 flex-col p-6">
              <h3 className="text-xl font-semibold text-white">{p.title}</h3>
              <ul className="mt-3 flex-1 list-disc space-y-2 pl-5 text-sm text-slate-400">
                {p.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
              <ul className="mt-5 flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <li key={t} className="rounded-full bg-cyan-400/10 px-3 py-1 text-xs text-cyan-300">
                    {t}
                  </li>
                ))}
              </ul>
              {p.link && (
                <a
                  href={p.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-cyan-400 hover:underline"
                >
                  View project <ExternalLink size={14} />
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </Section>
  )
}
