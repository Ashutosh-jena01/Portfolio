export type ProjectCategory = 'artificial-intelligence' | 'machine-learning' | 'software-engineering' | 'data-engineering' | 'cloud-devops' | 'other'
export type ProjectStatus = 'planned' | 'in-progress' | 'completed' | 'archived'
export type ProjectConfidentiality = 'public' | 'private' | 'redacted'

export type ProjectTechnology = {
  name: string
  category?: string
  role?: string
}

export type ProjectOutcome = {
  label: string
  value: string
  context?: string
}

export type ProjectAsset = {
  src: string
  alt: string
  kind?: 'screenshot' | 'diagram' | 'other'
}

export type Project = {
  id: string
  slug: string
  missionNumber: string
  title: string
  shortDescription: string
  detailedOverview?: string
  category: ProjectCategory
  featured: boolean
  order: number
  status?: ProjectStatus
  problemStatement?: string
  engineeringObjectives?: readonly string[]
  solutionOverview?: string
  architectureDescription?: string
  architectureDiagram?: ProjectAsset
  technologyStack?: readonly ProjectTechnology[]
  individualResponsibilities?: readonly string[]
  keyFeatures?: readonly string[]
  engineeringChallenges?: readonly string[]
  verifiedOutcomes?: readonly ProjectOutcome[]
  screenshots?: readonly ProjectAsset[]
  startDate?: string
  endDate?: string
  githubUrl?: string
  liveDemoUrl?: string
  caseStudyReference?: string
  confidentiality: ProjectConfidentiality
}

export const projectCategoryOrder: readonly ProjectCategory[] = ['artificial-intelligence', 'machine-learning', 'software-engineering', 'data-engineering', 'cloud-devops', 'other']

// Public project records remain empty until approved professional information is supplied.
export const projects: readonly Project[] = []
