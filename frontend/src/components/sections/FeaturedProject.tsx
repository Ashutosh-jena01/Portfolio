import type { Project, ProjectStatus } from '../../data/projects'
import { Button } from '../ui/Button'
import { Tag } from '../ui/Tag'
import { TextLink } from '../ui/TextLink'

function formatStatus(status: ProjectStatus) {
  return status.replace('-', ' ')
}

export function ProjectVisual({ project }: { project: Project }) {
  const visual = project.screenshots?.[0] ?? project.architectureDiagram
  if (!visual) return <div className="project-visual project-visual-fallback" role="img" aria-label="Project visual pending approval"><span aria-hidden="true">VISUAL / PENDING APPROVAL</span></div>
  return <div className="project-visual"><img src={visual.src} alt={visual.alt} loading="lazy" /></div>
}

export function ProjectLinks({ project }: { project: Project }) {
  return <div className="project-links">{project.githubUrl ? <TextLink href={project.githubUrl} target="_blank" rel="noreferrer" direction="up-right">GitHub</TextLink> : null}{project.liveDemoUrl ? <TextLink href={project.liveDemoUrl} target="_blank" rel="noreferrer" direction="up-right">Live demonstration</TextLink> : null}</div>
}

export function FeaturedProject({ project }: { project: Project }) {
  const outcomes = project.verifiedOutcomes?.filter((outcome) => outcome.label && outcome.value) ?? []
  const technologies = project.technologyStack?.filter((technology) => technology.name) ?? []

  return <article className="featured-project">
    <ProjectVisual project={project} />
    <div className="featured-project-content"><div className="flex flex-wrap items-center gap-3"><p className="font-mono text-xs uppercase tracking-[0.2em] text-cosmic-blue">{project.missionNumber}</p><span className="featured-project-label">Featured mission</span></div><p className="mt-5 text-xs uppercase tracking-[0.2em] text-muted-text">{project.category.replaceAll('-', ' ')}</p><h3 className="mt-3 font-display text-[clamp(2rem,4vw,3.5rem)] leading-tight tracking-[-0.04em] text-lunar-white">{project.title}</h3><p className="mt-5 max-w-xl text-base leading-7 text-secondary-text">{project.shortDescription}</p>{project.status ? <p className="mt-5 font-mono text-xs uppercase tracking-[0.16em] text-muted-text">Status / {formatStatus(project.status)}</p> : null}{technologies.length > 0 ? <div className="mt-7 flex flex-wrap gap-2">{technologies.map((technology) => <Tag key={`${technology.name}-${technology.category ?? ''}`}>{technology.name}</Tag>)}</div> : null}{outcomes.length > 0 ? <dl className="featured-project-outcomes mt-7">{outcomes.map((outcome) => <div key={outcome.label}><dt>{outcome.label}</dt><dd>{outcome.value}</dd>{outcome.context ? <p>{outcome.context}</p> : null}</div>)}</dl> : null}<div className="mt-8 flex flex-wrap items-center gap-4">{project.caseStudyReference ? <Button href={project.caseStudyReference} size="sm" trailingIcon="arrow-right">Explore Mission</Button> : null}<ProjectLinks project={project} /></div></div>
  </article>
}
