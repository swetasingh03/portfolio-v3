import './demo.css'
import { site } from '../seo'

export const metadata = { metadataBase: new URL(site), authors: [{ name: 'Sweta Singh', url: site }], creator: 'Sweta Singh' }

export default function Layout({ children }) {
  return <html lang="en"><body>{children}</body></html>
}
