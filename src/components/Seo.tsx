import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { metaForPath, SITE_URL } from '../lib/seo'

function setAttr(selector: string, attr: string, value: string) {
  let el = document.head.querySelector<HTMLElement>(selector)
  if (!el) {
    el = document.createElement(selector.startsWith('link') ? 'link' : 'meta')
    const nameMatch = selector.match(/\[(name|property|rel)="([^"]+)"\]/)
    if (nameMatch) el.setAttribute(nameMatch[1], nameMatch[2])
    document.head.appendChild(el)
  }
  el.setAttribute(attr, value)
}

export default function Seo() {
  const { pathname } = useLocation()

  useEffect(() => {
    const meta = metaForPath(pathname)
    const canonical = `${SITE_URL}${meta.path === '/' ? '/' : meta.path}`
    document.title = meta.title
    setAttr('meta[name="description"]', 'content', meta.description)
    setAttr('meta[property="og:title"]', 'content', meta.title)
    setAttr('meta[property="og:description"]', 'content', meta.description)
    setAttr('meta[property="og:url"]', 'content', canonical)
    setAttr('link[rel="canonical"]', 'href', canonical)

    const existingRobots = document.head.querySelector('meta[name="robots"]')
    if (meta.noindex) {
      setAttr('meta[name="robots"]', 'content', 'noindex')
    } else if (existingRobots) {
      existingRobots.remove()
    }
  }, [pathname])

  return null
}
