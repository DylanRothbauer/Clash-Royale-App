import CardTile from './CardTile';

function PlayerCurrentDeck({ deckCards = [], supportCards = [], onCardClick, getRarityColor }) {
  if (!deckCards.length && !supportCards.length) return null;

  return (
    <div className="current-deck-section">
      <h2>Current Deck</h2>
      {deckCards.length > 0 && (
        <div className="card-grid">
          {deckCards.map((card) => (
            <CardTile
              key={card.name}
              card={card}
              onClick={onCardClick}
              getRarityColor={getRarityColor}
            />
          ))}
        </div>
      )}

      {supportCards.length > 0 && (
        <div className="support-cards-subsection">
          <h3>Support Cards</h3>
          <div className="card-grid">
            {supportCards.map((card) => (
              <CardTile
                key={card.name}
                card={card}
                onClick={onCardClick}
                getRarityColor={getRarityColor}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default PlayerCurrentDeck;
