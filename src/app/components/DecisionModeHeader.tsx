interface DecisionModeHeaderProps {
  guestId: string;
  state: string;
  onExit: () => void;
}

export function DecisionModeHeader({ guestId, state, onExit }: DecisionModeHeaderProps) {
  // Get state styling
  const getStateStyle = () => {
    switch (state) {
      case 'EXIT RISK':
        return {
          bg: 'var(--semantic-critical-bg)',
          border: 'var(--semantic-critical-border)',
          color: 'var(--semantic-critical)'
        };
      case 'BLEEDING':
        return {
          bg: 'var(--semantic-warning-bg)',
          border: 'var(--semantic-warning-border)',
          color: 'var(--semantic-warning)'
        };
      case 'OPTIMAL':
        return {
          bg: 'var(--semantic-autonomous-bg)',
          border: 'var(--semantic-autonomous-border)',
          color: 'var(--semantic-autonomous)'
        };
      default:
        return {
          bg: 'var(--semantic-healthy-bg)',
          border: 'var(--semantic-healthy-border)',
          color: 'var(--semantic-healthy)'
        };
    }
  };

  const stateStyle = getStateStyle();

  return (
    <div 
      className="mb-6 rounded"
      style={{
        backgroundColor: 'var(--bg-elevated)',
        border: '1px solid var(--border-strong)',
        padding: '16px 20px'
      }}
    >
      {/* Top row: Mode label + Exit button */}
      <div className="flex items-center justify-between mb-3">
        <div 
          className="font-mono uppercase"
          style={{
            fontSize: 'var(--text-2xs)',
            fontWeight: 600,
            letterSpacing: 'var(--tracking-wider)',
            color: 'var(--text-tertiary)'
          }}
        >
          Decision Mode
        </div>
        <button
          onClick={onExit}
          className="px-2.5 py-1 rounded transition-colors flex items-center gap-1.5"
          style={{
            fontSize: 'var(--text-2xs)',
            fontWeight: 500,
            color: 'var(--text-quaternary)',
            backgroundColor: 'transparent',
            border: '1px solid var(--border-subtle)',
            cursor: 'pointer',
            letterSpacing: 'var(--tracking-wide)'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = 'var(--bg-hover)';
            e.currentTarget.style.borderColor = 'var(--border-default)';
            e.currentTarget.style.color = 'var(--text-tertiary)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = 'transparent';
            e.currentTarget.style.borderColor = 'var(--border-subtle)';
            e.currentTarget.style.color = 'var(--text-quaternary)';
          }}
        >
          <span>EXIT</span>
        </button>
      </div>

      {/* Main content row: Guest ID + State + Focus indicator */}
      <div className="flex items-center gap-4">
        {/* Guest ID */}
        <div 
          className="font-mono font-semibold"
          style={{
            fontSize: 'var(--text-lg)',
            color: 'var(--text-primary)',
            letterSpacing: 'var(--tracking-normal)'
          }}
        >
          {guestId}
        </div>

        {/* State Badge */}
        <div 
          className="px-2.5 py-1 font-medium rounded uppercase"
          style={{
            fontSize: 'var(--text-2xs)',
            letterSpacing: 'var(--tracking-wider)',
            backgroundColor: stateStyle.bg,
            border: `1px solid ${stateStyle.border}`,
            color: stateStyle.color
          }}
        >
          {state}
        </div>

        {/* Spacer */}
        <div style={{ flex: 1 }} />

        {/* Focus indicator */}
        <div 
          className="flex items-center gap-2 font-mono"
          style={{
            fontSize: 'var(--text-2xs)',
            color: 'var(--text-quaternary)',
            letterSpacing: 'var(--tracking-wide)'
          }}
        >
          {/* Lock icon */}
          <svg 
            width="10" 
            height="12" 
            viewBox="0 0 10 12" 
            fill="none" 
            style={{ opacity: 0.6 }}
          >
            <rect x="1" y="5" width="8" height="6" rx="1" stroke="currentColor" strokeWidth="1.2"/>
            <path d="M2.5 5V3.5C2.5 2.11929 3.61929 1 5 1C6.38071 1 7.5 2.11929 7.5 3.5V5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
            <circle cx="5" cy="8" r="0.75" fill="currentColor"/>
          </svg>
          <span>Focused on this guest</span>
        </div>
      </div>
    </div>
  );
}