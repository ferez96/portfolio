import { baseUrl } from 'app/site'

export const dynamic = 'force-static'

export default async function sitemap() {
  return ['/', '/about/'].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date().toISOString().split('T')[0],
  }))
}
