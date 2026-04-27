import CardTile from './CardTile';

const formatBattleTime = (battleTime) => {
  const date = new Date(battleTime);
  return Number.isNaN(date.getTime()) ? battleTime : date.toLocaleString();
};

function PlayerBattleLog({ playerTag, battleLog = [], onCardClick, getRarityColor }) {
  if (!battleLog.length) return null;

  const renderPlayerBlock = (player) => (
    <div key={player.tag} className="battle-player-block">
      <div className="battle-player-name">{player.name}</div>
      <div className="battle-player-meta">
        <span>{player.tag}</span>
        {player.clan && <span>{player.clan.name}</span>}
      </div>
      <div className="battle-player-stats">
        <span>Crowns: {player.crowns}</span>
        {player.trophyChange != null && <span>Change: {player.trophyChange}</span>}
        {player.elixirLeaked != null && <span>Elixir leaked: {player.elixirLeaked.toFixed(2)}</span>}
      </div>
      {player.cards?.length > 0 && (
        <div className="battle-card-row">
          {player.cards.map((card) => (
            <CardTile
              key={card.id ?? card.name}
              card={card}
              onClick={onCardClick}
              getRarityColor={getRarityColor}
            />
          ))}
        </div>
      )}
      {player.supportCards?.length > 0 && (
        <div className="battle-support-row">
          {player.supportCards.map((card) => (
            <CardTile
              key={card.id ?? card.name}
              card={card}
              onClick={onCardClick}
              getRarityColor={getRarityColor}
            />
          ))}
        </div>
      )}
    </div>
  );

  return (
    <div className="battle-log-section">
      <h2>Battle Log</h2>
      <div className="battle-log-list">
        {battleLog.map((battle, index) => {
          const teamTags = new Set(battle.team?.map((player) => player.tag));
          const isPlayerOnTeam = teamTags.has(playerTag);
          const yourSide = isPlayerOnTeam ? battle.team : battle.opponent;
          const opponentSide = isPlayerOnTeam ? battle.opponent : battle.team;
          const yourCrowns = yourSide?.reduce((total, player) => total + (player.crowns ?? 0), 0);
          const oppCrowns = opponentSide?.reduce((total, player) => total + (player.crowns ?? 0), 0);
          const result = yourCrowns > oppCrowns ? 'Win' : yourCrowns < oppCrowns ? 'Loss' : 'Draw';

          return (
            <details key={`${battle.battleTime}-${index}`} className="battle-card">
              <summary className="battle-summary">
                <div className="battle-summary-left">
                  <span className="battle-card-type">{battle.type}</span>
                  <span className="battle-card-meta">{battle.arena?.name}</span>
                  <span className="battle-card-meta">{battle.gameMode?.name}</span>
                  <span className="battle-card-meta">{formatBattleTime(battle.battleTime)}</span>
                </div>
                <div className={`battle-result battle-result-${result.toLowerCase()}`}>
                  {result}
                </div>
              </summary>

              <div className="battle-card-body">
                <div className="battle-sides">
                  <div className="battle-side">
                    <div className="battle-side-title">Your Side</div>
                    {yourSide?.map(renderPlayerBlock)}
                  </div>
                  <div className="battle-side">
                    <div className="battle-side-title">Opponent</div>
                    {opponentSide?.map(renderPlayerBlock)}
                  </div>
                </div>
              </div>
            </details>
          );
        })}
      </div>
    </div>
  );
}

export default PlayerBattleLog;
