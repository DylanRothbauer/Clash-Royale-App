import { useState, useEffect } from 'react';
import CardDetailModal from '../components/CardDetailModal';

const RARITY_COLORS = {
  Common: '#9e9e9e',
  Rare: '#42a5f5',
  Epic: '#ab47bc',
  Legendary: '#ffa726',
  Champion: '#ef5350',
};

function MyLibrary() {
  const [library, setLibrary] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCard, setSelectedCard] = useState(null);

  useEffect(() => {
    fetch('/api/library')
      .then((r) => r.json())
      .then((data) => {
        setLibrary(data);
        setLoading(false);
      });
  }, []);

  const remove = async (mongoId) => {
    await fetch(`/api/library/${mongoId}`, { method: 'DELETE' });
    setLibrary((prev) => prev.filter((c) => c._id !== mongoId));
  };

  if (loading) return <div className="status">Loading library...</div>;

  return (
    <div className="page">
      <div className="page-header">
        <h1>My Library</h1>
        <p className="count">{library.length} cards saved</p>
      </div>

      {library.length === 0 ? (
        <p className="empty">
          No cards yet. Go to the Card Catalog to add some!
        </p>
      ) : (
        <div className="card-grid">
          {library.map((card) => (
            <div key={card._id} className="card">
              <img
                src={card.iconUrls?.medium ?? card.iconUrl}
                alt={card.name}
                className="card-img"
              />
              <div className="card-info">
                <h3 className="card-name">{card.name}</h3>
                <span
                  className="rarity-badge"
                  style={{ color: RARITY_COLORS[card.rarity] }}
                >
                  {card.rarity}
                </span>
                {card.elixirCost != null && (
                  <span className="elixir">{card.elixirCost}</span>
                )}
              </div>
              <button
                className="btn btn-details"
                onClick={() => setSelectedCard(card)}
              >
                View Details
              </button>
              <button
                className="btn btn-remove"
                onClick={() => remove(card._id)}
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      )}

      <CardDetailModal card={selectedCard} onClose={() => setSelectedCard(null)} />
    </div>
  );
}

export default MyLibrary;
