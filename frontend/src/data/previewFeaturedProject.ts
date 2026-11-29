import type { Project } from './projects'

// Development-only illustrative content. This is not a professional portfolio record.
export const previewFeaturedProject: Project = {
  id: 'preview-featured-mission',
  slug: 'preview-featured-mission',
  missionNumber: 'MISSION 00',
  title: 'Sample Mission / Preview Only',
  shortDescription: 'Illustrative content used only to review the FeaturedProject component layout.',
  category: 'other',
  featured: true,
  order: 0,
  status: 'in-progress',
  technologyStack: [{ name: 'Sample stack' }],
  caseStudyReference: '/projects/preview-featured-mission?preview=design-system',
  confidentiality: 'redacted',
}
