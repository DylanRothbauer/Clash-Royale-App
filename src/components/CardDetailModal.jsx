const RARITY_COLORS = {
  Common: '#9e9e9e',
  Rare: '#42a5f5',
  Epic: '#ab47bc',
  Legendary: '#ffa726',
  Champion: '#ef5350',
};

function CardDetailModal({ card, onClose }) {
  if (!card) return null;

  const iconUrls = card.iconUrls ?? {};

  return (
    <div className="modal" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <h2>{card.name}</h2>

        <div className="modal-images">
          {iconUrls.medium && (
            <div className="modal-image-block">
              <img src={iconUrls.medium} alt="Card" />
              <span>Card</span>
            </div>
          )}
          {iconUrls.heroMedium && (
            <div className="modal-image-block">
              <img src={iconUrls.heroMedium} alt="Hero" />
              <span>Hero</span>
            </div>
          )}
          {iconUrls.evolutionMedium && (
            <div className="modal-image-block">
              <img src={iconUrls.evolutionMedium} alt="Evolution" />
              <span>Evolution</span>
            </div>
          )}
        </div>

        <p>
          <strong>Rarity:</strong>{' '}
          <span style={{ color: RARITY_COLORS[card.rarity] }}>{card.rarity}</span>
        </p>
        <p><strong>Elixir Cost:</strong> {card.elixirCost ?? 'N/A'}</p>
        <p><strong>Max Level:</strong> {card.maxLevel ?? 'N/A'}</p>
        <p><strong>Max Evolution Level:</strong> {card.maxEvolutionLevel ?? 'N/A'}</p>

        <button className="btn btn-close" onClick={onClose}>Close</button>
      </div>
    </div>
  );
}

export default CardDetailModal;
