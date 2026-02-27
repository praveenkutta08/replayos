import { X, Clock, TrendingDown, AlertTriangle } from 'lucide-react';

interface StateTransition {
  hour: number;
  fromState: string;
  toState: string;
  stateColor: 'green' | 'amber' | 'red';
  reason: string;
  confidence: number;
}

interface InterventionRecord {
  hour: number;
  type: string;
  cost: string;
  outcome: string;
  outcomeType: 'positive' | 'negative' | 'neutral';
}

interface GuestReplayModalProps {
  isOpen: boolean;
  onClose: () => void;
  guestId: string;
  replayDate: string;
  replayHour: number;
}

export function GuestReplayModal({ 
  isOpen, 
  onClose, 
  guestId, 
  replayDate,
  replayHour 
}: GuestReplayModalProps) {
  if (!isOpen) return null;

  // Mock historical data for the selected guest
  const stateTransitions: StateTransition[] = [
    {
      hour: 68,
      fromState: 'HEALTHY',
      toState: 'HEALTHY',
      stateColor: 'green',
      reason: 'Consistent play pattern, moderate win rate',
      confidence: 92
    },
    {
      hour: 70,
      fromState: 'HEALTHY',
      toState: 'BLEEDING',
      stateColor: 'amber',
      reason: 'Loss streak detected, bet sizing increased',
      confidence: 78
    },
    {
      hour: 72,
      fromState: 'BLEEDING',
      toState: 'EXIT RISK',
      stateColor: 'red',
      reason: 'Rapid losses, phone checking behavior, movement toward exit',
      confidence: 85
    }
  ];

  const interventions: InterventionRecord[] = [
    {
      hour: 72,
      type: 'Spa Credit – $100',
      cost: '$100',
      outcome: 'Stayed 5hr longer',
      outcomeType: 'positive'
    }
  ];

  const guestProfile = {
    vipTier: 'Gold',
    lifetimeValue: '$47,200',
    visitFrequency: '2.3x / month',
    avgSessionLength: '4.2 hrs'
  };

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed z-50"
        style={{
          top: '64px',
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0, 0, 0, 0.6)',
          backdropFilter: 'blur(4px)'
        }}
        onClick={onClose}
      />

      {/* Modal Slide-in */}
      <div 
        className="fixed right-0 overflow-y-auto z-50"
        style={{
          top: '64px',
          height: 'calc(100vh - 64px)',
          width: '680px',
          backgroundColor: 'var(--bg-base)',
          boxShadow: '-8px 0 24px rgba(0, 0, 0, 0.3)',
          animation: 'slideInRight 0.25s ease-out'
        }}
      >
        {/* Header */}
        <div 
          className="sticky top-0 z-10"
          style={{
            backgroundColor: 'var(--bg-elevated)',
            borderBottom: '1px solid var(--border-subtle)'
          }}
        >
          <div className="px-6 py-5 flex items-start justify-between">
            <div>
              {/* Historical Badge */}
              <div 
                className="inline-flex items-center gap-2 px-2 py-1 rounded mb-2"
                style={{
                  backgroundColor: 'var(--bg-panel)',
                  border: '1px solid var(--border-default)'
                }}
              >
                <Clock style={{ width: '12px', height: '12px', color: 'var(--text-tertiary)' }} />
                <span 
                  className="font-mono uppercase"
                  style={{
                    fontSize: 'var(--text-2xs)',
                    color: 'var(--text-tertiary)',
                    letterSpacing: 'var(--tracking-wide)',
                    fontWeight: 600
                  }}
                >
                  Historical Replay
                </span>
              </div>

              <h2 
                className="font-mono mb-1"
                style={{
                  fontSize: 'var(--text-xl)',
                  color: 'var(--text-primary)',
                  fontWeight: 600
                }}
              >
                {guestId}
              </h2>
              <p 
                className="font-mono"
                style={{
                  fontSize: 'var(--text-xs)',
                  color: 'var(--text-tertiary)'
                }}
              >
                {replayDate} • Hour {replayHour}
              </p>
            </div>

            {/* Close Button */}
            <button
              onClick={onClose}
              className="p-2 rounded"
              style={{
                backgroundColor: 'transparent',
                border: '1px solid var(--border-default)',
                color: 'var(--text-secondary)',
                cursor: 'pointer',
                transition: 'all 0.15s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = 'var(--bg-panel)';
                e.currentTarget.style.borderColor = 'var(--border-emphasis)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'transparent';
                e.currentTarget.style.borderColor = 'var(--border-default)';
              }}
            >
              <X style={{ width: '18px', height: '18px' }} />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="px-6 py-6 space-y-6">
          {/* Guest Profile */}
          <div 
            className="rounded px-5 py-4"
            style={{
              backgroundColor: 'var(--bg-elevated)',
              border: '1px solid var(--border-subtle)'
            }}
          >
            <h3 
              className="font-mono uppercase mb-3"
              style={{
                fontSize: 'var(--text-xs)',
                color: 'var(--text-secondary)',
                letterSpacing: 'var(--tracking-wide)',
                fontWeight: 600
              }}
            >
              Guest Profile
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <div 
                  className="font-mono uppercase mb-1"
                  style={{
                    fontSize: 'var(--text-2xs)',
                    color: 'var(--text-quaternary)',
                    letterSpacing: 'var(--tracking-wide)'
                  }}
                >
                  VIP Tier
                </div>
                <div 
                  className="font-medium"
                  style={{
                    fontSize: 'var(--text-sm)',
                    color: 'var(--text-primary)'
                  }}
                >
                  {guestProfile.vipTier}
                </div>
              </div>
              <div>
                <div 
                  className="font-mono uppercase mb-1"
                  style={{
                    fontSize: 'var(--text-2xs)',
                    color: 'var(--text-quaternary)',
                    letterSpacing: 'var(--tracking-wide)'
                  }}
                >
                  Lifetime Value
                </div>
                <div 
                  className="font-mono font-medium"
                  style={{
                    fontSize: 'var(--text-sm)',
                    color: 'var(--text-primary)'
                  }}
                >
                  {guestProfile.lifetimeValue}
                </div>
              </div>
              <div>
                <div 
                  className="font-mono uppercase mb-1"
                  style={{
                    fontSize: 'var(--text-2xs)',
                    color: 'var(--text-quaternary)',
                    letterSpacing: 'var(--tracking-wide)'
                  }}
                >
                  Visit Frequency
                </div>
                <div 
                  className="font-mono font-medium"
                  style={{
                    fontSize: 'var(--text-sm)',
                    color: 'var(--text-primary)'
                  }}
                >
                  {guestProfile.visitFrequency}
                </div>
              </div>
              <div>
                <div 
                  className="font-mono uppercase mb-1"
                  style={{
                    fontSize: 'var(--text-2xs)',
                    color: 'var(--text-quaternary)',
                    letterSpacing: 'var(--tracking-wide)'
                  }}
                >
                  Avg Session
                </div>
                <div 
                  className="font-mono font-medium"
                  style={{
                    fontSize: 'var(--text-sm)',
                    color: 'var(--text-primary)'
                  }}
                >
                  {guestProfile.avgSessionLength}
                </div>
              </div>
            </div>
          </div>

          {/* State Transitions Timeline */}
          <div 
            className="rounded px-5 py-4"
            style={{
              backgroundColor: 'var(--bg-elevated)',
              border: '1px solid var(--border-subtle)'
            }}
          >
            <h3 
              className="font-mono uppercase mb-4"
              style={{
                fontSize: 'var(--text-xs)',
                color: 'var(--text-secondary)',
                letterSpacing: 'var(--tracking-wide)',
                fontWeight: 600
              }}
            >
              State Transitions
            </h3>
            
            <div className="space-y-4">
              {stateTransitions.map((transition, index) => (
                <div key={index} className="relative">
                  {/* Timeline Connector */}
                  {index < stateTransitions.length - 1 && (
                    <div 
                      style={{
                        position: 'absolute',
                        left: '15px',
                        top: '32px',
                        bottom: '-16px',
                        width: '2px',
                        backgroundColor: 'var(--border-subtle)'
                      }}
                    />
                  )}

                  <div className="flex gap-4">
                    {/* Timeline Marker */}
                    <div 
                      className="flex-shrink-0 rounded-full"
                      style={{
                        width: '32px',
                        height: '32px',
                        border: `3px solid var(--semantic-${
                          transition.stateColor === 'red' ? 'critical' : 
                          transition.stateColor === 'amber' ? 'caution' : 
                          'healthy'
                        })`,
                        backgroundColor: 'var(--bg-elevated)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}
                    >
                      {transition.stateColor === 'red' && (
                        <TrendingDown style={{ width: '14px', height: '14px', color: 'var(--semantic-critical)' }} />
                      )}
                      {transition.stateColor === 'amber' && (
                        <AlertTriangle style={{ width: '14px', height: '14px', color: 'var(--semantic-caution)' }} />
                      )}
                    </div>

                    {/* Content */}
                    <div className="flex-1 pb-2">
                      <div className="flex items-center gap-2 mb-1">
                        <span 
                          className="font-mono font-medium"
                          style={{
                            fontSize: 'var(--text-xs)',
                            color: 'var(--text-quaternary)'
                          }}
                        >
                          Hour {transition.hour}
                        </span>
                        <span style={{ color: 'var(--text-quaternary)', fontSize: 'var(--text-xs)' }}>→</span>
                        <span 
                          className="font-medium"
                          style={{
                            fontSize: 'var(--text-sm)',
                            color: transition.stateColor === 'red' 
                              ? 'var(--semantic-critical)' 
                              : transition.stateColor === 'amber' 
                                ? 'var(--semantic-caution)' 
                                : 'var(--semantic-healthy)'
                          }}
                        >
                          {transition.toState}
                        </span>
                      </div>
                      
                      <p 
                        style={{
                          fontSize: 'var(--text-sm)',
                          color: 'var(--text-secondary)',
                          lineHeight: '1.5',
                          marginBottom: '8px'
                        }}
                      >
                        {transition.reason}
                      </p>

                      {/* Confidence Bar */}
                      <div className="flex items-center gap-2">
                        <span 
                          className="font-mono uppercase"
                          style={{
                            fontSize: 'var(--text-2xs)',
                            color: 'var(--text-quaternary)',
                            letterSpacing: 'var(--tracking-wide)'
                          }}
                        >
                          Confidence
                        </span>
                        <div 
                          className="flex-1 h-1.5 rounded-full"
                          style={{
                            backgroundColor: 'var(--bg-panel)',
                            maxWidth: '120px'
                          }}
                        >
                          <div 
                            className="h-full rounded-full"
                            style={{
                              width: `${transition.confidence}%`,
                              backgroundColor: 'var(--text-tertiary)'
                            }}
                          />
                        </div>
                        <span 
                          className="font-mono font-medium"
                          style={{
                            fontSize: 'var(--text-2xs)',
                            color: 'var(--text-secondary)'
                          }}
                        >
                          {transition.confidence}%
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Intervention History */}
          <div 
            className="rounded px-5 py-4"
            style={{
              backgroundColor: 'var(--bg-elevated)',
              border: '1px solid var(--border-subtle)'
            }}
          >
            <h3 
              className="font-mono uppercase mb-3"
              style={{
                fontSize: 'var(--text-xs)',
                color: 'var(--text-secondary)',
                letterSpacing: 'var(--tracking-wide)',
                fontWeight: 600
              }}
            >
              Intervention History
            </h3>

            {interventions.length > 0 ? (
              <div className="space-y-3">
                {interventions.map((intervention, index) => (
                  <div 
                    key={index}
                    className="rounded px-4 py-3"
                    style={{
                      backgroundColor: 'var(--bg-panel)',
                      border: '1px solid var(--border-default)'
                    }}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <div 
                          className="font-medium mb-1"
                          style={{
                            fontSize: 'var(--text-sm)',
                            color: 'var(--text-primary)'
                          }}
                        >
                          {intervention.type}
                        </div>
                        <div 
                          className="font-mono"
                          style={{
                            fontSize: 'var(--text-xs)',
                            color: 'var(--text-quaternary)'
                          }}
                        >
                          Hour {intervention.hour}
                        </div>
                      </div>
                      <div 
                        className="font-mono font-medium"
                        style={{
                          fontSize: 'var(--text-sm)',
                          color: 'var(--text-secondary)'
                        }}
                      >
                        {intervention.cost}
                      </div>
                    </div>
                    
                    <div 
                      className="pt-2"
                      style={{
                        borderTop: '1px solid var(--border-subtle)'
                      }}
                    >
                      <div 
                        className="font-mono uppercase mb-1"
                        style={{
                          fontSize: 'var(--text-2xs)',
                          color: 'var(--text-quaternary)',
                          letterSpacing: 'var(--tracking-wide)'
                        }}
                      >
                        Outcome
                      </div>
                      <div 
                        className="font-medium"
                        style={{
                          fontSize: 'var(--text-sm)',
                          color: intervention.outcomeType === 'positive' 
                            ? 'var(--semantic-healthy)' 
                            : intervention.outcomeType === 'negative' 
                              ? 'var(--semantic-critical)' 
                              : 'var(--text-secondary)'
                        }}
                      >
                        {intervention.outcome}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p 
                style={{
                  fontSize: 'var(--text-sm)',
                  color: 'var(--text-tertiary)',
                  fontStyle: 'italic'
                }}
              >
                No interventions were taken for this guest during this period.
              </p>
            )}
          </div>

          {/* Read-Only Notice */}
          <div 
            className="rounded px-4 py-3"
            style={{
              backgroundColor: 'var(--bg-panel)',
              border: '1px solid var(--border-default)'
            }}
          >
            <p 
              style={{
                fontSize: 'var(--text-xs)',
                color: 'var(--text-tertiary)',
                lineHeight: '1.5'
              }}
            >
              This is a historical replay. No actions can be taken on past guest sessions.
            </p>
          </div>
        </div>
      </div>

      {/* CSS Animation */}
      <style>{`
        @keyframes slideInRight {
          from {
            transform: translateX(100%);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }
      `}</style>
    </>
  );
}