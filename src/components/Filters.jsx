import './Filters.css'

function Filters({
  decades,
  genres,
  decade,
  genre,
  hideWatched,
  onDecadeChange,
  onGenreChange,
  onHideWatchedChange,
  resultCount,
}) {
  return (
    <div className="filters">
      <label className="filters__field">
        <span>Década</span>
        <select value={decade} onChange={(e) => onDecadeChange(e.target.value)}>
          <option value="todas">Todas</option>
          {decades.map((d) => (
            <option key={d} value={d}>
              {d}s
            </option>
          ))}
        </select>
      </label>

      <label className="filters__field">
        <span>Gênero</span>
        <select value={genre} onChange={(e) => onGenreChange(e.target.value)}>
          <option value="todos">Todos</option>
          {genres.map((g) => (
            <option key={g} value={g}>
              {g}
            </option>
          ))}
        </select>
      </label>

      <label className="filters__toggle">
        <input
          type="checkbox"
          checked={hideWatched}
          onChange={(e) => onHideWatchedChange(e.target.checked)}
        />
        Ocultar já assistidos
      </label>

      <span className="filters__count">
        {resultCount} {resultCount === 1 ? 'filme' : 'filmes'} na roleta
      </span>
    </div>
  )
}

export default Filters
