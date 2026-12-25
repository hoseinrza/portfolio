import { projects } from '../data/projects'
import { site } from '../data/site'

export const SITE_URL = 'https://hoseinrza.github.io/portfolio'

export type RouteMeta = {
  path: string
  title: string
  description: string
  noindex?: boolean
}

const HOME_TITLE = 'Amirhossein Rezazadeh — Backend Engineer & Computational Chemistry'
const HOME_DESCRIPTION =
  'Backend systems and scientific software: molecular machine learning in Rust, physics-informed atomistic models in Python, and production backends in Node.js and Rust.'

export function metaForPath(pathname: string): RouteMeta {
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname

  if (path === '/') {
    return { path: '/', title: HOME_TITLE, description: HOME_DESCRIPTION }
  }
  if (path === '/cv') {
    return {
      path: '/cv',
      title: `CV — ${site.name}`,
      description: `Résumé of ${site.name}: ${site.role}, ${site.location}.`,
    }
  }

  const match = path.match(/^\/projects\/([^/]+)$/)
  if (match) {
    const project = projects.find((p) => p.slug === match[1])
    if (project) {
      return {
        path: `/projects/${project.slug}`,
        title: `${project.title} — ${project.category} · ${site.name}`,
        description: project.description,
      }
    }
  }

  return {
    path,
    title: `Page not found — ${site.name}`,
    description: 'That page does not exist.',
    noindex: true,
  }
}

export function indexableRoutes(): RouteMeta[] {
  return [
    metaForPath('/'),
    metaForPath('/cv'),
    ...projects.map((p) => metaForPath(`/projects/${p.slug}`)),
  ]
}
