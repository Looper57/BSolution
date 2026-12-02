import { PragueOpportunityPage } from '@/components/prague-opportunity'
import { opportunityMetadata } from '@/lib/prague-law-firm-opportunity'

export const metadata = opportunityMetadata('cs')
export default function Page() { return <PragueOpportunityPage locale="cs" /> }
