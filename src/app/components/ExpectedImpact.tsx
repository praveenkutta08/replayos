interface ExpectedImpactProps {
  hoursRetained: string;
  marginProtection: string;
}

export function ExpectedImpact({ hoursRetained, marginProtection }: ExpectedImpactProps) {
  return (
    <div className="space-y-4 mb-5">
      {/* Section Title */}
      <div 
        style={{ 
          fontSize: 'var(--text-2xs)', 
          color: 'var(--text-quaternary)',
          letterSpacing: 'var(--tracking-wide)',
          textTransform: 'uppercase'
        }}
      >
        Expected Impact
      </div>

      {/* Impact Items */}
      <div className="space-y-3">
        {/* Hours Retained */}
        <div className="flex gap-3 items-start" style={{ fontSize: 'var(--text-sm)' }}>
          <span style={{ color: 'var(--text-quaternary)', marginTop: '1px', opacity: 0.5 }}>→</span>
          <span style={{ color: 'var(--text-secondary)', lineHeight: '1.5' }}>{hoursRetained}</span>
        </div>

        {/* Margin Protection */}
        <div className="flex gap-3 items-start" style={{ fontSize: 'var(--text-sm)' }}>
          <span style={{ color: 'var(--text-quaternary)', marginTop: '1px', opacity: 0.5 }}>→</span>
          <span style={{ color: 'var(--text-secondary)', lineHeight: '1.5' }}>{marginProtection}</span>
        </div>
      </div>
    </div>
  );
}