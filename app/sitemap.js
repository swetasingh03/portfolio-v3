import { featured } from './content'
import { site } from './seo'

export default function sitemap() {
  const lastModified = new Date()
  return [
    { url: site, lastModified, images: [`${site}/sweta-portrait.webp`] },
    ...featured.filter((p) => p.demo).map((p) => ({ url: p.url, lastModified, images: [`${site}${p.image}`] }))
  ]
}
