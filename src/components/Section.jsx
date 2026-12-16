import { motion } from 'framer-motion'

// Shared page width so every section and the navbar line up and use the screen well.
export const containerClass = 'mx-auto w-full max-w-7xl px-6 sm:px-10 lg:px-16'

export default function Section({ id, eyebrow, title, subtitle, alt = false, children }) {
  return (
    <section
      id={id}
      className={`py-20 lg:py-28 ${alt ? 'border-y border-white/5 bg-white/[0.03]' : ''}`}
    >
      <motion.div
        className={containerClass}
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.5 }}
      >
        <header className="mb-12 max-w-2xl">
          {eyebrow && (
            <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-cyan-400">
              {eyebrow}
            </p>
          )}
          <h2 className="text-3xl font-bold text-white sm:text-4xl lg:text-5xl">{title}</h2>
          {subtitle && <p className="mt-4 text-slate-400 sm:text-lg">{subtitle}</p>}
        </header>
        {children}
      </motion.div>
    </section>
  )
}
