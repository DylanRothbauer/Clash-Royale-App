import CardTile from './CardTile';

function PlayerCards({ title, cards = [], onCardClick, getRarityColor }) {
  if (!cards.length) return null;

  return (
    <div className="cards-section">
      <details className="dropdown-details">
        <summary className="section-summary">
          {title}
          <span className="summary-count">{cards.length}</span>
        </summary>
        <div className="card-grid">
          {cards.map((card) => (
            <CardTile
              key={card.name}
              card={card}
              onClick={onCardClick}
              getRarityColor={getRarityColor}
            />
          ))}
        </div>
      </details>
    </div>
  );
}

export default PlayerCards;
