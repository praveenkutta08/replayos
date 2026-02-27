interface GuestContextHeaderProps {
  guestId: string;
  state: string;
  detectedMinutes: number;
  replayHour: number;
  onEnterDecideMode: () => void;
}

export function GuestContextHeader({
  guestId,
  state,
  detectedMinutes,
  replayHour,
  onEnterDecideMode
}: GuestContextHeaderProps) {
  // Determine state colors
  const getStateStyles = (state: string) => {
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

  const stateStyles = getStateStyles(state);

  return (
    <div
      style={{
        position: 'sticky',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        backgroundColor: 'var(--bg-primary)',
        borderBottom: '1px solid var(--border-subtle)',
        paddingTop: '12px',
        paddingBottom: '16px',
        marginBottom: '16px'
      }}
    >
      <div className="flex items-center justify-between gap-4">
        {/* Left: Guest ID and State */}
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
              backgroundColor: stateStyles.bg,
              border: `1px solid ${stateStyles.border}`,
              color: stateStyles.color
            }}
          >
            {state}
          </div>

          {/* Metadata - Detection time and replay hour */}
          <div
            className="flex items-center gap-4 font-mono"
            style={{
              fontSize: 'var(--text-2xs)',
              color: 'var(--text-quaternary)',
              marginLeft: '8px'
            }}
          >
            <span>
              Detected <span style={{ color: 'var(--text-tertiary)' }}>{detectedMinutes}m</span>
            </span>
            <span style={{ color: 'var(--border-default)' }}>•</span>
            <span>
              Hour <span style={{ color: 'var(--text-tertiary)' }}>{replayHour}</span>
            </span>
          </div>
        </div>

        {/* Right: Enter Decision Mode Button
        <button
          onClick={onEnterDecideMode}
          className="font-medium rounded transition-all"
          style={{
            backgroundColor: 'var(--bg-elevated)',
            color: 'var(--text-secondary)',
            fontSize: 'var(--text-xs)',
            padding: '10px 20px',
            border: '1px solid var(--border-default)',
            letterSpacing: 'var(--tracking-wide)',
            fontWeight: 500,
            cursor: 'pointer',
            whiteSpace: 'nowrap'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.borderColor = 'var(--text-tertiary)';
            e.currentTarget.style.backgroundColor = 'var(--bg-panel)';
            e.currentTarget.style.color = 'var(--text-primary)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = 'var(--border-default)';
            e.currentTarget.style.backgroundColor = 'var(--bg-elevated)';
            e.currentTarget.style.color = 'var(--text-secondary)';
          }}
        >
          Enter Decision Mode
        </button> */}
      </div>
    </div>
  );
}