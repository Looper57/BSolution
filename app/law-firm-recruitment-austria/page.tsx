import { DachEmployerRoute } from '@/components/dach-employer-route'
import { dachMetadata } from '@/lib/dach-employers'

export const metadata = dachMetadata('law-firm-recruitment-austria', 'en')
export default function Page() { return <DachEmployerRoute slug="law-firm-recruitment-austria" locale="en" /> }
