import CardTile from './CardTile';

function PlayerCurrentDeck({ deckCards = [], supportCards = [], onCardClick, getRarityColor }) {
  const allCards = [...deckCards, ...supportCards];

  if (!allCards.length) return null;

  return (
    <div className="current-deck-section">
      <h2>Current Deck</h2>
      <div className="card-grid">
        {allCards.map((card) => (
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

export default PlayerCurrentDeck;
