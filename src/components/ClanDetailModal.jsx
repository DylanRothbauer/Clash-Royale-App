import { useState, useEffect } from 'react';

const ROLE_LABELS = {
  leader: 'Leader',
  coLeader: 'Co-Leader',
  elder: 'Elder',
  member: 'Member',
};

const ROLE_COLORS = {
  leader: '#ffa726',
  coLeader: '#ab47bc',
  elder: '#42a5f5',
  member: '#9e9e9e',
};

const TYPE_LABELS = {
  open: 'Open',
  inviteOnly: 'Invite Only',
  closed: 'Closed',
};

function StatBox({ label, value }) {
  return (
    <div style={{ textAlign: 'center', flex: 1 }}>
      <div style={{ fontSize: '11px', color: 'var(--text)', textTransform: 'uppercase', letterSpacing: '0.5px', fontWeight: 600 }}>
        {label}
      </div>
      <div style={{ fontSize: '18px', fontWeight: 600, color: 'var(--text-h)', marginTop: '2px' }}>
        {value}
      </div>
    </div>
  );
}

function ClanDetailModal({ clanTag, onClose }) {
  const [clan, setClan] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!clanTag) return;
    fetch(`/api/clans/${encodeURIComponent(clanTag)}`)
      .then((r) => r.json())
      .then((data) => {
        if (data.error) throw new Error(data.error);
        setClan(data);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [clanTag]);

  if (!clanTag) return null;

  return (
    <div className="modal" onClick={onClose}>
      <div
        className="modal-content"
        onClick={(e) => e.stopPropagation()}
        style={{ maxWidth: '500px', maxHeight: '80vh', overflowY: 'auto', gap: '12px', textAlign: 'left' }}
      >
        {loading && <p style={{ textAlign: 'center', color: 'var(--text)', margin: 0 }}>Loading clan details...</p>}
        {error && <p style={{ textAlign: 'center', color: '#ef5350', margin: 0 }}>Error: {error}</p>}

        {clan && (
          <>
            <div style={{ width: '100%' }}>
              <h2 style={{ margin: '0 0 4px', textAlign: 'center' }}>{clan.name}</h2>
              <p style={{ textAlign: 'center', fontSize: '12px', color: 'var(--text)', fontFamily: 'monospace', margin: 0 }}>
                {clan.tag}
              </p>
            </div>

            <div style={{ display: 'flex', gap: '8px', width: '100%', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)', padding: '12px 0' }}>
              <StatBox label="Clan Score" value={clan.clanScore?.toLocaleString()} />
              <StatBox label="War Trophies" value={clan.clanWarTrophies?.toLocaleString()} />
              <StatBox label="Members" value={`${clan.members}/50`} />
            </div>

            <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <p style={{ margin: 0 }}><strong>Type:</strong> {TYPE_LABELS[clan.type] ?? clan.type}</p>
              {clan.location?.name && <p style={{ margin: 0 }}><strong>Location:</strong> {clan.location.name}</p>}
              {clan.requiredTrophies != null && <p style={{ margin: 0 }}><strong>Required Trophies:</strong> {clan.requiredTrophies.toLocaleString()}</p>}
              {clan.donationsPerWeek != null && <p style={{ margin: 0 }}><strong>Donations/Week:</strong> {clan.donationsPerWeek.toLocaleString()}</p>}
              {clan.description && <p style={{ margin: 0, color: 'var(--text)', fontSize: '13px', fontStyle: 'italic' }}>"{clan.description}"</p>}
            </div>

            {clan.memberList?.length > 0 && (
              <div style={{ width: '100%' }}>
                <h3 style={{ margin: '0 0 8px', fontSize: '14px', color: 'var(--text-h)' }}>Members ({clan.memberList.length})</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', maxHeight: '220px', overflowY: 'auto' }}>
                  {clan.memberList.map((member) => (
                    <div
                      key={member.tag}
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        padding: '6px 8px',
                        borderRadius: '6px',
                        background: 'var(--code-bg)',
                        fontSize: '13px',
                      }}
                    >
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '1px' }}>
                        <span style={{ color: 'var(--text-h)', fontWeight: 500 }}>{member.name}</span>
                        <span style={{ fontSize: '11px', color: ROLE_COLORS[member.role] ?? '#9e9e9e', fontWeight: 600 }}>
                          {ROLE_LABELS[member.role] ?? member.role}
                        </span>
                      </div>
                      <span style={{ color: 'var(--text)', fontWeight: 500 }}>
                        {member.trophies?.toLocaleString()} trophies
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </>
        )}

        <button className="btn btn-close" onClick={onClose} style={{ alignSelf: 'center' }}>Close</button>
      </div>
    </div>
  );
}

export default ClanDetailModal;
