import type { ProjectCategory } from '../../data/projects'

export type ProjectFilterCategory = ProjectCategory | 'all'

const categoryLabels: Record<ProjectCategory, string> = {
  'artificial-intelligence': 'Artificial Intelligence',
  'machine-learning': 'Machine Learning',
  'software-engineering': 'Software Engineering',
  'data-engineering': 'Data Engineering',
  'cloud-devops': 'Cloud & DevOps',
  other: 'Other',
}

type ProjectFiltersProps = {
  categories: readonly ProjectCategory[]
  selectedCategory: ProjectFilterCategory
  onSelect: (category: ProjectFilterCategory) => void
  count?: number
}

export function ProjectFilters({ categories, selectedCategory, onSelect, count }: ProjectFiltersProps) {
  if (categories.length < 2) return null

  return <div className="project-filters" aria-label="Filter project archive"><div className="project-filter-controls"><button type="button" className={`project-filter-button ${selectedCategory === 'all' ? 'is-selected' : ''}`} aria-pressed={selectedCategory === 'all'} onClick={() => onSelect('all')}>All Missions</button>{categories.map((category) => <button key={category} type="button" className={`project-filter-button ${selectedCategory === category ? 'is-selected' : ''}`} aria-pressed={selectedCategory === category} onClick={() => onSelect(category)}>{categoryLabels[category]}</button>)}</div>{count !== undefined ? <span className="project-filter-count" aria-live="polite">{count} {count === 1 ? 'mission' : 'missions'}</span> : null}</div>
}
