import { Section } from '../layout/Section'
import { ScrollReveal } from '../ui/ScrollReveal'

type PlaceholderSectionProps = {
  id: string
  index: string
  title: string
  description: string
}

export function PlaceholderSection({ id, index, title, description }: PlaceholderSectionProps) {
  const headingId = `${id}-heading`

  return (
    <Section id={id} labelledBy={headingId} className="border-b border-white/10">
      <ScrollReveal className="grid gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]" stagger={90}>
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.24em] text-cosmic-blue">{index} / Reserved section</p>
          <h2 id={headingId} className="mt-5 max-w-3xl font-display text-[clamp(2.75rem,6vw,5.5rem)] leading-[0.94] tracking-[-0.065em] text-lunar-white">{title}<span className="text-cosmic-blue">.</span></h2>
        </div>
        <div className="flex items-start lg:justify-end">
          <p className="max-w-xl text-lg leading-8 text-secondary-text">{description}</p>
        </div>
      </ScrollReveal>
    </Section>
  )
}
