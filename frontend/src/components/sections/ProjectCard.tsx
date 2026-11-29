import type { Project, ProjectStatus } from '../../data/projects'
import { Button } from '../ui/Button'
import { Tag } from '../ui/Tag'
import { ProjectLinks, ProjectVisual } from './FeaturedProject'

function formatStatus(status: ProjectStatus) {
  return status.replace('-', ' ')
}

export function ProjectCard({ project }: { project: Project }) {
  const outcome = project.verifiedOutcomes?.find((item) => item.label && item.value)
  const technologies = project.technologyStack?.filter((technology) => technology.name) ?? []

  return <article className="project-card"><ProjectVisual project={project} /><div className="project-card-content"><div className="flex items-center justify-between gap-3"><p className="font-mono text-xs uppercase tracking-[0.18em] text-cosmic-blue">{project.missionNumber}</p><p className="text-xs uppercase tracking-[0.16em] text-muted-text">{project.category.replaceAll('-', ' ')}</p></div><h3 className="mt-4 font-display text-2xl leading-tight tracking-[-0.04em] text-lunar-white">{project.title}</h3><p className="mt-3 text-sm leading-6 text-secondary-text">{project.shortDescription}</p>{project.status ? <p className="mt-4 font-mono text-xs uppercase tracking-[0.14em] text-muted-text">Status / {formatStatus(project.status)}</p> : null}{technologies.length > 0 ? <div className="mt-5 flex flex-wrap gap-2">{technologies.map((technology) => <Tag key={`${technology.name}-${technology.category ?? ''}`}>{technology.name}</Tag>)}</div> : null}{outcome ? <p className="mt-5 border-l border-cosmic-blue/50 pl-3 text-sm text-secondary-text"><span className="font-mono text-xs uppercase tracking-[0.12em] text-muted-text">{outcome.label}</span><br /><span className="text-lunar-white">{outcome.value}</span></p> : null}<div className="project-card-actions mt-6">{project.caseStudyReference ? <Button href={project.caseStudyReference} size="sm" trailingIcon="arrow-right">Explore Mission</Button> : null}<ProjectLinks project={project} /></div></div></article>
}
