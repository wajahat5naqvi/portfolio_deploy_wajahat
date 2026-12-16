import { Server, LayoutDashboard, Brain, Sparkles, Terminal, Bot, Code, Wrench, MessageSquareText } from 'lucide-react'
import Section from './Section.jsx'
import { skills } from '../data/content.js'

const groupIcons = {
  'AI & Deep Learning': Brain,
  'AI Tools': Wrench,
  'LLM & RAG': MessageSquareText,
  'Agentic AI': Bot,
  'Programming Languages': Code,
  Backend: Server,
  Frontend: LayoutDashboard,
  'DevOps & Infrastructure': Terminal,
}

export default function Skills() {
  return (
    <Section
      id="skills"
      alt
      eyebrow="Skills"
      title="Technical skills"
      subtitle="The languages, frameworks and tools I use to ship AI and web products."
    >
      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {skills.map(({ group, items }) => {
          const Icon = groupIcons[group] ?? Sparkles
          return (
            <div
              key={group}
              className="rounded-2xl border border-white/10 bg-[#0f1630] p-6 transition hover:border-cyan-400/40"
            >
              <div className="mb-4 flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-cyan-400/10 text-cyan-400">
                  <Icon size={20} aria-hidden="true" />
                </span>
                <h3 className="text-lg font-semibold text-white">{group}</h3>
              </div>
              <ul className="flex flex-wrap gap-2">
                {items.map((item) => (
                  <li
                    key={item}
                    className="rounded-full bg-white/10 px-3 py-1 text-sm text-slate-200"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          )
        })}
      </div>
    </Section>
  )
}
