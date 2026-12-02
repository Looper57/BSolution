import { test, expect } from '@playwright/test'
import { dachSlugs, dachHref } from '../../lib/dach-employers'

test('localized core titles name the brand once and employer snippets remain concise', async ({ request }) => {
  for (const path of ['/de/about','/de/contact','/cs/contact','/pl/contact']) {
    const response=await request.get(path)
    expect(response.status()).toBe(200)
    const html=await response.text()
    const title=html.match(/<title>([\s\S]*?)<\/title>/)?.[1]??''
    expect(title.match(/B Solution/g)).toHaveLength(1)
    expect(html).toContain(`href="https://www.bsolution.eu${path}"`)
  }
  for (const path of ['/prague-law-firm-opportunity', '/cs/prague-law-firm-opportunity']) {
    const html = await (await request.get(path)).text()
    const description = html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? ''
    expect(description.length).toBeGreaterThan(50)
    expect(description.length).toBeLessThanOrEqual(160)
  }
  for (const slug of dachSlugs) for (const locale of ['en','de'] as const) {
    const response=await request.get(dachHref(slug,locale))
    expect(response.status()).toBe(200)
    const html=await response.text()
    const description=html.match(/<meta name="description" content="([^"]*)"/)?.[1]??''
    expect(description.length).toBeGreaterThan(50)
    expect(description.length).toBeLessThanOrEqual(155)
  }
})

test('shared professional service includes its verified address and listings identify their actual type', async ({ request, page }) => {
  const home=await (await request.get('/')).text()
  const scripts=[...home.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].flatMap(match=>{const data=JSON.parse(match[1]);return data['@graph']??[data]})
  const service=scripts.find(item=>item['@type']==='ProfessionalService')
  expect(service.address).toMatchObject({ '@type':'PostalAddress',addressCountry:'CZ',addressLocality:'Prague',postalCode:'110 00',streetAddress:'Školská 689/20' })
  for(const path of ['/pl/case-studies','/legal-jobs/hu']) {
    const html=await (await request.get(path)).text()
    expect(html).toContain('"@type":"CollectionPage"')
    expect(html).toContain('"@type":"ItemList"')
  }
  await page.goto('/cs/positions/chief-legal-officer-dubai')
  const related=page.getByRole('region',{name:'Podobné ukázky mandátů',exact:true})
  await expect(related.getByRole('link')).toHaveCount(2)
  await related.getByRole('link').first().click()
  await expect(page).toHaveURL(/\/cs\/positions\/[^/]+$/)
  await expect(page.getByRole('heading',{level:1})).toBeVisible()
})


test('changed role pages and the real case study expose stable source revision dates', async ({ request }) => {
  for (const path of ['/de', '/positions', '/cs/positions/general-counsel-prague']) {
    const html = await (await request.get(path)).text()
    expect(html).toContain('name="article:modified_time" content="2026-12-02"')
  }
  const html = await (await request.get('/case-studies/general-counsel-fintech')).text()
  expect(html).toContain('"dateModified":"2026-08-22"')
})
