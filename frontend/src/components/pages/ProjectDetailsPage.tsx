import { useEffect } from 'react'
import { projects } from '../../data/projects'
import { previewFeaturedProject } from '../../data/previewFeaturedProject'
import { previewProjectArchive } from '../../data/previewProjectArchive'
import { Button } from '../ui/Button'
import { Tag } from '../ui/Tag'
import { TextLink } from '../ui/TextLink'
import { ProjectLinks, ProjectVisual } from '../sections/FeaturedProject'
import { Section } from '../layout/Section'
import { ScrollReveal } from '../ui/ScrollReveal'

function getProject(slug: string) {
  const params = new URLSearchParams(window.location.search)
  const previewProjects = import.meta.env.DEV && params.get('preview') === 'design-system' ? [previewFeaturedProject, ...previewProjectArchive] : []
  return [...projects, ...previewProjects].find((project) => project.slug === slug)
}

function ProjectNotFound() {
  return <Section id="project-not-found" labelledBy="project-not-found-heading"><ScrollReveal><p className="font-mono text-xs uppercase tracking-[0.24em] text-cosmic-blue">MISSION STATUS / UNAVAILABLE</p><h1 id="project-not-found-heading" tabIndex={-1} className="mt-5 max-w-3xl font-display text-[clamp(2.75rem,6vw,5.5rem)] leading-[0.94] tracking-[-0.065em] text-lunar-white">Mission not found<span className="text-cosmic-blue">.</span></h1><p className="mt-6 max-w-2xl text-lg leading-8 text-secondary-text">This mission is not available in the approved archive.</p><div className="mt-8"><Button href="/#projects" size="sm">Back to Missions</Button></div></ScrollReveal></Section>
}

function useRouteDocumentState(title: string) {
  useEffect(() => {
    const previousTitle = document.title
    document.title = `${title} | Beyond the Cloud`
    const frame = requestAnimationFrame(() => document.getElementById('project-title')?.focus() ?? document.getElementById('project-not-found-heading')?.focus())
    return () => { cancelAnimationFrame(frame); document.title = previousTitle }
  }, [title])
}

export function ProjectDetailsPage({ slug }: { slug: string }) {
  const project = getProject(slug)
  useRouteDocumentState(project?.title ?? 'Mission not found')
  if (!project) return <ProjectNotFound />

  const technologies = project.technologyStack?.filter((technology) => technology.name) ?? []
  const contributions = [...(project.individualResponsibilities ?? project.keyFeatures ?? [])].filter(Boolean).slice(0, 5)
  const outcomes = project.verifiedOutcomes?.filter((outcome) => outcome.label && outcome.value) ?? []

  return <Section id="project-details" labelledBy="project-title"><ScrollReveal><div className="project-details-header"><p className="font-mono text-xs uppercase tracking-[0.2em] text-cosmic-blue">{project.missionNumber}</p><h1 id="project-title" tabIndex={-1} className="mt-5 max-w-4xl font-display text-[clamp(2.75rem,6vw,5.5rem)] leading-[0.94] tracking-[-0.065em] text-lunar-white">{project.title}<span className="text-cosmic-blue">.</span></h1><p className="mt-6 max-w-2xl text-lg leading-8 text-secondary-text">{project.shortDescription}</p><div className="mt-5 flex flex-wrap gap-3 text-xs uppercase tracking-[0.16em] text-muted-text">{project.category ? <span>{project.category.replaceAll('-', ' ')}</span> : null}{project.status ? <span>Status / {project.status.replace('-', ' ')}</span> : null}</div></div></ScrollReveal>
    <ScrollReveal delay={100} className="mt-12"><ProjectVisual project={project} /></ScrollReveal>
    <div className="project-details-content mt-12"><ScrollReveal><div><p className="font-mono text-xs uppercase tracking-[0.2em] text-cosmic-blue">Overview</p><p className="mt-5 max-w-2xl text-lg leading-8 text-secondary-text">{project.detailedOverview ?? project.solutionOverview ?? project.shortDescription}</p></div></ScrollReveal>{technologies.length > 0 ? <ScrollReveal delay={80}><div><p className="font-mono text-xs uppercase tracking-[0.2em] text-cosmic-blue">Technology Stack</p><div className="mt-5 flex flex-wrap gap-2">{technologies.map((technology) => <Tag key={`${technology.name}-${technology.category ?? ''}`}>{technology.name}</Tag>)}</div></div></ScrollReveal> : null}{contributions.length > 0 ? <ScrollReveal delay={140}><div><p className="font-mono text-xs uppercase tracking-[0.2em] text-cosmic-blue">Key Contributions</p><ul className="mt-5 max-w-2xl space-y-3 text-base leading-7 text-secondary-text">{contributions.map((contribution) => <li key={contribution} className="border-l border-cosmic-blue/50 pl-4">{contribution}</li>)}</ul></div></ScrollReveal> : null}{outcomes.length > 0 ? <ScrollReveal delay={200}><div><p className="font-mono text-xs uppercase tracking-[0.2em] text-cosmic-blue">Project Outcomes</p><dl className="mt-5 flex flex-wrap gap-6">{outcomes.map((outcome) => <div key={outcome.label}><dt className="font-mono text-xs uppercase tracking-[0.12em] text-muted-text">{outcome.label}</dt><dd className="mt-1 font-display text-xl text-lunar-white">{outcome.value}</dd></div>)}</dl></div></ScrollReveal> : null}</div>
    <ScrollReveal delay={260} className="mt-12"><div className="project-details-links"><ProjectLinks project={project} /><TextLink href="/#projects">Back to Missions</TextLink></div></ScrollReveal>
  </Section>
}
