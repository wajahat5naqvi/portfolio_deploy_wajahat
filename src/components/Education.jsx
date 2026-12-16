import { GraduationCap, Languages } from 'lucide-react'
import Section from './Section.jsx'
import { education, languages } from '../data/content.js'

export default function Education() {
  return (
    <Section id="education" eyebrow="Education" title="Education & languages" subtitle="My academic background and the languages I speak.">
      <ul className="grid gap-6 md:grid-cols-2">
        {education.map((e) => (
          <li
            key={e.degree + e.period}
            className="flex gap-5 rounded-2xl border border-white/10 bg-white/5 p-6"
          >
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-cyan-400/10 text-cyan-400">
              <GraduationCap aria-hidden="true" />
            </span>
            <div>
              <h3 className="text-lg font-semibold text-white">{e.degree}</h3>
              <p className="text-slate-400">{e.institution}</p>
              {e.period && <p className="mt-1 text-sm text-cyan-300">{e.period}</p>}
            </div>
          </li>
        ))}
        <li className="flex gap-5 rounded-2xl border border-white/10 bg-white/5 p-6">
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-cyan-400/10 text-cyan-400">
            <Languages aria-hidden="true" />
          </span>
          <div>
            <h3 className="text-lg font-semibold text-white">Languages</h3>
            <p className="text-slate-400">{languages.join(', ')}</p>
          </div>
        </li>
      </ul>
    </Section>
  )
}
