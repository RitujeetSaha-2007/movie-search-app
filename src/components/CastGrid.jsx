export function CastGrid({ cast }) {
  if (!cast || cast.length === 0) {
    return (
      <p className="tab-empty-text">
        Cast information is not available for this title.
      </p>
    )
  }

  return (
    <div className="cast-grid">
      {cast.map((member) => (
        <div key={member.id} className="cast-card">
          {member.photo ? (
            <img
              src={member.photo}
              alt={member.actorName}
              className="cast-photo"
              loading="lazy"
            />
          ) : (
            <div className="cast-photo-fallback" aria-hidden="true">
              {member.actorName.charAt(0)}
            </div>
          )}
          <div className="cast-info">
            <strong className="cast-actor">{member.actorName}</strong>
            <span className="cast-character">as {member.characterName}</span>
          </div>
        </div>
      ))}
    </div>
  )
}
