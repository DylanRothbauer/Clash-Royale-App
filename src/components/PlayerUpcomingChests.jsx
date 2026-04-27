function PlayerUpcomingChests({ upcomingChests = {} }) {
  const chests = upcomingChests?.items ?? [];

  return (
    <div className="upcoming-chests-section">
      <h2>Upcoming Chests</h2>
      {chests.length > 0 ? (
        <div className="chests-grid">
          {chests.map((chest, index) => (
            <div key={index} className="chest-card">
              <div className="chest-name">{chest.name}</div>
            </div>
          ))}
        </div>
      ) : (
        <p>No upcoming chests available.</p>
      )}
    </div>
  );
}

export default PlayerUpcomingChests;
