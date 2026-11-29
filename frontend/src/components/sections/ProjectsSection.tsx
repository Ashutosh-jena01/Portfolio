import { useMemo, useState } from 'react'
import { projectCategoryOrder, projects } from '../../data/projects'
import { FeaturedProject } from './FeaturedProject'
import { ProjectArchive } from './ProjectArchive'
import { ProjectFilters, type ProjectFilterCategory } from './ProjectFilters'
import { Section } from '../layout/Section'
import { ScrollReveal } from '../ui/ScrollReveal'

export function ProjectsSection() {
  const orderedProjects = useMemo(() => [...projects].sort((a, b) => a.order - b.order), [])
  const featuredProject = orderedProjects.find((project) => project.featured)
  const archiveProjects = useMemo(() => orderedProjects.filter((project) => project.id !== featuredProject?.id), [featuredProject, orderedProjects])
  const categories = useMemo(() => projectCategoryOrder.filter((category) => archiveProjects.some((project) => project.category === category)), [archiveProjects])
  const [selectedCategory, setSelectedCategory] = useState<ProjectFilterCategory>('all')
  const activeCategory = selectedCategory !== 'all' && !categories.includes(selectedCategory) ? 'all' : selectedCategory
  const filteredProjects = activeCategory === 'all' ? archiveProjects : archiveProjects.filter((project) => project.category === activeCategory)

  return <Section id="projects" labelledBy="projects-heading" className="border-b border-white/10">
    <ScrollReveal><p className="font-mono text-xs uppercase tracking-[0.24em] text-cosmic-blue">06 / SELECTED WORK</p><h2 id="projects-heading" className="mt-5 max-w-3xl font-display text-[clamp(2.75rem,6vw,5.5rem)] leading-[0.94] tracking-[-0.065em] text-lunar-white">Mission Archives<span className="text-cosmic-blue">.</span></h2><p className="mt-6 max-w-2xl text-lg leading-8 text-secondary-text">Exploring real-world challenges through intelligent engineering.</p></ScrollReveal>
    {featuredProject ? <ScrollReveal delay={120} className="mt-14"><FeaturedProject project={featuredProject} /></ScrollReveal> : null}
    {archiveProjects.length > 0 ? <ScrollReveal delay={featuredProject ? 220 : 120} className="mt-14"><ProjectFilters categories={categories} selectedCategory={activeCategory} onSelect={setSelectedCategory} count={filteredProjects.length} />{filteredProjects.length > 0 ? <ProjectArchive projects={filteredProjects} /> : <div className="project-filter-empty" role="status"><p>No missions match this category.</p><button type="button" onClick={() => setSelectedCategory('all')}>View All Missions</button></div>}</ScrollReveal> : null}
  </Section>
}
