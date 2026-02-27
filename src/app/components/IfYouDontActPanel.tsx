interface IfYouDontActData {
  timeHorizon: string;
  outcomes: string[];
  expectedImpact: {
    marginAtRisk: string;
    behavioralRisk: string;
  };
}

interface IfYouDontActPanelProps {
  data: IfYouDontActData;
}

export function IfYouDontActPanel({ data }: IfYouDontActPanelProps) {
  return (
    <div 
      className="rounded"
      style={{ 
        backgroundColor: 'var(--bg-elevated)',
        border: '1px solid var(--border-subtle)',
        padding: '20px 24px'
      }}
    >
      {/* Section Title */}
      <div 
        className="font-semibold uppercase mb-2"
        style={{ 
          fontSize: 'var(--text-xs)', 
          color: 'var(--text-quaternary)',
          letterSpacing: 'var(--tracking-wider)'
        }}
      >
        If You Don't Act
      </div>

      {/* Subtitle */}
      <div 
        className="mb-4"
        style={{ 
          fontSize: 'var(--text-2xs)', 
          color: 'var(--text-quaternary)'
        }}
      >
        Likely {data.timeHorizon.toLowerCase()}
      </div>

      {/* Likely Outcomes */}
      <div className="space-y-2.5 mb-6 pb-6" style={{ borderBottom: '1px solid var(--border-subtle)' }}>
        {data.outcomes.map((outcome, index) => (
          <div 
            key={index}
            className="flex gap-3"
            style={{ 
              fontSize: 'var(--text-sm)', 
              lineHeight: 'var(--leading-relaxed)',
              color: 'var(--text-tertiary)'
            }}
          >
            <span style={{ color: 'var(--text-quaternary)', marginTop: '2px' }}>•</span>
            <span>{outcome}</span>
          </div>
        ))}
      </div>

      {/* Expected Impact */}
      <div>
        <div 
          className="font-medium uppercase mb-3"
          style={{ 
            fontSize: 'var(--text-2xs)', 
            color: 'var(--text-quaternary)',
            letterSpacing: 'var(--tracking-wider)'
          }}
        >
          Expected Impact
        </div>

        <div className="space-y-2.5">
          {/* Margin at Risk */}
          <div 
            className="flex items-baseline justify-between"
            style={{ 
              fontSize: 'var(--text-sm)'
            }}
          >
            <span style={{ color: 'var(--text-tertiary)' }}>Margin at risk</span>
            <span 
              className="font-mono"
              style={{ 
                color: 'var(--text-secondary)',
                fontSize: 'var(--text-sm)'
              }}
            >
              {data.expectedImpact.marginAtRisk}
            </span>
          </div>

          {/* Behavioral Risk */}
          <div 
            className="flex items-baseline justify-between"
            style={{ 
              fontSize: 'var(--text-sm)'
            }}
          >
            <span style={{ color: 'var(--text-tertiary)' }}>Behavioral risk</span>
            <span 
              style={{ 
                color: 'var(--text-tertiary)',
                fontSize: 'var(--text-sm)'
              }}
            >
              {data.expectedImpact.behavioralRisk}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}