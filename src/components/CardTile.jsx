function CardTile({ card, onClick, getRarityColor }) {
  if (!card) return null;

  return (
    <div
      className="card"
      onClick={() => onClick?.(card)}
      style={{ cursor: onClick ? 'pointer' : 'default' }}
    >
      <img
        className="card-img"
        src={card.iconUrls?.medium}
        alt={card.name}
      />
      <div className="card-info">
        <div className="card-name">{card.name}</div>
        {card.level != null && <div className="card-level">Level {card.level}</div>}
        {card.starLevel != null && <div className="card-star-level">Star Level {card.starLevel}</div>}
        {card.elixirCost != null && <div className="card-star-level">Elixir Cost {card.elixirCost}</div>}
        {card.rarity && (
          <div className="rarity-badge" style={{ backgroundColor: getRarityColor?.(card.rarity) }}>
            {card.rarity}
          </div>
        )}
      </div>
    </div>
  );
}

export default CardTile;
