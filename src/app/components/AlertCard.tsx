interface AlertCardProps {
  id: string;
  level: 'WATCH' | 'INTERVENE' | 'ESCALATE' | 'AUTONOMOUS';
  reason: string;
  severity: 'green' | 'amber' | 'red' | 'purple';
  isSelected: boolean;
  onClick: () => void;
}

export function AlertCard({ id, level, reason, severity, isSelected, onClick }: AlertCardProps) {
  // Severity border colors - using CSS variables for semantic colors
  const getBorderColor = () => {
    switch (severity) {
      case 'green': return 'var(--semantic-healthy)';
      case 'amber': return 'var(--semantic-warning)';
      case 'red': return 'var(--semantic-critical)';
      case 'purple': return 'var(--semantic-autonomous)';
    }
  };

  // Alert level text colors - matching severity
  const getLevelColor = () => {
    switch (severity) {
      case 'green': return 'var(--semantic-healthy)';
      case 'amber': return 'var(--semantic-warning)';
      case 'red': return 'var(--semantic-critical)';
      case 'purple': return 'var(--semantic-autonomous)';
    }
  };

  return (
    <button
      onClick={onClick}
      className="w-full text-left transition-colors"
      style={{
        borderLeft: `2px solid ${getBorderColor()}`,
        backgroundColor: isSelected ? 'var(--bg-hover)' : 'transparent',
        minHeight: '72px',
        padding: '12px 16px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        gap: '3px',
        borderBottom: '1px solid var(--border-subtle)'
      }}
      onMouseEnter={(e) => {
        if (!isSelected) {
          e.currentTarget.style.backgroundColor = 'var(--bg-hover)';
        }
      }}
      onMouseLeave={(e) => {
        if (!isSelected) {
          e.currentTarget.style.backgroundColor = 'transparent';
        }
      }}
    >
      {/* Guest ID - Cool neutral, Bold, Monospaced */}
      <div
        className="font-mono font-semibold"
        style={{
          color: 'var(--text-primary)',
          fontSize: 'var(--text-md)',
          lineHeight: '1.3',
          letterSpacing: 'var(--tracking-normal)'
        }}
      >
        {id}
      </div>

      {/* Alert Level - Small, Colored */}
      <div
        className="font-medium uppercase"
        style={{
          color: getLevelColor(),
          fontSize: 'var(--text-xs)',
          lineHeight: '1.3',
          letterSpacing: 'var(--tracking-wider)'
        }}
      >
        {level}
      </div>

      {/* Reason - Single line, truncated */}
      <div
        style={{
          color: 'var(--text-tertiary)',
          fontSize: 'var(--text-xs)',
          lineHeight: '1.4',
          whiteSpace: 'nowrap',
          overflow: 'hidden',
          textOverflow: 'ellipsis'
        }}
      >
        {reason}
      </div>
    </button>
  );
}