import { useEffect, useMemo, useState } from 'react'
import movies from './data/movies.json'
import Roulette from './components/Roulette.jsx'
import MovieCard from './components/MovieCard.jsx'
import Filters from './components/Filters.jsx'
import './App.css'

const WATCHED_KEY = 'roleta-oscar-watched'

function loadWatched() {
  try {
    const raw = localStorage.getItem(WATCHED_KEY)
    return raw ? new Set(JSON.parse(raw)) : new Set()
  } catch {
    return new Set()
  }
}

function App() {
  const [decade, setDecade] = useState('todas')
  const [genre, setGenre] = useState('todos')
  const [hideWatched, setHideWatched] = useState(false)
  const [watched, setWatched] = useState(loadWatched)
  const [spinToken, setSpinToken] = useState(0)
  const [isSpinning, setIsSpinning] = useState(false)
  const [result, setResult] = useState(null)

  useEffect(() => {
    localStorage.setItem(WATCHED_KEY, JSON.stringify([...watched]))
  }, [watched])

  const decades = useMemo(
    () => [...new Set(movies.map((m) => Math.floor(m.year / 10) * 10))].sort((a, b) => a - b),
    [],
  )

  const genres = useMemo(
    () => [...new Set(movies.flatMap((m) => m.genre))].sort((a, b) => a.localeCompare(b, 'pt-BR')),
    [],
  )

  const filteredMovies = useMemo(() => {
    return movies.filter((m) => {
      if (decade !== 'todas' && Math.floor(m.year / 10) * 10 !== Number(decade)) return false
      if (genre !== 'todos' && !m.genre.includes(genre)) return false
      if (hideWatched && watched.has(m.id)) return false
      return true
    })
  }, [decade, genre, hideWatched, watched])

  function handleSpin() {
    if (isSpinning || !filteredMovies.length) return
    setResult(null)
    setIsSpinning(true)
    setSpinToken((t) => t + 1)
  }

  function handleResult(movie) {
    setResult(movie)
    setIsSpinning(false)
  }

  function toggleWatched(id) {
    setWatched((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  return (
    <div className="app">
      <header className="app__header">
        <p className="app__eyebrow">Cinema · Academia de Artes e Ciências</p>
        <h1 className="app__title">A Roleta do Oscar</h1>
        <p className="app__subtitle">
          Gire e descubra qual vencedor de Melhor Filme você vai assistir hoje.
        </p>
      </header>

      <Filters
        decades={decades}
        genres={genres}
        decade={decade}
        genre={genre}
        hideWatched={hideWatched}
        onDecadeChange={setDecade}
        onGenreChange={setGenre}
        onHideWatchedChange={setHideWatched}
        resultCount={filteredMovies.length}
      />

      <section className="app__wheel-section">
        <Roulette pool={filteredMovies} spinToken={spinToken} onResult={handleResult} />
        <button
          type="button"
          className="btn btn--primary app__spin-btn"
          onClick={handleSpin}
          disabled={isSpinning || !filteredMovies.length}
        >
          {isSpinning ? 'Girando…' : 'Girar roleta'}
        </button>
      </section>

      {result && (
        <section className="app__result">
          <MovieCard
            movie={result}
            watched={watched.has(result.id)}
            onToggleWatched={toggleWatched}
            onSpinAgain={handleSpin}
          />
        </section>
      )}

      <footer className="app__footer">
        <p>
          Projeto pessoal e sem fins lucrativos. Disponibilidade de streaming é aproximada —
          confira sempre no JustWatch antes de assistir.
        </p>
      </footer>
    </div>
  )
}

export default App
