import { useState } from 'react'

function LayeredPagesIllustration() {
  return (
    <svg
      viewBox="0 0 160 118"
      width="160"
      height="118"
      className="empty-state-visual"
      aria-hidden="true"
      focusable="false"
    >
      <rect x="26" y="22" width="86" height="62" rx="9" className="page-shape page-back" />
      <rect x="38" y="30" width="86" height="62" rx="9" className="page-shape page-mid" />
      <rect x="50" y="38" width="86" height="62" rx="9" className="page-shape page-front" />
      <line x1="62" y1="53" x2="122" y2="53" className="page-line" />
      <line x1="62" y1="64" x2="118" y2="64" className="page-line" />
      <line x1="62" y1="75" x2="110" y2="75" className="page-line" />
    </svg>
  )
}

function LibraryPage() {
  const [showMessage, setShowMessage] = useState(false)

  const handleCreateBookClick = () => {
    setShowMessage(true)
  }

  return (
    <>
      <header className="page-header">
        <p className="page-eyebrow">WORKSPACE</p>
        <h1>Library</h1>
        <p className="text-secondary">
          Organise your notes, summaries, and study material into books.
        </p>
      </header>

      <section className="empty-state-surface" aria-labelledby="library-empty-title">
        <LayeredPagesIllustration />
        <h2 id="library-empty-title" className="empty-state-title">
          Your library is empty
        </h2>
        <p className="empty-state-description text-secondary">
          Create a book for a course, subject, project, or anything else you want to learn.
        </p>

        <div className="empty-state-actions">
          <button type="button" className="btn btn-primary" onClick={handleCreateBookClick}>
            Create book
          </button>
        </div>

        {showMessage ? (
          <p className="inline-notice" role="status" aria-live="polite">
            Book creation will be added in the next PR.
          </p>
        ) : null}
      </section>
    </>
  )
}

export default LibraryPage
