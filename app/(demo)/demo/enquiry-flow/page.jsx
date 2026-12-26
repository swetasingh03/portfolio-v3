import '@fontsource-variable/instrument-sans/wdth.css'
import './flow.css'
import { EnquiryFlow } from './EnquiryFlow'

const title = 'Enquiry Flow, workflow automation for customer enquiries | Demo by Sweta Singh'
const description = 'Reads each enquiry, picks a teammate, saves the lead, writes a reply and sets a reminder. A demo project by software developer Sweta Singh.'
export const metadata = { title, description, alternates: { canonical: '/demo/enquiry-flow' }, openGraph: { title, description, url: '/demo/enquiry-flow' } }

export default function Page() { return <EnquiryFlow /> }
