import '@fontsource-variable/anek-devanagari/wdth.css'
import './baaki.css'
import { Baaki } from './Baaki'

const title = 'Baaki, a payment recovery app | Demo by Sweta Singh'
const description = 'Track late invoices, work out MSME interest under the 45-day rule, and send the right reminder. A demo project by software developer Sweta Singh.'
export const metadata = { title, description, alternates: { canonical: '/demo/payment-recovery' }, openGraph: { title, description, url: '/demo/payment-recovery' } }

export default function Page() { return <Baaki /> }
