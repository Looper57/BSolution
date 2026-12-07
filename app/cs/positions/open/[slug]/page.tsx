import type { Metadata } from 'next'
import { LivePositionPage, livePositionMetadata } from '@/lib/live-position-page'

// Keep expiry checks at request time without forcing every feed read
// past the shared data cache (as force-dynamic would).
export const revalidate = 0

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  return livePositionMetadata('cs', (await params).slug)
}

export default async function OpenPositionPage({ params }: { params: Promise<{ slug: string }> }) {
  return <LivePositionPage locale="cs" slug={(await params).slug} />
}
