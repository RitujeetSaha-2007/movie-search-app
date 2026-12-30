import { useMemo, useState } from 'react'

export function EpisodeGuide({ episodes }) {
  const seasons = useMemo(() => {
    const set = new Set(episodes.map((ep) => ep.season))
    return Array.from(set).sort((a, b) => a - b)
  }, [episodes])

  const [selectedSeason, setSelectedSeason] = useState(null)
  const activeSeason =
    selectedSeason && seasons.includes(selectedSeason)
      ? selectedSeason
      : seasons[0] || 1

  const seasonEpisodes = useMemo(
    () => episodes.filter((ep) => ep.season === activeSeason),
    [episodes, activeSeason],
  )

  if (!episodes || episodes.length === 0) {
    return (
      <p className="tab-empty-text">
        No episode guide available for this title.
      </p>
    )
  }

  return (
    <div className="episode-guide">
      <div
        className="quick-chips season-tabs"
        role="group"
        aria-label="Select season"
      >
        {seasons.map((season) => (
          <button
            key={season}
            type="button"
            className={`quick-chip ${activeSeason === season ? 'is-active' : ''}`}
            onClick={() => setSelectedSeason(season)}
          >
            Season {season}
          </button>
        ))}
      </div>

      <div className="episode-list">
        {seasonEpisodes.map((ep) => (
          <div key={ep.id} className="episode-row">
            <span className="episode-num">
              S{String(ep.season).padStart(2, '0')}E
              {String(ep.number).padStart(2, '0')}
            </span>
            <strong className="episode-name">{ep.name}</strong>
            <span className="episode-meta">
              {ep.airdate || 'TBA'}
              {ep.runtime ? ` • ${ep.runtime}` : ''}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
