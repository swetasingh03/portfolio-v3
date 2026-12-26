import { email, featured, github, linkedin, phone } from './content'
import { services } from './services'
import { skillGroups } from './skills'

export const site = 'https://swetasingh.vercel.app'
export const title = 'Sweta Singh | Freelance Software Developer: Web, App, SaaS, CRM'
export const description =
  'Hire Sweta Singh, a freelance software developer in India with 4.5+ years of experience. Web apps, mobile apps, SaaS, CRM, e-commerce and dashboards.'

// Tells search engines who this page is about and what she offers.
export const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'WebSite', '@id': `${site}/#website`, url: site, name: 'Sweta Singh', inLanguage: 'en', publisher: { '@id': `${site}/#person` } },
    { '@type': 'ProfilePage', '@id': `${site}/#page`, url: site, name: title, description, isPartOf: { '@id': `${site}/#website` }, mainEntity: { '@id': `${site}/#person` } },
    {
      '@type': 'Person', '@id': `${site}/#person`, name: 'Sweta Singh', url: site, image: `${site}/sweta-portrait.webp`, email: `mailto:${email}`,
      telephone: phone.replaceAll(' ', ''), jobTitle: 'Freelance Software Developer', description,
      address: { '@type': 'PostalAddress', addressLocality: 'Noida', addressRegion: 'Uttar Pradesh', addressCountry: 'IN' },
      worksFor: { '@type': 'Organization', name: 'Isynbus Technologies' },
      alumniOf: { '@type': 'CollegeOrUniversity', name: 'Delhi University' },
      knowsLanguage: ['en', 'hi'],
      knowsAbout: ['Software development', 'Web application development', 'Mobile app development', 'SaaS development', 'CRM development', 'Full-stack development', ...skillGroups.flatMap((g) => g.items)],
      sameAs: [linkedin, github],
      makesOffer: services.map((s) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.name, description: s.text } }))
    },
    { '@type': 'ItemList', name: 'Projects by Sweta Singh', itemListElement: featured.map((p, i) => ({ '@type': 'ListItem', position: i + 1, item: { '@type': 'CreativeWork', name: p.name, description: `${p.kind}. ${p.text}`, url: p.url } })) }
  ]
}
