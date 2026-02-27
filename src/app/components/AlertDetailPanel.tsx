import { StateTimeline } from './StateTimeline';
import { IfYouActNowPanel } from './IfYouActNowPanel';
import { IfYouDontActPanel } from './IfYouDontActPanel';
import { SimilarGuestsCohortPanel } from './SimilarGuestsCohortPanel';
import { ExpectedImpact } from './ExpectedImpact';
import { ConfidenceBar } from './ConfidenceBar';
import { OutcomePreview } from './OutcomePreview';
import { PastInterventions, PastIntervention } from './PastInterventions';
import { DecisionModeHeader } from './DecisionModeHeader';
import { DecisionActionBar } from './DecisionActionBar';
import { GuestContextHeader } from './GuestContextHeader';
import { FloatingDecideButton } from './FloatingDecideButton';
import { useState, useEffect, useRef } from 'react';

interface Intervention {
  action: string;
  hoursRetained: string;
  marginProtection: string;
  confidence: number;
}

interface OutcomePreviewData {
  predictedBehaviors: string[];
  marginProtection: string;
  utilizationRisk: string;
  pastInterventions: PastIntervention[];
  patternSummary: string;
}

interface IfYouActNowData {
  timeHorizon: string;
  outcomes: string[];
}

interface IfYouDontActData {
  timeHorizon: string;
  outcomes: string[];
  expectedImpact: {
    marginAtRisk: string;
    behavioralRisk: string;
  };
}

interface CohortOutcome {
  label: string;
  percentage: number;
}

interface SimilarGuestsCohortData {
  cohortDefinition: string;
  outcomes: CohortOutcome[];
  patternSummary: string;
}

interface AlertDetail {
  id: string;
  state: string;
  detectedMinutes: number;
  replayHour: number;
  stateTransition: string[];
  turningPoint: number;
  reasons: string[];
  intervention: Intervention;
  outcomePreview?: OutcomePreviewData;
  ifYouActNow?: IfYouActNowData;
  ifYouDontAct?: IfYouDontActData;
  cohortMemory?: SimilarGuestsCohortData;
}

interface AlertDetailPanelProps {
  alert: AlertDetail;
  onApprove: () => void;
  onModify: () => void;
  onDismiss: () => void;
  onEnterDecideMode: () => void;
  onExitDecideMode: () => void;
  isDecideMode: boolean;
}

