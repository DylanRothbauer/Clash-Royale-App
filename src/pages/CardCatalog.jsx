import { useState, useEffect } from 'react';
import CardDetailModal from '../components/CardDetailModal';

const RARITY_COLORS = {
  Common: '#9e9e9e',
  Rare: '#42a5f5',
  Epic: '#ab47bc',
  Legendary: '#ffa726',
  Champion: '#ef5350',
};

function CardCatalog() {
  const [cards, setCards] = useState([]);
  const [search, setSearch] = useState('');
  const [rarity, setRarity] = useState('All');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [userLibrary, setUserLibrary] = useState([]);
  const [selectedCard, setSelectedCard] = useState(null);

  useEffect(() => {
    Promise.all([
      fetch('/api/cards').then((r) => r.json()),
      fetch('/api/library').then((r) => r.json()),
    ])
      .then(([cardsData, libraryData]) => {
        setCards(cardsData.items || []);
        setUserLibrary(libraryData);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  const addToLibrary = async (card) => {
    const res = await fetch('/api/library', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        id: card.id,
        name: card.name,
        rarity: card.rarity,
        elixirCost: card.elixirCost ?? null,
        maxLevel: card.maxLevel ?? null,
        maxEvolutionLevel: card.maxEvolutionLevel ?? null,
        iconUrls: card.iconUrls ?? {},
      }),
    });
    if (res.ok) {
      setUserLibrary((prev) => [...prev, card]);
    }
  };

  const rarities = ['All', ...new Set(cards.map((c) => c.rarity).filter(Boolean))];

  const filtered = cards.filter((c) => {
    const matchesSearch = c.name.toLowerCase().includes(search.toLowerCase());
    const matchesRarity = rarity === 'All' || c.rarity === rarity;
    return matchesSearch && matchesRarity;
  });

  if (loading) return <div className="status">Loading cards...</div>;
  if (error) return <div className="status error">Error: {error}</div>;

  return (
    <div className="page">
      <div className="page-header">
        <h1>Card Catalog</h1>
        <div className="filters">
          <input
            className="search"
            placeholder="Search cards..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <div className="rarity-filters">
            {rarities.map((r) => (
              <button
                key={r}
                className={`rarity-btn ${rarity === r ? 'active' : ''}`}
                onClick={() => setRarity(r)}
              >
                {r}
              </button>
            ))}
          </div>
        </div>
        <p className="count">{filtered.length} cards</p>
      </div>

      <div className="card-grid">
        {filtered.map((card) => {
          const inLibrary = userLibrary.some((c) => c.id === card.id);
          return (
            <div key={card.id} className="card">
              <img
                src={card.iconUrls?.medium}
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
                className={`btn ${inLibrary ? 'btn-added' : 'btn-add'}`}
                onClick={() => !inLibrary && addToLibrary(card)}
                disabled={inLibrary}
              >
                {inLibrary ? 'In Library' : '+ Add'}
              </button>
              <button
                className="btn btn-details"
                onClick={() => setSelectedCard(card)}
              >
                View Details
              </button>
            </div>
          );
        })}
      </div>

      <CardDetailModal card={selectedCard} onClose={() => setSelectedCard(null)} />
    </div>
  );
}

export default CardCatalog;
