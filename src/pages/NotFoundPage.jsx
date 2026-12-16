import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <div className="container-x grid min-h-[70vh] place-items-center pt-28 text-center">
      <div>
        <p className="font-serif text-8xl font-bold text-gold">404</p>
        <h1 className="heading-lg mt-2">This page took a vacation</h1>
        <p className="mt-3 text-charcoal-500">The page you&apos;re looking for doesn&apos;t exist.</p>
        <Link to="/" className="btn-primary mt-8">Back to home</Link>
      </div>
    </div>
  )
}
