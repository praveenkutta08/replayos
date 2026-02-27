interface PastIntervention {
  date: string;
  type: string;
  value: string;
  outcome: string;
  success: boolean;
}

interface PastInterventionsProps {
  interventions: PastIntervention[];
  patternSummary: string;
}

export function PastInterventions({ interventions, patternSummary }: PastInterventionsProps) {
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
        className="font-semibold uppercase mb-5"
        style={{ 
          fontSize: 'var(--text-xs)', 
          color: 'var(--text-secondary)',
          letterSpacing: 'var(--tracking-wider)'
        }}
      >
        Past Interventions (This Guest)
      </div>

      {/* Interventions List */}
      <div className="space-y-3 mb-5">
        {interventions.map((intervention, index) => (
          <div 
            key={index}
            className="flex items-start gap-3 pb-3"
            style={{ 
              borderBottom: index < interventions.length - 1 ? '1px solid var(--border-subtle)' : 'none'
            }}
          >
            {/* Success Indicator */}
            <div 
              style={{ 
                marginTop: '2px',
                flexShrink: 0
              }}
            >
              {intervention.success ? (
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <circle cx="7" cy="7" r="6" stroke="var(--semantic-healthy)" strokeWidth="1" opacity="0.3" />
                  <path 
                    d="M4 7L6 9L10 5" 
                    stroke="var(--semantic-healthy)" 
                    strokeWidth="1.5" 
                    strokeLinecap="round" 
                    strokeLinejoin="round"
                    opacity="0.7"
                  />
                </svg>
              ) : (
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <circle cx="7" cy="7" r="6" stroke="var(--text-quaternary)" strokeWidth="1" opacity="0.2" />
                  <path 
                    d="M5 5L9 9M9 5L5 9" 
                    stroke="var(--text-quaternary)" 
                    strokeWidth="1.5" 
                    strokeLinecap="round"
                    opacity="0.4"
                  />
                </svg>
              )}
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0">
              {/* Date and Intervention */}
              <div className="flex items-baseline gap-2 flex-wrap mb-1">
                <span 
                  className="font-mono"
                  style={{ 
                    fontSize: 'var(--text-xs)', 
                    color: 'var(--text-tertiary)',
                    letterSpacing: 'var(--tracking-normal)'
                  }}
                >
                  {intervention.date}
                </span>
                <span 
                  style={{ 
                    fontSize: 'var(--text-sm)', 
                    color: 'var(--text-primary)'
                  }}
                >
                  {intervention.type}
                </span>
                <span 
                  className="font-mono"
                  style={{ 
                    fontSize: 'var(--text-xs)', 
                    color: 'var(--text-secondary)'
                  }}
                >
                  {intervention.value}
                </span>
              </div>

              {/* Outcome */}
              <div 
                style={{ 
                  fontSize: 'var(--text-xs)', 
                  color: 'var(--text-tertiary)',
                  lineHeight: '1.4'
                }}
              >
                {intervention.outcome}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Pattern Summary Footer */}
      <div 
        className="pt-4"
        style={{ 
          borderTop: '1px solid var(--border-subtle)'
        }}
      >
        <div 
          style={{ 
            fontSize: 'var(--text-xs)', 
            color: 'var(--text-secondary)',
            lineHeight: '1.5',
            fontStyle: 'italic'
          }}
        >
          {patternSummary}
        </div>
      </div>
    </div>
  );
}
