import { DachEmployerPage } from '@/components/dach-employer-page'
import { dachStructuredData, type DachSlug, type DachLocale } from '@/lib/dach-employers'
import { serializeJsonLd } from '@/lib/structured-data'

export function DachEmployerRoute({ slug, locale }: { slug: DachSlug; locale: DachLocale }) {
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(dachStructuredData(slug, locale)) }} />
    <DachEmployerPage slug={slug} locale={locale} />
  </>
}
