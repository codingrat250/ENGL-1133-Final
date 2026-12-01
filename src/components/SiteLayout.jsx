import { useState } from 'react'

const pages = [
  { id: 'home', label: 'Home', href: '/' },
  { id: 'issue', label: 'The Issue', href: '/issue/' },
  { id: 'research', label: 'Research', href: '/research/' },
  { id: 'solution', label: 'The Solution', href: '/solution/' },
]

function SiteLayout({ children, currentPage }) {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className="page">
      <header className="site-header">
        <a className="site-name" href="/">
          Noise Pollution at School
        </a>
        <button
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="site-navigation"
          className={`menu-toggle${menuOpen ? ' is-open' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          type="button"
        >
          <span />
          <span />
          <span />
        </button>
        <nav
          aria-label="Main navigation"
          className={`site-navigation${menuOpen ? ' is-open' : ''}`}
          id="site-navigation"
        >
          {pages.map((page) => (
            <a
              aria-current={currentPage === page.id ? 'page' : undefined}
              href={page.href}
              key={page.id}
              onClick={() => setMenuOpen(false)}
            >
              {page.label}
            </a>
          ))}
          <a href="/#sources" onClick={() => setMenuOpen(false)}>
            Sources
          </a>
        </nav>
      </header>

      <nav className="topic-tabs" aria-label="Project topics">
        {pages.slice(1).map((page) => (
          <a
            aria-current={currentPage === page.id ? 'page' : undefined}
            className={currentPage === page.id ? 'active' : ''}
            href={page.href}
            key={page.id}
          >
            {page.label}
          </a>
        ))}
      </nav>

      <main id="top">{children}</main>

      <footer className="site-footer">
        <a href="/">Noise Pollution at School</a>
      </footer>
    </div>
  )
}

export default SiteLayout
