import type { Project } from '../../data/projects'
import { ScrollReveal } from '../ui/ScrollReveal'
import { ProjectCard } from './ProjectCard'

export function ProjectArchive({ projects }: { projects: readonly Project[] }) {
  const orderedProjects = [...projects].sort((a, b) => a.order - b.order)
  if (!orderedProjects.length) return null

  return <ul className="project-archive" aria-label="Project archive">{orderedProjects.map((project, index) => <li key={project.id}><ScrollReveal delay={index * 80}><ProjectCard project={project} /></ScrollReveal></li>)}</ul>
}
