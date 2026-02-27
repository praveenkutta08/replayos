interface CohortOutcome {
  label: string;
  percentage: number;
}

interface SimilarGuestsCohortData {
  cohortDefinition: string;
  outcomes: CohortOutcome[];
  patternSummary: string;
}

interface SimilarGuestsCohortPanelProps {
  data: SimilarGuestsCohortData;
}

export function SimilarGuestsCohortPanel({ data }: SimilarGuestsCohortPanelProps) {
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
        className="font-semibold uppercase mb-3"
        style={{ 
          fontSize: 'var(--text-xs)', 
          color: 'var(--text-quaternary)',
          letterSpacing: 'var(--tracking-wider)'
        }}
      >
        Similar Guests (Cohort Memory)
      </div>

      {/* Cohort Definition */}
      <div 
        className="mb-5 pb-5"
        style={{ 
          fontSize: 'var(--text-sm)', 
          lineHeight: 'var(--leading-relaxed)',
          color: 'var(--text-tertiary)',
          borderBottom: '1px solid var(--border-subtle)'
        }}
      >
        {data.cohortDefinition}
      </div>

      {/* Historical Outcomes */}
      <div className="space-y-3 mb-5">
        {data.outcomes.map((outcome, index) => (
          <div 
            key={index}
            className="flex items-baseline justify-between"
            style={{ fontSize: 'var(--text-sm)' }}
          >
            <span style={{ color: 'var(--text-tertiary)' }}>{outcome.label}</span>
            <span 
              className="font-mono font-medium"
              style={{ 
                color: 'var(--text-secondary)',
                fontSize: 'var(--text-sm)'
              }}
            >
              {outcome.percentage}%
            </span>
          </div>
        ))}
      </div>

      {/* Pattern Summary */}
      <div 
        className="pt-4"
        style={{ 
          fontSize: 'var(--text-sm)', 
          lineHeight: 'var(--leading-relaxed)',
          color: 'var(--text-secondary)',
          borderTop: '1px solid var(--border-subtle)',
          fontStyle: 'italic'
        }}
      >
        {data.patternSummary}
      </div>
    </div>
  );
}
