import { DachEmployerRoute } from '@/components/dach-employer-route'
import { dachMetadata } from '@/lib/dach-employers'

export const metadata = dachMetadata('hire-in-house-counsel-austria', 'en')
export default function Page() { return <DachEmployerRoute slug="hire-in-house-counsel-austria" locale="en" /> }
