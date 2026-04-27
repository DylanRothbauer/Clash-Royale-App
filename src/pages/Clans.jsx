import { useState } from 'react';
import ClanDetailModal from '../components/ClanDetailModal';

const TYPE_LABELS = {
  open: 'Open',
  inviteOnly: 'Invite Only',
  closed: 'Closed',
};

const TYPE_COLORS = {
  open: '#66bb6a',
  inviteOnly: '#ffa726',
  closed: '#ef5350',
};

function Clans() {
  const [query, setQuery] = useState('');
  const [clans, setClans] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searched, setSearched] = useState(false);
  const [selectedClanTag, setSelectedClanTag] = useState(null);

  const search = async () => {
    if (query.trim().length < 3) return;
    setLoading(true);
    setError(null);
    setSearched(true);
    try {
      const res = await fetch(`/api/clans/search?name=${encodeURIComponent(query.trim())}`);
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Search failed');
      setClans(data.items || []);
    } catch (err) {
      setError(err.message);
      setClans([]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') search();
  };

  return (
    <div className="page">
      <div className="page-header">
        <h1>Clan Search</h1>
        <div className="filters">
          <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            <input
              className="search"
              placeholder="Search clans (min 3 characters)..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={handleKeyDown}
            />
            <button
              className="btn btn-add"
              style={{ width: 'auto', padding: '8px 16px' }}
              onClick={search}
              disabled={query.trim().length < 3 || loading}
            >
              Search
            </button>
          </div>
        </div>
        {searched && !loading && !error && (
          <p className="count">{clans.length} clan{clans.length !== 1 ? 's' : ''} found</p>
        )}
      </div>

      {loading && <div className="status">Searching clans...</div>}
      {error && <div className="status error">Error: {error}</div>}

      {!loading && searched && clans.length === 0 && !error && (
        <div className="empty">No clans found for "{query}"</div>
      )}

      {!loading && clans.length > 0 && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '16px' }}>
          {clans.map((clan) => (
            <div key={clan.tag} className="card" style={{ alignItems: 'flex-start', padding: '16px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', alignItems: 'flex-start' }}>
                <h3 className="card-name" style={{ fontSize: '15px', textAlign: 'left' }}>{clan.name}</h3>
                <span
                  style={{
                    fontSize: '11px',
                    fontWeight: 600,
                    color: TYPE_COLORS[clan.type] || '#9e9e9e',
                    whiteSpace: 'nowrap',
                    marginLeft: '8px',
                  }}
                >
                  {TYPE_LABELS[clan.type] || clan.type}
                </span>
              </div>
              <span style={{ fontSize: '12px', color: 'var(--text)', fontFamily: 'monospace' }}>{clan.tag}</span>
              {clan.location?.name && (
                <span style={{ fontSize: '12px', color: 'var(--text)' }}>{clan.location.name}</span>
              )}
              <div style={{ display: 'flex', gap: '16px', marginTop: '8px', fontSize: '13px', width: '100%' }}>
                <div>
                  <div style={{ color: 'var(--text)', fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.5px', fontWeight: 600 }}>Score</div>
                  <div style={{ color: 'var(--text-h)', fontWeight: 500 }}>{clan.clanScore?.toLocaleString()}</div>
                </div>
                <div>
                  <div style={{ color: 'var(--text)', fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.5px', fontWeight: 600 }}>Members</div>
                  <div style={{ color: 'var(--text-h)', fontWeight: 500 }}>{clan.members}/50</div>
                </div>
                {clan.clanWarTrophies != null && (
                  <div>
                    <div style={{ color: 'var(--text)', fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.5px', fontWeight: 600 }}>War Trophies</div>
                    <div style={{ color: 'var(--text-h)', fontWeight: 500 }}>{clan.clanWarTrophies?.toLocaleString()}</div>
                  </div>
                )}
                <button className="btn btn-details" style={{ marginLeft: 'auto', height: '32px' }} onClick={() => setSelectedClanTag(clan.tag)}>
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <ClanDetailModal clanTag={selectedClanTag} onClose={() => setSelectedClanTag(null)} />
    </div>
  );
}

export default Clans;