export function AlertDetailPanel({ alert, onApprove, onModify, onDismiss, onEnterDecideMode, onExitDecideMode, isDecideMode }: AlertDetailPanelProps) {
  const [isFloatingButtonVisible, setIsFloatingButtonVisible] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const currentRef = contentRef.current;
    if (currentRef) {
      const handleScroll = () => {
        const scrollTop = currentRef.scrollTop;
        const offset = 100; // Adjust this value to control when the button appears
        setIsFloatingButtonVisible(scrollTop > offset);
      };

      currentRef.addEventListener('scroll', handleScroll);
      return () => {
        currentRef.removeEventListener('scroll', handleScroll);
      };
    }
  }, []);

  return (
    <div className="flex flex-col h-full">
      {/* Scrollable content area */}
      <div ref={contentRef} style={{ padding: '0 32px 0 32px', flex: 1, overflow: 'auto' }}>
        {/* Decision Mode Banner - Only in decide mode */}
        {isDecideMode && (
          <DecisionModeHeader
            guestId={alert.id}
            state={alert.state}
            onExit={onExitDecideMode}
          />
        )}

        {/* Sticky Guest Context Header - Only when NOT in decide mode */}
        {!isDecideMode && (
          <GuestContextHeader
            guestId={alert.id}
            state={alert.state}
            detectedMinutes={alert.detectedMinutes}
            replayHour={alert.replayHour}
            onEnterDecideMode={onEnterDecideMode}
          />
        )}

        {/* Content sections - all directly in scrollable container */}
        <div className="space-y-8 pr-2 pb-8">
          {/* State Transition */}
          <div>
            <h3 className="font-medium uppercase mb-5" style={{ fontSize: 'var(--text-xs)', letterSpacing: 'var(--tracking-wider)', color: 'var(--text-quaternary)' }}>
              State Transition
            </h3>
            <StateTimeline 
              states={alert.stateTransition} 
              turningPoint={alert.turningPoint}
              reason={alert.reasons[0]} // Pass the first/primary reason as the turning point reason
              onReviewDecision={isDecideMode ? undefined : onEnterDecideMode}
            />
          </div>

          {/* Why this alert fired */}
          <div>
            <h3 className="font-medium uppercase mb-4" style={{ fontSize: 'var(--text-xs)', letterSpacing: 'var(--tracking-wider)', color: 'var(--text-quaternary)' }}>
              Why this alert fired
            </h3>
            <ul className="space-y-2.5">
              {alert.reasons.map((reason, index) => (
                <li key={index} className="flex gap-3" style={{ fontSize: 'var(--text-sm)', lineHeight: 'var(--leading-relaxed)', color: 'var(--text-secondary)' }}>
                  <span style={{ color: 'var(--text-quaternary)', marginTop: '2px' }}>•</span>
                  <span>{reason}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Suggested Intervention */}
          <div>
            <h3 className="font-medium uppercase mb-4" style={{ fontSize: 'var(--text-xs)', letterSpacing: 'var(--tracking-wider)', color: 'var(--text-quaternary)' }}>
              Suggested Intervention
            </h3>
            <div 
              style={{ 
                backgroundColor: 'transparent',
                borderTop: '1px solid var(--border-subtle)',
                padding: '24px 0'
              }}
            >
              {/* AI Helper Label */}
              <div 
                className="flex items-center gap-2 mb-4 pb-3"
                style={{ 
                  fontSize: 'var(--text-2xs)', 
                  color: 'var(--text-quaternary)',
                  letterSpacing: 'var(--tracking-wider)',
                  textTransform: 'uppercase',
                  borderBottom: '1px solid var(--border-subtle)'
                }}
              >
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" style={{ opacity: 0.5 }}>
                  <circle cx="6" cy="6" r="5" stroke="currentColor" strokeWidth="1"/>
                  <circle cx="6" cy="6" r="2" fill="currentColor"/>
                </svg>
                <span>AI Recommendation</span>
              </div>

              {/* Primary Action */}
              <div className="font-semibold mb-6" style={{ fontSize: 'var(--text-lg)', color: 'var(--text-primary)', lineHeight: '1.4' }}>
                {alert.intervention.action}
              </div>

              {/* Expected Impact */}
              <ExpectedImpact
                hoursRetained={alert.intervention.hoursRetained}
                marginProtection={alert.intervention.marginProtection}
              />

              {/* Confidence Bar */}
              {alert.intervention.confidence > 0 && (
                <ConfidenceBar
                  label="Model Confidence"
                  percentage={alert.intervention.confidence}
                />
              )}
            </div>
          </div>

          {/* Outcome Preview */}
          {alert.outcomePreview && (
            <div>
              <h3 className="font-medium uppercase mb-4" style={{ fontSize: 'var(--text-xs)', letterSpacing: 'var(--tracking-wider)', color: 'var(--text-quaternary)' }}>
                Outcome Preview
              </h3>
              <OutcomePreview data={alert.outcomePreview} />
            </div>
          )}

          {/* Past Interventions */}
          {alert.outcomePreview && (
            <div>
              <PastInterventions 
                interventions={alert.outcomePreview.pastInterventions}
                patternSummary={alert.outcomePreview.patternSummary}
              />
            </div>
          )}

          {/* If You Act Now */}
          {alert.ifYouActNow && (
            <IfYouActNowPanel data={alert.ifYouActNow} />
          )}

          {/* If You Don't Act */}
          {alert.ifYouDontAct && (
            <IfYouDontActPanel data={alert.ifYouDontAct} />
          )}

          {/* Similar Guests Cohort */}
          {alert.cohortMemory && (
            <SimilarGuestsCohortPanel data={alert.cohortMemory} />
          )}
        </div>
      </div>

      {/* Sticky Decision Action Bar */}
      <DecisionActionBar
        onApprove={onApprove}
        onModify={onModify}
        onDismiss={onDismiss}
        onEnterDecideMode={onEnterDecideMode}
        isDecideMode={isDecideMode}
      />

      {/* Floating Decide Button */}
      {!isDecideMode && (
        <FloatingDecideButton
          isVisible={isFloatingButtonVisible}
          onClick={onEnterDecideMode}
        />
      )}
    </div>
  );
}