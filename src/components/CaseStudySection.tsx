import type { ReactNode } from 'react'

type CaseStudySectionProps = {
  id: string
  eyebrow: string
  title: string
  children: ReactNode
}

function CaseStudySection({
  id,
  eyebrow,
  title,
  children,
}: CaseStudySectionProps) {
  const headingId = `${id}-title`

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className="scroll-mt-24 border-t border-white/[0.07] px-5 py-16 sm:px-8 lg:px-12 lg:py-20"
    >
      <div className="mx-auto max-w-7xl">
        <p className="mb-3 text-xs font-semibold tracking-[0.2em] text-cyan-300">
          {eyebrow}
        </p>
        <h2
          id={headingId}
          className="mb-8 text-2xl font-semibold tracking-[-0.035em] text-white sm:text-3xl"
        >
          {title}
        </h2>
        {children}
      </div>
    </section>
  )
}

export default CaseStudySection
