import { useEffect, useState } from 'react'
import films from './data/films.json'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import ListPage from './pages/ListPage.jsx'
import FilmPage from './pages/FilmPage.jsx'
import SelectionPage from './pages/SelectionPage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'

const SELECTION_SIZE = 6

// Minimal hash router: #/, #/film/12, #/selection
function useHashPath() {
  const read = () => window.location.hash.slice(1) || '/'
  const [path, setPath] = useState(read)
  useEffect(() => {
    const onChange = () => {
      setPath(read())
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])
  return path
}

export default function App() {
  const path = useHashPath()
  const [selection, setSelection] = useState([3, 11, 13, 9])

  const addToSelection = (id) =>
    setSelection((selection) =>
      selection.includes(id) || selection.length >= SELECTION_SIZE ? selection : [...selection, id],
    )
  const removeFromSelection = (id) =>
    setSelection((selection) => selection.filter((selectedId) => selectedId !== id))

  let page
  const match = path.match(/^\/film\/(\d+)$/)
  if (path === '/') {
    page = <ListPage films={films} />
  } else if (path === '/selection') {
    page = (
      <SelectionPage
        films={selection.map((id) => films[id - 1])}
        size={SELECTION_SIZE}
        onRemove={removeFromSelection}
      />
    )
  } else if (match && films[match[1] - 1]) {
    const id = Number(match[1])
    page = (
      <FilmPage
        film={films[id - 1]}
        previous={films[id - 2]}
        next={films[id]}
        selected={selection.includes(id)}
        selectionFull={selection.length >= SELECTION_SIZE}
        onAdd={() => addToSelection(id)}
        onRemove={() => removeFromSelection(id)}
      />
    )
  } else {
    page = <NotFoundPage />
  }

  return (
    <>
      <Header path={path} selectionCount={selection.length} selectionSize={SELECTION_SIZE} />
      <main className="main">{page}</main>
      <Footer />
    </>
  )
}
