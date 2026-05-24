function SectionHeading({ eyebrow, title, description, align = 'left' }) {
  const alignment = align === 'center' ? 'mx-auto text-center' : ''

  return (
    <div className={`max-w-2xl ${alignment}`}>
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.4em] text-[#c8a96b]">{eyebrow}</p>
      <h2 className="font-display text-3xl text-[#050505] md:text-5xl">{title}</h2>
      <p className="mt-4 text-sm leading-7 text-black/65 md:text-base">{description}</p>
    </div>
  )
}

export default SectionHeading
