import { useState, useEffect } from 'react';
import CardDetailModal from '../components/CardDetailModal';
import PlayerBasicStats from '../components/PlayerBasicStats';
import PlayerBadges from '../components/PlayerBadges';
import PlayerCards from '../components/PlayerCards';
import PlayerCurrentDeck from '../components/PlayerCurrentDeck';
import PlayerFavoriteCard from '../components/PlayerFavoriteCard';
import PlayerUpcomingChests from '../components/PlayerUpcomingChests';
import PlayerBattleLog from '../components/PlayerBattleLog';

const RARITY_COLORS = {
  Common: '#9e9e9e',
  Rare: '#42a5f5',
  Epic: '#ab47bc',
  Legendary: '#ffa726',
  Champion: '#ef5350',
};

function Player() {
  const [player, setPlayer] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [tag, setTag] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [selectedCard, setSelectedCard] = useState(null);
  const [upcomingChests, setUpcomingChests] = useState({ items: [] });
  const [battleLog, setBattleLog] = useState([]);

  const getRarityColor = (rarity) => RARITY_COLORS[rarity] || '#000';

  useEffect(() => {
    if (!submitted || !tag) return;

    const fetchPlayer = async () => {
      setLoading(true);
      try {
        const r = await fetch(`/api/players/${encodeURIComponent(tag)}`);
        const data = await r.json();
        if (data.error) throw new Error(data.error);
        setPlayer(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    const fetchUpcomingChests = async () => {
      try {
        const r = await fetch(`/api/players/${encodeURIComponent(tag)}/upcomingchests`);
        const data = await r.json();
        if (data.error) throw new Error(data.error);
        setUpcomingChests(data);
      } catch (err) {
        setError(err.message);
      }
    };

    const fetchBattleLog = async () => {
      try {
        const r = await fetch(`/api/players/${encodeURIComponent(tag)}/battlelog`);
        const data = await r.json();
        if (data.error) throw new Error(data.error);
        setBattleLog(data);
      } catch (err) {
        setError(err.message);
      }
    };

    fetchPlayer();
    fetchUpcomingChests();
    fetchBattleLog();
  }, [submitted, tag]);

  // Reset so the user can search again after an error
  const handleSearch = () => {
    setPlayer(null);
    setError(null);
    setSubmitted(true);
  };

  return (
    <div className="page">

      {/* Search bar always visible at the top */}
      <div className="page-header">
        <h1>Player Search</h1>
        <input
            className="search"
            placeholder="Enter player tag..."
            value={tag}
            onChange={e => setTag(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleSearch()}
        />
        <button 
            className="btn btn-add" 
            style={{ width: 'auto', padding: '8px 16px' }}
            onClick={handleSearch}>
          Search
        </button>
      </div>

      {loading && <div className="status">Loading player...</div>}
      {error && <div className="status error">Error: {error}</div>}

      {player && (
        <div className="player-info">
          <h1>{player.name}</h1>
          <p className="count">Tag: {player.tag}</p>

          <PlayerBasicStats player={player} />
          <PlayerBadges badges={player.badges} />
          <PlayerCards
            title="Cards"
            cards={player.cards}
            onCardClick={setSelectedCard}
            getRarityColor={getRarityColor}
          />
          <PlayerCards
            title="Towers"
            cards={player.supportCards}
            onCardClick={setSelectedCard}
            getRarityColor={getRarityColor}
          />
          <PlayerCurrentDeck
            deckCards={player.currentDeck}
            supportCards={player.currentDeckSupportCards}
            onCardClick={setSelectedCard}
            getRarityColor={getRarityColor}
          />
          <PlayerFavoriteCard
            card={player.currentFavouriteCard}
            onCardClick={setSelectedCard}
            getRarityColor={getRarityColor}
          />
          <PlayerUpcomingChests upcomingChests={upcomingChests} />
          <PlayerBattleLog
            playerTag={player.tag}
            battleLog={battleLog}
            onCardClick={setSelectedCard}
            getRarityColor={getRarityColor}
          />
        </div>
      )}

      <CardDetailModal card={selectedCard} onClose={() => setSelectedCard(null)} />
    </div>
  );
}

export default Player;