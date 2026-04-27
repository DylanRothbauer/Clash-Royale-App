function PlayerBasicStats({ player }) {
  const bestRanked = player.bestPathOfLegendSeasonResult;
  const currentRanked = player.currentPathOfLegendSeasonResult;

  return (
    <div className="basic-stats-section">
      <h2>Basic Stats</h2>
      <div className="basic-stats-grid">
        <div className="stat-item">Level: {player.expLevel}</div>
        <div className="stat-item">Trophies: {player.trophies}</div>
        <div className="stat-item">Best Trophies: {player.bestTrophies}</div>
        <div className="stat-item">Wins: {player.wins}</div>
        <div className="stat-item">Losses: {player.losses}</div>
        <div className="stat-item">Battles: {player.battleCount}</div>
        <div className="stat-item">Role: {player.role}</div>
        <div className="stat-item">Clan: {player.clan ? player.clan.name : 'No clan'}</div>
        <div className="stat-item">Star Points: {player.starPoints}</div>
        <div className="stat-item">Exp Points: {player.expPoints}</div>
        <div className="stat-item">Total Exp Points: {player.totalExpPoints}</div>
        <div className="stat-item">Old Ladder Best: {player.legacyTrophyRoadHighScore}</div>
        <div className="stat-item">Current Ranked: {currentRanked ? currentRanked.trophies : 'N/A'}</div>
        <div className="stat-item">
          Best Ranked: {bestRanked ? bestRanked.trophies : 'N/A'}
          {bestRanked?.rank ? ` - #${bestRanked.rank}` : ''}
        </div>
      </div>
    </div>
  );
}

export default PlayerBasicStats;
