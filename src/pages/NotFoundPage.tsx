import { Link } from 'react-router-dom'

function NotFoundPage() {
  return (
    <section className="not-found" aria-labelledby="not-found-title">
      <h1 id="not-found-title">Page not found</h1>
      <p className="text-secondary">The page you were looking for does not exist.</p>
      <Link to="/library" className="btn btn-primary not-found-link">
        Return to library
      </Link>
    </section>
  )
}

export default NotFoundPage
