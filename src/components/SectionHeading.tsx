type SectionHeadingProps = {
  eyebrow: string
  title: string
  titleId?: string
  titleLevel?: 'h1' | 'h2'
  description?: string
}

function SectionHeading({
  eyebrow,
  title,
  titleId,
  titleLevel = 'h2',
  description,
}: SectionHeadingProps) {
  const Heading = titleLevel

  return (
    <div className="mb-10 max-w-2xl">
      <p className="mb-3 text-xs font-semibold tracking-[0.22em] text-cyan-300">
        {eyebrow}
      </p>
      <Heading
        id={titleId}
        className="text-3xl font-semibold tracking-[-0.04em] text-white sm:text-4xl"
      >
        {title}
      </Heading>
      {description && (
        <p className="mt-4 max-w-xl text-sm leading-7 text-slate-400 sm:text-base">
          {description}
        </p>
      )}
    </div>
  )
}

export default SectionHeading
