import { lazy, Suspense } from 'react'
import { AppShell } from './components/layout/AppShell'
import { DesignSystemPreview } from './components/DesignSystemPreview'
import { PortfolioPage } from './components/pages/PortfolioPage'

const ProjectDetailsPage = lazy(() => import('./components/pages/ProjectDetailsPage').then((module) => ({ default: module.ProjectDetailsPage })))

function decodeRouteSlug(value: string) {
  try { return decodeURIComponent(value) } catch { return value }
}

function App() {
  const isDesignPreview = import.meta.env.DEV && new URLSearchParams(window.location.search).get('preview') === 'design-system'
  const projectMatch = window.location.pathname.match(/^\/projects\/([^/]+)\/?$/)
  if (projectMatch) return <AppShell><Suspense fallback={<div className="min-h-screen bg-obsidian" />}><ProjectDetailsPage slug={decodeRouteSlug(projectMatch[1])} /></Suspense></AppShell>
  return <AppShell>{isDesignPreview ? <DesignSystemPreview /> : <PortfolioPage />}</AppShell>
}

export default App
