import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom/server'
import App from './App'
import { indexableRoutes, metaForPath, SITE_URL } from './lib/seo'

export { indexableRoutes, metaForPath, SITE_URL }

/**
 * Render one route to HTML for static prerendering.
 * `pathname` is the route path without the `/portfolio` basename.
 */
export function render(pathname: string): string {
  const location = `/portfolio${pathname === '/' ? '/' : pathname}`
  return renderToString(
    <StaticRouter basename="/portfolio" location={location}>
      <App />
    </StaticRouter>,
  )
}
