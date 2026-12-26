import '@fontsource-variable/mona-sans/wdth.css'
import '../globals.css'
import { description, site, structuredData, title } from '../seo'

export const metadata = {
  metadataBase: new URL(site),
  title,
  description,
  applicationName: 'Sweta Singh',
  authors: [{ name: 'Sweta Singh', url: site }],
  creator: 'Sweta Singh',
  alternates: { canonical: '/' },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 } },
  openGraph: { title, description, url: '/', siteName: 'Sweta Singh', locale: 'en_IN', type: 'profile', firstName: 'Sweta', lastName: 'Singh' },
  twitter: { card: 'summary_large_image', title, description }
}
export const viewport = { themeColor: '#f4f3f6' }

export default function Layout({ children }) {
  return (
    <html lang="en">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }} />
        {children}
      </body>
    </html>
  )
}
