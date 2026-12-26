import { site } from './seo'

export default function sitemap() {
  return [{ url: site, lastModified: new Date(), images: [`${site}/sweta-portrait.webp`] }]
}
