import { PragueOpportunityPage } from '@/components/prague-opportunity'
import { opportunityMetadata } from '@/lib/prague-law-firm-opportunity'

export const metadata = opportunityMetadata('en')
export default function Page() { return <PragueOpportunityPage locale="en" /> }
