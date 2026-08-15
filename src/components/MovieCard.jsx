import './MovieCard.css'

// enquanto não há pôsteres reais curados, essas URLs geradas (placehold.co)
// servem só de rascunho e ficam feias na tela — trocamos por um selo próprio
const hasRealPoster = (poster) => Boolean(poster) && !poster.includes('placehold.co')

function PosterEmblem({ year }) {
  const dots = Array.from({ length: 10 })
  return (
    <div className="ticket__poster-emblem" aria-hidden="true">
      <svg className="ticket__poster-reel" viewBox="0 0 100 100">
        <circle cx="50" cy="50" r="44" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="50" cy="50" r="16" fill="none" stroke="currentColor" strokeWidth="1.5" />
        {dots.map((_, i) => {
          const angle = (i * 360) / dots.length
          const rad = (angle * Math.PI) / 180
          return (
            <circle
              key={i}
              cx={50 + 30 * Math.cos(rad)}
              cy={50 + 30 * Math.sin(rad)}
              r="3.4"
              fill="currentColor"
            />
          )
        })}
      </svg>
      <span className="ticket__poster-year">{year}</span>
      <span className="ticket__poster-label">Pôster indisponível</span>
    </div>
  )
}

function MovieCard({ movie, watched, onToggleWatched, onSpinAgain }) {
  return (
    <div className="ticket">
      <div className="ticket__poster">
        {hasRealPoster(movie.poster) ? (
          <img src={movie.poster} alt={`Pôster de ${movie.title}`} />
        ) : (
          <PosterEmblem year={movie.year} />
        )}
      </div>

      <div className="ticket__stub" aria-hidden="true">
        <span>OSCAR</span>
        <span>OSCAR</span>
        <span>OSCAR</span>
        <span>OSCAR</span>
        <span>OSCAR</span>
      </div>

      <div className="ticket__details">
        <p className="ticket__eyebrow">
          {movie.category} · Vencedor {movie.year}
        </p>
        <h2 className="ticket__title">{movie.title}</h2>
        {movie.originalTitle && movie.originalTitle !== movie.title && (
          <p className="ticket__original">{movie.originalTitle}</p>
        )}
        <p className="ticket__genres">{movie.genre.join(' · ')}</p>
        <p className="ticket__synopsis">{movie.synopsis}</p>

        <div className="ticket__watch">
          <p className="ticket__watch-label">Onde assistir</p>
          <div className="ticket__watch-links">
            {movie.streaming.map((s) => (
              <a
                key={s.provider}
                href={s.url}
                target="_blank"
                rel="noreferrer"
                className="ticket__watch-link"
              >
                {s.provider}
              </a>
            ))}
            <a
              href={movie.watchSearchUrl}
              target="_blank"
              rel="noreferrer"
              className="ticket__watch-link ticket__watch-link--justwatch"
            >
              Buscar no JustWatch
            </a>
          </div>
        </div>

        <div className="ticket__actions">
          <label className="ticket__watched">
            <input
              type="checkbox"
              checked={watched}
              onChange={() => onToggleWatched(movie.id)}
            />
            Já assisti
          </label>
          <button type="button" className="btn btn--ghost" onClick={onSpinAgain}>
            Girar de novo
          </button>
        </div>
      </div>
    </div>
  )
}

export default MovieCard
