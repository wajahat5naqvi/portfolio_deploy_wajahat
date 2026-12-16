import { MapPin, Cpu, Layers, Briefcase } from 'lucide-react'
import Section from './Section.jsx'
import { profile } from '../data/content.js'

const facts = [
  { Icon: MapPin, label: 'Location', value: profile.location },
  { Icon: Briefcase, label: 'Experience', value: `${profile.experienceYears} years · Gateway Technologies` },
  { Icon: Layers, label: 'Focus', value: 'Generative AI, LLMs, RAG & Agentic AI' },
  { Icon: Cpu, label: 'Infrastructure', value: 'NVIDIA RTX 3090/5090 GPU servers on Ubuntu' },
]

export default function About() {
  return (
    <Section
      id="about"
      eyebrow="About"
      title="Professional summary"
      subtitle="Who I am and what I build."
    >
      <div className="grid gap-10 lg:grid-cols-5">
        <div className="space-y-5 text-slate-300 sm:text-lg lg:col-span-3">
          {profile.summary.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>

        <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-2">
          {facts.map(({ Icon, label, value }) => (
            <li key={label} className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <Icon size={22} className="mb-3 text-cyan-400" aria-hidden="true" />
              <p className="text-xs uppercase tracking-widest text-slate-400">{label}</p>
              <p className="mt-1 font-medium text-white">{value}</p>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}
