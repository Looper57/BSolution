import { LawFirmValuationPage } from '@/components/law-firm-valuation-page'
import { lawFirmValuationMetadata } from '@/lib/law-firm-valuation'
import { valuationCopy } from '@/lib/law-firm-valuation-copy'

export const metadata = lawFirmValuationMetadata('en', valuationCopy.en.meta)
export default function Page() { return <LawFirmValuationPage locale="en" /> }
