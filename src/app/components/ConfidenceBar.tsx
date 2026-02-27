interface ConfidenceBarProps {
  percentage: number;
  label: string;
}

export function ConfidenceBar({ percentage, label }: ConfidenceBarProps) {
  return (
    <div className="space-y-2.5 mt-5 pt-4" style={{ borderTop: '1px solid var(--border-subtle)' }}>
      <div className="flex justify-between items-baseline">
        <span className="font-medium uppercase" style={{ fontSize: 'var(--text-xs)', color: 'var(--text-quaternary)', letterSpacing: 'var(--tracking-wide)' }}>
          {label}
        </span>
        <span className="font-mono font-semibold" style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)' }}>
          {percentage}%
        </span>
      </div>
      <div 
        className="rounded overflow-hidden"
        style={{ 
          height: '8px',
          backgroundColor: 'var(--border-default)'
        }}
      >
        <div
          className="h-full transition-all"
          style={{ 
            width: `${percentage}%`,
            backgroundColor: 'var(--text-secondary)',
            opacity: 0.6
          }}
        />
      </div>
      <div className="text-right" style={{ fontSize: 'var(--text-2xs)', color: 'var(--text-quaternary)', letterSpacing: 'var(--tracking-wide)' }}>
        AI Confidence Score
      </div>
    </div>
  );
}