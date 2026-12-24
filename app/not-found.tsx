import Link from 'next/link'

export const metadata = { title: 'Page not found' }

export default function NotFound() {
  return (
    <section className="intro">
      <h1>Page not found</h1>
      <p className="lead">
        There is nothing at this address. <Link href="/">Go to the home page</Link>.
      </p>
    </section>
  )
}
