interface StateTimelineProps {
  states: string[];
  turningPoint: number;
  reason?: string; // The alert reason/trigger
  onReviewDecision?: () => void;
}

export function StateTimeline({ states, turningPoint, reason, onReviewDecision }: StateTimelineProps) {
  // Get semantic color for each state
  const getStateColor = (state: string) => {
    const upperState = state.toUpperCase();
    if (upperState.includes('HEALTHY') || upperState === 'MONITORING' || upperState === 'OPTIMAL') {
      return 'var(--semantic-healthy)';
    } else if (upperState.includes('BLEEDING') || upperState.includes('WATCH')) {
      return 'var(--semantic-warning)';
    } else if (upperState.includes('EXIT') || upperState.includes('ESCALATE') || upperState.includes('CRITICAL')) {
      return 'var(--semantic-critical)';
    } else if (upperState.includes('AUTONOMOUS')) {
      return 'var(--semantic-autonomous)';
    }
    return 'var(--text-tertiary)';
  };

  return (
    <div className="relative" style={{ paddingBottom: '8px' }}>
      {/* Horizontal Rail */}
      <div className="relative" style={{ height: '28px' }}>
        {/* Thin line rail - positioned at top */}
        <div
          style={{
            position: 'absolute',
            top: '3px',
            left: '0',
            right: '0',
            height: '1px',
            backgroundColor: 'var(--border-subtle)'
          }}
        />

        {/* States */}
        <div className="flex justify-between" style={{ position: 'relative' }}>
          {states.map((state, index) => {
            const isCurrent = index === turningPoint;
            const isPast = index < turningPoint;
            const stateColor = getStateColor(state);
            
            return (
              <div 
                key={index} 
                className="flex flex-col items-center"
                style={{ 
                  position: 'relative',
                  gap: '5px'
                }}
              >
                {/* Small dot indicator */}
                <div
                  className="rounded-full"
                  style={{
                    width: '6px',
                    height: '6px',
                    backgroundColor: isCurrent ? stateColor : (isPast ? stateColor : 'var(--border-subtle)'),
                    opacity: isCurrent ? 1 : (isPast ? 0.3 : 0.25),
                    transition: 'all 0.2s ease'
                  }}
                />

                {/* State label */}
                <div
                  className="font-mono uppercase"
                  style={{ 
                    fontSize: 'var(--text-3xs)',
                    letterSpacing: 'var(--tracking-wider)',
                    color: isCurrent ? stateColor : (isPast ? 'var(--text-tertiary)' : 'var(--text-quaternary)'),
                    fontWeight: isCurrent ? 600 : 500,
                    opacity: isCurrent ? 1 : (isPast ? 0.5 : 0.35),
                    whiteSpace: 'nowrap'
                  }}
                >
                  {state}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Turning Point - single line of text, no container */}
      {turningPoint >= 0 && reason && (
        <div
          style={{
            marginTop: '6px',
            paddingLeft: '8px',
            paddingTop: '4px',
            paddingBottom: '4px',
            backgroundColor: 'rgba(59, 130, 246, 0.08)',
            borderLeft: '2px solid rgba(59, 130, 246, 0.4)',
            borderRadius: '2px'
          }}
        >
          <span
            style={{
              fontSize: 'var(--text-xs)',
              color: 'var(--text-secondary)',
              letterSpacing: 'var(--tracking-normal)',
              fontWeight: 500
            }}
          >
            Turning point: {reason}
          </span>
        </div>
      )}
    </div>
  );
}