interface PastIntervention {
  date: string;
  type: string;
  value: string;
  outcome: string;
  success: boolean;
}

interface OutcomePreviewProps {
  data: {
    predictedBehaviors: string[];
    marginProtection: string;
    utilizationRisk: string;
    pastInterventions: PastIntervention[];
    patternSummary: string;
  };
}

export function OutcomePreview({ data }: OutcomePreviewProps) {
  const { predictedBehaviors, marginProtection, utilizationRisk, pastInterventions, patternSummary } = data;

  return (
    <div 
      className="rounded"
      style={{ 
        backgroundColor: 'var(--bg-panel)',
        border: '1px solid var(--border-subtle)',
        padding: '24px'
      }}
    >
      {/* Header */}
      <div 
        className="flex items-center gap-2 mb-6 pb-4"
        style={{ 
          fontSize: 'var(--text-xs)', 
          color: 'var(--text-quaternary)',
          letterSpacing: 'var(--tracking-wider)',
          textTransform: 'uppercase',
          borderBottom: '1px solid var(--border-subtle)'
        }}
      >
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" style={{ opacity: 0.4 }}>
          <path d="M7 1v12M1 7h12" stroke="currentColor" strokeWidth="1.5"/>
          <circle cx="7" cy="7" r="6" stroke="currentColor" strokeWidth="1" opacity="0.3"/>
        </svg>
        <span>Outcome Preview</span>
      </div>

      {/* Section 1: If You Act Now */}
      <div className="mb-8">
        <div className="mb-3">
          <div 
            className="font-semibold uppercase"
            style={{ 
              fontSize: 'var(--text-xs)', 
              color: 'var(--text-secondary)',
              letterSpacing: 'var(--tracking-wider)',
              marginBottom: '4px'
            }}
          >
            If You Act Now
          </div>
          <div 
            style={{ 
              fontSize: 'var(--text-2xs)', 
              color: 'var(--text-quaternary)',
              letterSpacing: 'var(--tracking-wide)',
              textTransform: 'uppercase'
            }}
          >
            Likely Next 6 Hours
          </div>
        </div>
        <div className="space-y-2.5 ml-1">
          {predictedBehaviors.map((behavior, index) => (
            <div key={index} className="flex gap-3 items-start" style={{ fontSize: 'var(--text-sm)' }}>
              <span style={{ color: 'var(--text-quaternary)', marginTop: '2px', opacity: 0.4 }}>·</span>
              <span style={{ color: 'var(--text-secondary)', lineHeight: '1.6' }}>{behavior}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Section 2: Expected Impact */}
      <div>
        <div 
          className="font-semibold uppercase mb-3"
          style={{ 
            fontSize: 'var(--text-xs)', 
            color: 'var(--text-secondary)',
            letterSpacing: 'var(--tracking-wider)'
          }}
        >
          Expected Impact
        </div>
        <div className="space-y-2.5 ml-1">
          <div className="flex gap-3 items-start" style={{ fontSize: 'var(--text-sm)' }}>
            <span style={{ color: 'var(--text-quaternary)', marginTop: '2px', opacity: 0.4 }}>·</span>
            <div style={{ color: 'var(--text-secondary)', lineHeight: '1.6' }}>
              <span style={{ color: 'var(--text-tertiary)' }}>Margin protection: </span>
              {marginProtection}
            </div>
          </div>
          <div className="flex gap-3 items-start" style={{ fontSize: 'var(--text-sm)' }}>
            <span style={{ color: 'var(--text-quaternary)', marginTop: '2px', opacity: 0.4 }}>·</span>
            <div style={{ color: 'var(--text-secondary)', lineHeight: '1.6' }}>
              <span style={{ color: 'var(--text-tertiary)' }}>Utilization risk: </span>
              {utilizationRisk}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}