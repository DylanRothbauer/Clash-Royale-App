import CardTile from './CardTile';

function PlayerCards({ title, cards = [], onCardClick, getRarityColor }) {
  if (!cards.length) return null;

  return (
    <div className="cards-section">
      <h2>{title}</h2>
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
    </div>
  );
}

export default PlayerCards;
