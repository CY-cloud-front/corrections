import { useEffect, useState } from 'react'
import './Header.css'

export default function Header({ path, selectionCount, selectionSize }) {
  // null until the first click: the page can follow the system setting
  const [theme, setTheme] = useState(null)

  // The theme is a data-theme attribute on <html>: the CSS does the rest
  useEffect(() => {
    if (theme) document.documentElement.dataset.theme = theme
  }, [theme])

  // Before the first click, the current theme is the system one
  const isDark = theme ? theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches

  return (
    <header className="site-header">
      <a className="site-header__logo" href="#/">
        Bobine
      </a>
      <nav className="site-header__nav" aria-label="Navigation principale">
        <ul className="site-header__links">
          <li>
            <a className="site-header__link" href="#/" aria-current={path === '/' ? 'page' : undefined}>
              Films
            </a>
          </li>
          <li>
            <a
              className="site-header__link"
              href="#/selection"
              aria-current={path === '/selection' ? 'page' : undefined}
            >
              Ma sélection
              <span className="site-header__count">
                {selectionCount}/{selectionSize}
              </span>
            </a>
          </li>
        </ul>
      </nav>
      <button
        type="button"
        className="theme-toggle"
        aria-pressed={isDark}
        onClick={() => setTheme(isDark ? 'light' : 'dark')}
      >
        Mode sombre
      </button>
    </header>
  )
}
