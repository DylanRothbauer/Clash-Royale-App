function PlayerBadges({ badges = [] }) {
  if (!badges.length) return null;

  return (
    <div className="badges-section">
      <h2>Badges</h2>
      <div className="badges-grid">
        {badges.map((badge) => (
          <div key={badge.name} className="badge-card">
            <img
              className="badge-icon"
              src={badge.iconUrls?.large}
              alt={badge.name}
            />
            <div className="badge-details">
              <div className="badge-name">{badge.name}</div>
              <div className="badge-level">Level {badge.level}</div>
              <div className="badge-progress">
                {badge.progress}/{badge.target} progress
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default PlayerBadges;
