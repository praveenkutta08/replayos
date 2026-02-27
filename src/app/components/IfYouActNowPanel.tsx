interface IfYouActNowPanelProps {
  data: {
    timeHorizon: string;
    outcomes: string[];
  };
}

export function IfYouActNowPanel({ data }: IfYouActNowPanelProps) {
  const { timeHorizon, outcomes } = data;

  return (
    <div 
      className="rounded"
      style={{ 
        backgroundColor: 'var(--bg-elevated)',
        border: '1px solid var(--border-default)',
        padding: '20px 24px'
      }}
    >
      {/* Section Title */}
      <div className="mb-4">
        <div 
          className="font-semibold uppercase"
          style={{ 
            fontSize: 'var(--text-xs)', 
            color: 'var(--text-primary)',
            letterSpacing: 'var(--tracking-wider)',
            marginBottom: '6px'
          }}
        >
          If You Act Now
        </div>
        <div 
          style={{ 
            fontSize: 'var(--text-xs)', 
            color: 'var(--text-tertiary)',
            letterSpacing: 'var(--tracking-wide)'
          }}
        >
          {timeHorizon}
        </div>
      </div>

      {/* Outcome List */}
      <div className="space-y-3">
        {outcomes.map((outcome, index) => (
          <div 
            key={index} 
            className="flex gap-3 items-start" 
            style={{ fontSize: 'var(--text-sm)' }}
          >
            <span 
              style={{ 
                color: 'var(--text-tertiary)', 
                marginTop: '3px',
                fontSize: '18px',
                lineHeight: '1',
                opacity: 0.5
              }}
            >
              •
            </span>
            <span 
              style={{ 
                color: 'var(--text-secondary)', 
                lineHeight: '1.6',
                flex: 1
              }}
            >
              {outcome}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}