import { useState } from 'react';
import { AlertCard } from './components/AlertCard';
import { AlertDetailPanel } from './components/AlertDetailPanel';
import { ColorSystemGuide } from './components/ColorSystemGuide';
import { TopNavigation } from './components/TopNavigation';
import { PortfolioReplay } from './components/PortfolioReplay';
import { ConfigurePolicies } from './components/ConfigurePolicies';

// Mock data for alerts
const mockAlerts = [
  {
    id: 'G-7834',
    level: 'ESCALATE' as const,
    reason: 'Loss velocity spike',
    severity: 'red' as const,
    state: 'EXIT RISK',
    detectedMinutes: 3,
    replayHour: 72,
    stateTransition: ['HEALTHY', 'BLEEDING', 'EXIT RISK'],
    turningPoint: 2,
    reasons: [
      'Loss velocity exceeded -$450/hr threshold in the past 90 minutes',
      'Player has not hit a win >$50 in 2.5 hours',
      'Session duration now exceeds behavioral baseline by 40%',
      'Detected micro-tilt pattern: bet sizing increased 3x with no wins'
    ],
    intervention: {
      action: 'Spa Credit – $100',
      hoursRetained: '4.2 hours of additional play expected',
      marginProtection: '$1,840 margin protection (estimated)',
      confidence: 87
    },
    outcomePreview: {
      predictedBehaviors: [
        'Guest likely to take 45-minute spa break, returning with improved emotional state',
        'Expected to resume play with reduced bet sizing (more conservative)',
        'Probability of extended session increases by 68%'
      ],
      marginProtection: '~$1,840 (assumes 4hr retention at current average loss rate)',
      utilizationRisk: 'Low – spa typically redeemed same-day',
      pastInterventions: [
        { date: 'Feb 18', type: 'Spa Credit', value: '$100', outcome: 'Stayed 5hr', success: true },
        { date: 'Jan 29', type: 'Dinner Voucher', value: '$150', outcome: 'Left early', success: false },
        { date: 'Jan 12', type: 'Beverage Service', value: '$45', outcome: 'Stayed 3hr', success: true }
      ],
      patternSummary: 'This guest responds well to wellness-focused interventions. Food/dining offers have lower success rate.'
    },
    ifYouActNow: {
      timeHorizon: 'Next 6 hours',
      outcomes: [
        'Guest will likely take spa break within 90 minutes, returning relaxed',
        'Expected session extension of 4+ hours with reduced volatility',
        'Higher probability of positive exit experience and future return visit'
      ]
    },
    ifYouDontAct: {
      timeHorizon: 'Next 6 hours',
      outcomes: [
        'Guest likely exits within 45 minutes due to sustained negative momentum',
        'High probability of frustrated departure with negative lasting impression',
        'Risk of self-exclusion request or complaint escalation'
      ],
      expectedImpact: {
        marginAtRisk: '~$1,840',
        behavioralRisk: 'Early exit likely'
      }
    },
    cohortMemory: {
      cohortDefinition: 'Guests with similar loss velocity and session duration at 72+ replay hours',
      outcomes: [
        { label: 'Exited within 1 hour without intervention', percentage: 78 },
        { label: 'Stayed 4+ hours after wellness intervention', percentage: 71 },
        { label: 'Returned within 30 days', percentage: 54 }
      ],
      patternSummary: 'Cohort responds strongly to break-based interventions; food offers show lower effectiveness.'
    }
  },
  {
    id: 'G-9201',
    level: 'ESCALATE' as const,
    reason: 'Consecutive loss streak',
    severity: 'red' as const,
    state: 'EXIT RISK',
    detectedMinutes: 7,
    replayHour: 48,
    stateTransition: ['HEALTHY', 'BLEEDING', 'EXIT RISK'],
    turningPoint: 2,
    reasons: [
      '18 consecutive losing rounds detected',
      'Player facial expression analysis shows frustration markers',
      'Bet sizing reduced to minimum after aggressive play',
      'Historical pattern: player exits after 20+ loss streaks'
    ],
    intervention: {
      action: 'Dinner Voucher – $150',
      hoursRetained: '3.8 hours of additional play expected',
      marginProtection: '$2,100 margin protection (estimated)',
      confidence: 82
    },
    outcomePreview: {
      predictedBehaviors: [
        'Guest will take 60-90 minute dinner break, resetting emotional state',
        'Expected to return with refreshed mindset and more controlled play',
        'Probability of converting to overnight stay increases by 42%'
      ],
      marginProtection: '~$2,100 (assumes 3.8hr retention at reduced loss velocity)',
      utilizationRisk: 'Medium – dinner reservations require 24hr notice during peak',
      pastInterventions: [
        { date: 'Feb 22', type: 'Show Tickets', value: '$200', outcome: 'Stayed 8hr', success: true },
        { date: 'Feb 10', type: 'Gaming Credit', value: '$100', outcome: 'Left 2hr', success: false },
        { date: 'Jan 25', type: 'Dinner Voucher', value: '$150', outcome: 'Stayed 4hr', success: true }
      ],
      patternSummary: 'Guest responds strongly to experiential offers. Direct gaming credits show mixed results.'
    },
    ifYouActNow: {
      timeHorizon: 'Next 4 hours',
      outcomes: [
        'Guest takes dinner break, reducing tilt and frustration',
        'Expected return to floor with improved decision-making',
        'Session extends into evening with higher lifetime value potential'
      ]
    },
    ifYouDontAct: {
      timeHorizon: 'Next 4 hours',
      outcomes: [
        'Guest approaches critical loss streak threshold (20+ rounds) within next 15 minutes',
        'High likelihood of abrupt exit before reaching natural stopping point',
        'Negative experience may impact future visit cadence'
      ],
      expectedImpact: {
        marginAtRisk: '~$2,100',
        behavioralRisk: 'Abrupt exit probable'
      }
    },
    cohortMemory: {
      cohortDefinition: 'Guests with 15+ consecutive losses at 40–50 replay hours',
      outcomes: [
        { label: 'Exited within 30 minutes without intervention', percentage: 82 },
        { label: 'Stayed 3+ hours after experiential offer', percentage: 68 },
        { label: 'Converted to overnight stay', percentage: 39 }
      ],
      patternSummary: 'Cohort exits rapidly without intervention; responds well to dining and entertainment offers.'
    }
  },
  {
    id: 'G-5612',
    level: 'INTERVENE' as const,
    reason: 'Win rate below baseline',
    severity: 'amber' as const,
    state: 'BLEEDING',
    detectedMinutes: 12,
    replayHour: 36,
    stateTransition: ['HEALTHY', 'BLEEDING', 'EXIT RISK'],
    turningPoint: 1,
    reasons: [
      'Win rate dropped to 12% vs 22% baseline',
      'Average loss per round increased by 60%',
      'Player checking phone frequently (exit signal)',
      'Comparable guests in this state exit within 45 minutes'
    ],
    intervention: {
      action: 'Beverage Service + Compliment',
      hoursRetained: '2.1 hours of additional play expected',
      marginProtection: '$980 margin protection (estimated)',
      confidence: 76
    },
    outcomePreview: {
      predictedBehaviors: [
        'Light touch intervention improves mood without disrupting flow',
        'Guest stays through current negative variance cycle',
        'Probability of natural variance reversal within 90 minutes is high'
      ],
      marginProtection: '~$980 (assumes 2hr+ retention with regression to mean)',
      utilizationRisk: 'Very Low – beverage service immediate, low-friction',
      pastInterventions: [
        { date: 'Feb 20', type: 'Beverage Service', value: '$30', outcome: 'Stayed 3hr', success: true },
        { date: 'Feb 08', type: 'Cocktail Comp', value: '$25', outcome: 'Stayed 2hr', success: true },
        { date: 'Jan 30', type: 'Snack Service', value: '$15', outcome: 'Stayed 1.5hr', success: true }
      ],
      patternSummary: 'Guest is highly responsive to personal attention and small gestures. Low maintenance, high loyalty.'
    },
    ifYouActNow: {
      timeHorizon: 'Next 2–3 hours',
      outcomes: [
        'Guest feels valued and noticed during rough patch',
        'Session continues through variance, avoiding premature exit',
        'Strengthens relationship and increases likelihood of return visits'
      ]
    },
    ifYouDontAct: {
      timeHorizon: 'Next 2–3 hours',
      outcomes: [
        'Guest may exit within 45 minutes if variance continues unfavorably',
        'Phone checking behavior suggests readiness to leave if mood does not improve',
        'Missed opportunity for relationship building during vulnerable moment'
      ],
      expectedImpact: {
        marginAtRisk: '~$980',
        behavioralRisk: 'Exit possible if variance persists'
      }
    },
    cohortMemory: {
      cohortDefinition: 'Guests with below-baseline win rate and phone-checking behavior at 30–40 replay hours',
      outcomes: [
        { label: 'Exited within 45 minutes without contact', percentage: 64 },
        { label: 'Stayed 2+ hours after light-touch service', percentage: 73 },
        { label: 'Became repeat visitors (3+ returns)', percentage: 81 }
      ],
      patternSummary: 'Cohort highly values personal recognition; small gestures drive strong long-term loyalty.'
    }
  },
  {
    id: 'G-4523',
    level: 'INTERVENE' as const,
    reason: 'Engagement drop detected',
    severity: 'amber' as const,
    state: 'BLEEDING',
    detectedMinutes: 15,
    replayHour: 24,
    stateTransition: ['HEALTHY', 'BLEEDING', 'EXIT RISK'],
    turningPoint: 1,
    reasons: [
      'Play speed decreased by 45% in last 30 minutes',
      'Increased time between bets indicates disengagement',
      'Player shifted from high-energy to low-energy games',
      'Bankroll depletion at 68% - nearing critical threshold'
    ],
    intervention: {
      action: 'Gaming Credit – $50',
      hoursRetained: '2.8 hours of additional play expected',
      marginProtection: '$1,200 margin protection (estimated)',
      confidence: 79
    },
    outcomePreview: {
      predictedBehaviors: [
        'Gaming credit restores confidence and extends bankroll runway',
        'Guest migrates back to preferred higher-energy games',
        'Play velocity returns to baseline within 30 minutes of intervention'
      ],
      marginProtection: '~$1,200 (assumes 2.8hr retention with restored engagement)',
      utilizationRisk: 'Low – credit applied instantly, immediate impact',
      pastInterventions: [
        { date: 'Feb 15', type: 'Gaming Credit', value: '$50', outcome: 'Stayed 4hr', success: true },
        { date: 'Jan 28', type: 'Spa Credit', value: '$75', outcome: 'Stayed 2hr', success: false },
        { date: 'Jan 18', type: 'Gaming Credit', value: '$25', outcome: 'Stayed 2.5hr', success: true }
      ],
      patternSummary: 'Guest responds best to direct gaming value. Non-gaming offers show lower conversion.'
    },
    ifYouActNow: {
      timeHorizon: 'Next 3 hours',
      outcomes: [
        'Bankroll extension prevents early exit due to depletion',
        'Guest re-engages with preferred games and play patterns',
        'Session momentum restored, risk of exit significantly reduced'
      ]
    },
    ifYouDontAct: {
      timeHorizon: 'Next 3 hours',
      outcomes: [
        'Guest reaches bankroll depletion within 30–45 minutes at current rate',
        'Low-energy game migration indicates declining interest and momentum',
        'High probability of exit once funds are depleted without intervention'
      ],
      expectedImpact: {
        marginAtRisk: '~$1,200',
        behavioralRisk: 'Bankroll depletion imminent'
      }
    },
    cohortMemory: {
      cohortDefinition: 'Guests with 60%+ bankroll depletion and velocity drop at 20–30 replay hours',
      outcomes: [
        { label: 'Exited after bankroll depletion', percentage: 71 },
        { label: 'Stayed 2.5+ hours after gaming credit', percentage: 79 },
        { label: 'Migrated to higher-energy games post-credit', percentage: 84 }
      ],
      patternSummary: 'Cohort highly responsive to direct gaming support; bankroll extension restores engagement effectively.'
    }
  },
  {
    id: 'G-8834',
    level: 'AUTONOMOUS' as const,
    reason: 'Positive momentum surge',
    severity: 'purple' as const,
    state: 'OPTIMAL',
    detectedMinutes: 8,
    replayHour: 18,
    stateTransition: ['HEALTHY', 'OPTIMAL', 'EXIT RISK'],
    turningPoint: 1,
    reasons: [
      'Player on 5-win streak with increasing bet sizing',
      'Positive emotional markers detected via behavioral analysis',
      'Session energy high - optimal time for upsell',
      'Player profile suggests receptive to premium experiences'
    ],
    intervention: {
      action: 'VIP Lounge Invitation',
      hoursRetained: '6.5 hours of additional play expected',
      marginProtection: '$3,400 margin protection (estimated)',
      confidence: 91
    },
    outcomePreview: {
      predictedBehaviors: [
        'Guest accepts VIP invitation, elevating overall experience perception',
        'Higher-limit play expected in premium environment',
        'Strong probability of converting to high-value multi-day visit'
      ],
      marginProtection: '~$3,400 (assumes 6hr+ retention with elevated play in VIP)',
      utilizationRisk: 'Very Low – VIP lounge access is experiential, non-redeemable',
      pastInterventions: [
        { date: 'Feb 19', type: 'VIP Access', value: '$0', outcome: 'Stayed 9hr', success: true },
        { date: 'Feb 05', type: 'Premium Bar', value: '$75', outcome: 'Stayed 5hr', success: true },
        { date: 'Jan 20', type: 'VIP Upgrade', value: '$0', outcome: 'Stayed 7hr', success: true }
      ],
      patternSummary: 'Guest consistently responds to status and premium positioning. High conversion on experiential upgrades.'
    },
    ifYouActNow: {
      timeHorizon: 'Next 8–10 hours',
      outcomes: [
        'Guest transitions to VIP environment during peak positive state',
        'Extended high-value session with elevated play and spend',
        'Strong relationship building opportunity for long-term retention'
      ]
    },
    ifYouDontAct: {
      timeHorizon: 'Next 8–10 hours',
      outcomes: [
        'Guest continues in standard environment with lower engagement ceiling',
        'Positive momentum likely to continue but without premium uplift',
        'Missed upsell window during optimal receptivity state'
      ],
      expectedImpact: {
        marginAtRisk: '~$1,400 (opportunity cost)',
        behavioralRisk: 'Standard-tier session continues'
      }
    },
    cohortMemory: {
      cohortDefinition: 'Guests with win streaks and positive momentum at 15–25 replay hours',
      outcomes: [
        { label: 'Accepted VIP upgrade when offered', percentage: 89 },
        { label: 'Extended sessions by 6+ hours in VIP', percentage: 77 },
        { label: 'Converted to repeat VIP visitors', percentage: 68 }
      ],
      patternSummary: 'Cohort highly receptive to status-based upgrades during positive states; upsell success rate consistently high.'
    }
  },
  {
    id: 'G-2901',
    level: 'WATCH' as const,
    reason: 'Baseline variance',
    severity: 'green' as const,
    state: 'MONITORING',
    detectedMinutes: 22,
    replayHour: 12,
    stateTransition: ['HEALTHY', 'BLEEDING', 'EXIT RISK'],
    turningPoint: 0,
    reasons: [
      'Minor deviation from expected win rate (within tolerance)',
      'Loss rate elevated but not critical',
      'Player maintaining steady bet sizing',
      'Session duration within normal range'
    ],
    intervention: {
      action: 'Continue Monitoring',
      hoursRetained: 'N/A - Preventive observation',
      marginProtection: 'N/A',
      confidence: 0
    },
    outcomePreview: {
      predictedBehaviors: [
        'Guest expected to continue normal play patterns',
        'Current variance likely to self-correct within 60–90 minutes',
        'No immediate intervention needed unless state deteriorates'
      ],
      marginProtection: 'N/A – Monitoring phase, no intervention cost',
      utilizationRisk: 'N/A – No intervention proposed',
      pastInterventions: [
        { date: 'Feb 12', type: 'No Action', value: '$0', outcome: 'Played 6hr', success: true },
        { date: 'Jan 22', type: 'No Action', value: '0', outcome: 'Played 4hr', success: true },
        { date: 'Jan 08', type: 'Beverage Comp', value: '$20', outcome: 'Stayed 5hr', success: true }
      ],
      patternSummary: 'Guest is stable and self-regulating. Rarely requires intervention. Best practice: observe and wait.'
    },
    ifYouActNow: {
      timeHorizon: 'Next 2 hours',
      outcomes: [
        'Continued passive monitoring allows natural play progression',
        'Guest experiences authentic gaming session without disruption',
        'Reserve intervention capacity for higher-priority alerts'
      ]
    },
    ifYouDontAct: {
      timeHorizon: 'Next 2 hours',
      outcomes: [
        'Guest continues normal play trajectory with minor variance',
        'State likely to resolve naturally through statistical regression',
        'Very low exit risk, observation remains appropriate'
      ],
      expectedImpact: {
        marginAtRisk: 'Minimal',
        behavioralRisk: 'Natural progression expected'
      }
    },
    cohortMemory: {
      cohortDefinition: 'Guests with minor variance within tolerance at 10–15 replay hours',
      outcomes: [
        { label: 'Self-corrected without intervention', percentage: 92 },
        { label: 'Continued for 4+ hours naturally', percentage: 88 },
        { label: 'Required no interventions across visit', percentage: 94 }
      ],
      patternSummary: 'Cohort self-regulates effectively; intervention often unnecessary and can be counterproductive.'
    }
  },
  {
    id: 'G-7721',
    level: 'WATCH' as const,
    reason: 'Minor velocity change',
    severity: 'green' as const,
    state: 'MONITORING',
    detectedMinutes: 30,
    replayHour: 8,
    stateTransition: ['HEALTHY', 'BLEEDING', 'EXIT RISK'],
    turningPoint: 0,
    reasons: [
      'Play velocity decreased by 15% - within normal range',
      'Player taking natural breaks between sessions',
      'No negative behavioral markers detected',
      'Overall session trajectory remains positive'
    ],
    intervention: {
      action: 'Continue Monitoring',
      hoursRetained: 'N/A - Preventive observation',
      marginProtection: 'N/A',
      confidence: 0
    },
    outcomePreview: {
      predictedBehaviors: [
        'Guest taking natural pace adjustments, no red flags',
        'Session expected to continue for 3–4 more hours at current rate',
        'Minor velocity change consistent with healthy sustained play'
      ],
      marginProtection: 'N/A – Monitoring phase, no intervention cost',
      utilizationRisk: 'N/A – No intervention proposed',
      pastInterventions: [
        { date: 'Feb 14', type: 'No Action', value: '$0', outcome: 'Played 5hr', success: true },
        { date: 'Feb 01', type: 'No Action', value: '$0', outcome: 'Played 7hr', success: true },
        { date: 'Jan 16', type: 'Cocktail Comp', value: '$30', outcome: 'Stayed 6hr', success: true }
      ],
      patternSummary: 'Guest maintains consistent patterns. Minimal intervention history. Best approach: light touch, observe.'
    },
    ifYouActNow: {
      timeHorizon: 'Next 4 hours',
      outcomes: [
        'Guest continues at comfortable pace without pressure',
        'Natural session flow maintained, no disruption needed',
        'Monitoring system remains alert for any state changes'
      ]
    },
    ifYouDontAct: {
      timeHorizon: 'Next 4 hours',
      outcomes: [
        'Guest maintains current pace with natural rhythm',
        'Play velocity may normalize or continue at reduced but healthy rate',
        'No intervention needed, natural session progression expected'
      ],
      expectedImpact: {
        marginAtRisk: 'Minimal',
        behavioralRisk: 'Natural pace continues'
      }
    },
    cohortMemory: {
      cohortDefinition: 'Guests with minor velocity changes and natural breaks at 5–12 replay hours',
      outcomes: [
        { label: 'Maintained steady play for 3+ hours', percentage: 91 },
        { label: 'Velocity normalized within 60 minutes', percentage: 85 },
        { label: 'Completed full session without issues', percentage: 93 }
      ],
      patternSummary: 'Cohort exhibits healthy sustainable play; velocity changes reflect natural pacing, not distress.'
    }
  }
];

