import '@fontsource-variable/schibsted-grotesk/wght.css'
import './privacy.css'
import { PrivacyDesk } from './PrivacyDesk'

const title = 'Privacy Desk, a DPDP request and consent manager | Demo by Sweta Singh'
const description = 'Handle data requests, consent and breach deadlines under India’s DPDP rules. A demo project by software developer Sweta Singh.'
export const metadata = { title, description, alternates: { canonical: '/demo/privacy-desk' }, openGraph: { title, description, url: '/demo/privacy-desk' } }

export default function Page() { return <PrivacyDesk /> }
