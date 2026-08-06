// src/components/Loader.jsx

function Loader({ label = 'Loading records…' }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '40px 0', color: 'var(--ink-soft)' }}>
      <svg width="18" height="18" viewBox="0 0 24 24" className="spin" style={{ animation: 'spin 0.8s linear infinite' }}>
        <circle cx="12" cy="12" r="9" stroke="var(--border-strong)" strokeWidth="3" fill="none" />
        <path d="M21 12a9 9 0 0 0-9-9" stroke="var(--primary)" strokeWidth="3" fill="none" strokeLinecap="round" />
      </svg>
      <span style={{ fontSize: 14 }}>{label}</span>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}

export default Loader;