export default function App() {
  const [selectedAlertId, setSelectedAlertId] = useState(mockAlerts[0].id);
  const [showColorGuide, setShowColorGuide] = useState(false);
  const [activeMode, setActiveMode] = useState<'LIVE' | 'LEARN' | 'CONFIGURE'>('LIVE');
  const [isDecideMode, setIsDecideMode] = useState(false);

  const selectedAlert = mockAlerts.find(alert => alert.id === selectedAlertId) || mockAlerts[0];

  const handleApprove = () => {
    console.log('Approved:', selectedAlertId);
    setIsDecideMode(false); // Exit decide mode after approval
  };

  const handleModify = () => {
    console.log('Modify:', selectedAlertId);
  };

  const handleDismiss = () => {
    console.log('Dismissed:', selectedAlertId);
    setIsDecideMode(false); // Exit decide mode after dismissal
  };

  const handleEnterDecideMode = () => {
    setIsDecideMode(true);
  };

  const handleExitDecideMode = () => {
    setIsDecideMode(false);
  };

  if (showColorGuide) {
    return (
      <div className="min-h-screen text-slate-100" style={{ maxWidth: '1440px', margin: '0 auto', backgroundColor: 'var(--bg-primary)' }}>
        <header className="border-b px-6 py-4" style={{ borderColor: 'var(--border-subtle)' }}>
          <div className="flex items-center justify-between">
            <h1 style={{ fontSize: 'var(--text-xl)' }}>REPLAY OS – Design System</h1>
            <button 
              onClick={() => setShowColorGuide(false)}
              className="px-4 py-2 rounded font-medium transition-colors"
              style={{ 
                backgroundColor: 'var(--bg-panel)',
                color: 'var(--text-secondary)',
                fontSize: 'var(--text-sm)'
              }}
            >
              Back to Dashboard
            </button>
          </div>
        </header>
        <ColorSystemGuide />
      </div>
    );
  }

  return (
    <div className="h-screen text-slate-100 flex flex-col" style={{ maxWidth: '1440px', margin: '0 auto', backgroundColor: 'var(--bg-primary)' }}>
      {/* Decide Mode Overlay - Darkens everything except the main content */}
      {isDecideMode && activeMode !== 'LEARN' && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(10, 14, 26, 0.75)',
            zIndex: 50,
            pointerEvents: 'none',
            maxWidth: '1440px',
            margin: '0 auto'
          }}
        />
      )}

      {/* Top Navigation */}
      <div
        style={{
          position: 'relative',
          opacity: isDecideMode && activeMode !== 'LEARN' ? 0.3 : 1,
          pointerEvents: isDecideMode && activeMode !== 'LEARN' ? 'none' : 'auto',
          transition: 'opacity 0.2s ease'
        }}
      >
        <TopNavigation
          activeMode={activeMode}
          onModeChange={setActiveMode}
          replayMode="Live"
          connectionStatus="Connected"
          userName="Operator"
          isDecideMode={isDecideMode && activeMode !== 'LEARN'}
        />
      </div>

      {/* Content Area - with top padding to account for fixed nav */}
      {activeMode === 'LEARN' ? (
        // LEARN Mode: Portfolio Replay Screen
        <div className="flex-1 overflow-hidden" style={{ marginTop: '56px' }}>
          <PortfolioReplay />
        </div>
      ) : activeMode === 'CONFIGURE' ? (
        // CONFIGURE Mode: Configure Policies Screen
        <div className="flex-1 overflow-hidden" style={{ marginTop: '56px' }}>
          <ConfigurePolicies />
        </div>
      ) : (
        // LIVE/DECIDE Modes: Alert Dashboard
        <div className="flex flex-1 overflow-hidden" style={{ marginTop: '56px' }}>
          {/* Left Column - Alert Queue */}
          <aside 
            className="w-[30%] overflow-y-auto flex-shrink-0" 
            style={{ 
              borderRight: '1px solid var(--border-subtle)',
              backgroundColor: 'var(--bg-elevated)',
              position: 'relative',
              opacity: isDecideMode ? 0.25 : 1,
              filter: isDecideMode ? 'blur(3px)' : 'none',
              pointerEvents: isDecideMode ? 'none' : 'auto',
              transition: 'opacity 0.2s ease, filter 0.2s ease',
              cursor: isDecideMode ? 'not-allowed' : 'default',
              height: '100%'
            }}
          >
            {/* Locked State Overlay */}
            {isDecideMode && (
              <div
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  bottom: 0,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  zIndex: 10,
                  pointerEvents: 'none'
                }}
              >
                <div
                  className="text-center"
                  style={{
                    padding: '24px',
                    maxWidth: '220px'
                  }}
                >
                  <div
                    className="font-mono uppercase mb-2"
                    style={{
                      fontSize: 'var(--text-xs)',
                      fontWeight: 500,
                      letterSpacing: 'var(--tracking-wider)',
                      color: 'var(--text-tertiary)',
                      opacity: 0.9
                    }}
                  >
                    Decision in progress
                  </div>
                  <div
                    style={{
                      fontSize: 'var(--text-2xs)',
                      color: 'var(--text-quaternary)',
                      letterSpacing: 'var(--tracking-normal)',
                      opacity: 0.75,
                      lineHeight: 1.5
                    }}
                  >
                    Complete or dismiss to continue
                  </div>
                </div>
              </div>
            )}

            {mockAlerts.map((alert, index) => (
              <div key={alert.id}>
                <AlertCard
                  id={alert.id}
                  level={alert.level}
                  reason={alert.reason}
                  severity={alert.severity}
                  isSelected={alert.id === selectedAlertId}
                  onClick={() => setSelectedAlertId(alert.id)}
                />
                {index < mockAlerts.length - 1 && (
                  <div style={{ height: '1px', backgroundColor: 'var(--border-subtle)' }} />
                )}
              </div>
            ))}
          </aside>

          {/* Right Column - Alert Detail */}
          <main 
            className="flex-1 flex flex-col"
            style={{ 
              backgroundColor: 'var(--bg-primary)',
              position: 'relative',
              zIndex: isDecideMode ? 60 : 1,
              overflow: 'hidden'
            }}
          >
            <AlertDetailPanel
              alert={selectedAlert}
              onApprove={handleApprove}
              onModify={handleModify}
              onDismiss={handleDismiss}
              onEnterDecideMode={handleEnterDecideMode}
              onExitDecideMode={handleExitDecideMode}
              isDecideMode={isDecideMode}
            />
          </main>
        </div>
      )}
    </div>
  );
}