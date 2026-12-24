import { baseUrl } from 'app/site'

export const dynamic = 'force-static'

export default function sitemap() {
  return [{ url: `${baseUrl}/` }]
}
