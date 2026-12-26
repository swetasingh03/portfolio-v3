import '@fontsource-variable/mona-sans/wdth.css'
import './globals.css'

const title = 'Sweta Singh, full-stack developer'
const description =
  'Full-stack developer in Noida, India. MERN stack developer with 4.5+ years of experience in React, Next.js, Node.js, MongoDB and MySQL.'

export const metadata = { title, description, openGraph: { title, description, type: 'website' }, twitter: { card: 'summary_large_image' } }
export const viewport = { themeColor: '#f4f3f6' }

export default function Layout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
