interface DecisionActionBarProps {
  onApprove: () => void;
  onModify: () => void;
  onDismiss: () => void;
  onEnterDecideMode?: () => void;
  isDecideMode: boolean;
}

export function DecisionActionBar({
  onApprove,
  onModify,
  onDismiss,
  onEnterDecideMode,
  isDecideMode
}: DecisionActionBarProps) {
  return (
    <div
      className="flex gap-3"
      style={{
        padding: '24px 32px',
        backgroundColor: 'var(--bg-base)',
        borderTop: '1px solid var(--border-subtle)',
        zIndex: isDecideMode ? 70 : 10
      }}
    >
      {/* Enter Decide Mode - Only visible when NOT in decide mode
      {!isDecideMode && onEnterDecideMode && (
        <button
          onClick={onEnterDecideMode}
          className="font-medium rounded transition-all"
          style={{
            backgroundColor: 'var(--bg-panel)',
            color: 'var(--text-secondary)',
            fontSize: 'var(--text-sm)',
            padding: '14px 28px',
            border: '1px solid var(--border-default)',
            letterSpacing: 'var(--tracking-wide)',
            fontWeight: 500,
            cursor: 'pointer',
            marginRight: 'auto'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.borderColor = 'var(--text-tertiary)';
            e.currentTarget.style.backgroundColor = 'var(--bg-elevated)';
            e.currentTarget.style.color = 'var(--text-primary)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = 'var(--border-default)';
            e.currentTarget.style.backgroundColor = 'var(--bg-panel)';
            e.currentTarget.style.color = 'var(--text-secondary)';
          }}
        >
          Enter Decide Mode
        </button>
      )} */}

      {/* Spacer when in decide mode */}
      {isDecideMode && <div style={{ flex: 1 }} />}

      {/* Primary Action: Approve & Send
      <button
        onClick={onApprove}
        className="font-semibold rounded transition-all"
        style={{ 
          backgroundColor: 'var(--semantic-healthy)',
          color: '#0f0f0f',
          fontSize: 'var(--text-sm)',
          padding: '14px 32px',
          border: 'none',
          letterSpacing: 'var(--tracking-wide)',
          fontWeight: 600,
          cursor: 'pointer',
          minWidth: isDecideMode ? '180px' : '160px',
          boxShadow: isDecideMode ? '0 1px 4px rgba(110, 231, 183, 0.12)' : 'none'
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.backgroundColor = '#10b981';
          if (isDecideMode) {
            e.currentTarget.style.boxShadow = '0 2px 8px rgba(110, 231, 183, 0.18)';
          }
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.backgroundColor = 'var(--semantic-healthy)';
          if (isDecideMode) {
            e.currentTarget.style.boxShadow = '0 1px 4px rgba(110, 231, 183, 0.12)';
          }
        }}
      >
        Approve & Send
      </button>

      {/* Secondary Action: Modify */}
      {/* <button
        onClick={onModify}
        className="font-medium rounded transition-all"
        style={{
          backgroundColor: 'var(--bg-panel)',
          color: 'var(--text-primary)',
          fontSize: 'var(--text-sm)',
          padding: '14px 28px',
          border: '1px solid var(--border-default)',
          letterSpacing: 'var(--tracking-wide)',
          fontWeight: 500,
          cursor: 'pointer',
          minWidth: '120px'
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.borderColor = 'var(--text-tertiary)';
          e.currentTarget.style.backgroundColor = 'var(--bg-elevated)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.borderColor = 'var(--border-default)';
          e.currentTarget.style.backgroundColor = 'var(--bg-panel)';
        }}
      >
        Modify
      </button> */}

      {/* Tertiary Action: Dismiss */}
      {/* <button
        onClick={onDismiss}
        className="font-medium rounded transition-all"
        style={{
          backgroundColor: 'transparent',
          color: 'var(--text-tertiary)',
          fontSize: 'var(--text-sm)',
          padding: '14px 28px',
          border: '1px solid var(--border-subtle)',
          letterSpacing: 'var(--tracking-wide)',
          fontWeight: 500,
          cursor: 'pointer',
          minWidth: '120px'
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.borderColor = 'var(--border-default)';
          e.currentTarget.style.color = 'var(--text-secondary)';
          e.currentTarget.style.backgroundColor = 'var(--bg-hover)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.borderColor = 'var(--border-subtle)';
          e.currentTarget.style.color = 'var(--text-tertiary)';
          e.currentTarget.style.backgroundColor = 'transparent';
        }}
      >
        Dismiss 
      </button> */}
    </div>
  );
}