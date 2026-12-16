import Section from './Section.jsx'
import { experience } from '../data/content.js'

export default function Experience() {
  return (
    <Section
      id="experience"
      eyebrow="Experience"
      title="Professional experience"
      subtitle="Where I've applied my skills."
    >
      <ol className="relative space-y-6 border-l border-white/15 pl-8">
        {experience.map((job) => (
          <li key={job.role + job.period} className="relative">
            <span
              className="absolute -left-[41px] top-7 h-4 w-4 rounded-full border-4 border-[#0b1020] bg-cyan-400"
              aria-hidden="true"
            />
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6 sm:p-8">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-xl font-semibold text-white sm:text-2xl">{job.role}</h3>
                <span className="rounded-full bg-cyan-400/10 px-3 py-1 text-sm text-cyan-300">
                  {job.period}
                </span>
              </div>
              <p className="mt-1 text-slate-400">{job.company}</p>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-300">
                {job.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  )
}
