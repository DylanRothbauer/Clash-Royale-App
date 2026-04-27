import CardTile from './CardTile';

function PlayerFavoriteCard({ card, onCardClick, getRarityColor }) {
  return (
    <div className="favorite-card-section">
      <h2>Current Favorite Card</h2>
      {card ? (
        <CardTile
          card={card}
          onClick={onCardClick}
          getRarityColor={getRarityColor}
        />
      ) : (
        <p>No favorite card selected.</p>
      )}
    </div>
  );
}

export default PlayerFavoriteCard;
