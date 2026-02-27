import { useState } from 'react';

type PolicyCategory = 'Alert Thresholds' | 'Intervention Rules' | 'Autonomy & Confidence' | 'Incentive Budgets' | 'Capacity Constraints';

export function ConfigurePolicies() {
  const [activeCategory, setActiveCategory] = useState<PolicyCategory>('Alert Thresholds');

  // State for all settings
  const initialSettings = {
    // Alert Thresholds
    lossVelocityThreshold: -450,
    inactivityDurationMinutes: 25,
    stateTransitionSensitivity: 'Moderate',
    minimumSessionDuration: 90,
    
    // Intervention Rules
    interventionMapping: {
      'EXIT RISK': ['Spa', 'Dining', 'Beverage', 'Comp'],
      'BLEEDING': ['Spa', 'Beverage', 'Gaming Credit'],
      'HEALTHY': ['Beverage'],
      'OPTIMAL': ['VIP Lounge', 'Room Upgrade', 'Event Access']
    },
    interventionPriority: ['Spa', 'Dining', 'VIP Lounge', 'Beverage', 'Gaming Credit', 'Comp', 'Room Upgrade', 'Event Access'],
    segmentExclusions: {
      'High Rollers': [],
      'Budget Conscious': ['VIP Lounge', 'Room Upgrade'],
      'First Time Visitors': ['Gaming Credit', 'Comp'],
      'Repeat Guests': []
    },
    coolingPeriodMinutes: 90,
    
    // Autonomy & Confidence
    suggestOnlyThreshold: 70,
    humanApprovalThreshold: 85,
    autonomousExecutionEnabled: false,
    overallAutonomyMode: 'Human-in-Loop',
    
    // Incentive Budgets
    dailyBudgetCap: 5000,
    morningShiftCap: 1500,
    afternoonShiftCap: 2000,
    eveningShiftCap: 2500,
    perGuestMaxValue: 500,
    softValueAllocationPercent: 70,
    budgetAlertThreshold: 80,
    rolloverUnusedBudget: false,
    
    // Capacity Constraints
    spaEnabled: true,
    spaMaxConcurrent: 8,
    restaurantEnabled: true,
    restaurantMaxConcurrent: 12,
    hostEnabled: true,
    hostMaxConcurrent: 15,
    maxConcurrentInterventions: 35,
    enforceCapacityLimits: true
  };

  const [settings, setSettings] = useState(initialSettings);
  const [savedSettings, setSavedSettings] = useState(initialSettings);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [confirmAction, setConfirmAction] = useState<'save' | 'discard' | null>(null);

  const updateSetting = (key: string, value: any) => {
    setSettings(prev => ({ ...prev, [key]: value }));
    setHasUnsavedChanges(true);
  };

  // Check if changes are high-impact
  const hasHighImpactChanges = () => {
    if (!savedSettings) return false;
    
    // High-impact: Enabling autonomous execution
    if (settings.autonomousExecutionEnabled && !savedSettings.autonomousExecutionEnabled) return true;
    
    // High-impact: Increasing daily budget by more than 50%
    if (settings.dailyBudgetCap > savedSettings.dailyBudgetCap * 1.5) return true;
    
    // High-impact: Disabling capacity enforcement
    if (!settings.enforceCapacityLimits && savedSettings.enforceCapacityLimits) return true;
    
    return false;
  };

  const handleSaveClick = () => {
    if (hasHighImpactChanges()) {
      setConfirmAction('save');
      setShowConfirmModal(true);
    } else {
      executeSave();
    }
  };

  const executeSave = () => {
    // Simulate save
    setSavedSettings({ ...settings });
    setHasUnsavedChanges(false);
    setShowConfirmModal(false);
    console.log('Saving settings:', settings);
  };

  const handleDiscardClick = () => {
    setConfirmAction('discard');
    setShowConfirmModal(true);
  };

  const executeDiscard = () => {
    // Reset to last saved state
    setSettings({ ...savedSettings });
    setHasUnsavedChanges(false);
    setShowConfirmModal(false);
  };

  const handleConfirm = () => {
    if (confirmAction === 'save') {
      executeSave();
    } else if (confirmAction === 'discard') {
      executeDiscard();
    }
    setConfirmAction(null);
  };

  const handleCancel = () => {
    setShowConfirmModal(false);
    setConfirmAction(null);
  };

  const categories: PolicyCategory[] = [
    'Alert Thresholds',
    'Intervention Rules',
    'Autonomy & Confidence',
    'Incentive Budgets',
    'Capacity Constraints'
  ];

  return (
    <div className="flex h-screen" style={{ paddingTop: '20px', backgroundColor: 'var(--bg-primary)' }}>
      {/* LEFT COLUMN - Policy Navigation */}
      <div 
        className="flex flex-col"
        style={{ 
          width: '320px',
          backgroundColor: 'var(--bg-base)',
          borderRight: '1px solid var(--border-subtle)',
          padding: '48px 0'
        }}
      >
        {/* Header */}
        <div style={{ padding: '0 40px', marginBottom: '40px' }}>
          <h1 
            className="font-medium uppercase"
            style={{ 
              fontSize: 'var(--text-2xs)',
              letterSpacing: 'var(--tracking-wider)',
              color: 'var(--text-quaternary)',
              fontWeight: 500
            }}
          >
            Policy Categories
          </h1>
        </div>

        {/* Navigation List */}
        <nav>
          {categories.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className="w-full text-left transition-all"
                style={{
                  padding: '16px 40px',
                  fontSize: 'var(--text-sm)',
                  color: isActive ? 'var(--text-primary)' : 'var(--text-muted)',
                  backgroundColor: 'transparent',
                  border: 'none',
                  borderLeft: isActive ? '2px solid var(--accent-indigo)' : '2px solid transparent',
                  fontWeight: isActive ? 500 : 400,
                  cursor: 'pointer',
                  letterSpacing: 'var(--tracking-normal)',
                  lineHeight: '1.5',
                  opacity: isActive ? 1 : 0.5
                }}
                onMouseEnter={(e) => {
                  if (!isActive) {
                    e.currentTarget.style.color = 'var(--text-secondary)';
                    e.currentTarget.style.opacity = '0.75';
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isActive) {
                    e.currentTarget.style.color = 'var(--text-muted)';
                    e.currentTarget.style.opacity = '0.5';
                  }
                }}
              >
                {category}
              </button>
            );
          })}
        </nav>
      </div>

      {/* RIGHT COLUMN - Policy Editor */}
      <div className="flex-1 flex flex-col" style={{ maxWidth: 'calc(1440px - 320px)', position: 'relative', overflow: 'hidden' }}>
        {/* Header */}
        <div 
          style={{ 
            padding: '0 48px 20px',
            borderBottom: '1px solid var(--border-subtle)',
            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'space-between'
          }}
        >
          <div>
            <h1 
              className="font-medium"
              style={{ 
                fontSize: 'var(--text-2xl)',
                color: 'var(--text-primary)',
                marginBottom: '8px',
                letterSpacing: 'var(--tracking-tight)'
              }}
            >
              CONFIGURE – Policies & Guardrails
            </h1>
            <p 
              style={{ 
                fontSize: 'var(--text-sm)',
                color: 'var(--text-tertiary)',
                lineHeight: 'var(--leading-relaxed)'
              }}
            >
              Define how decisions are suggested and executed
            </p>
          </div>

          {/* Unsaved Changes Badge */}
          {hasUnsavedChanges && (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '8px 16px',
                backgroundColor: 'transparent',
                border: '1px solid var(--border-default)',
                borderRadius: '6px',
                marginTop: '4px'
              }}
            >
              <span
                style={{
                  width: '6px',
                  height: '6px',
                  borderRadius: '50%',
                  backgroundColor: 'var(--semantic-warning)',
                  display: 'inline-block'
                }}
              />
              <span
                className="uppercase"
                style={{
                  fontSize: 'var(--text-2xs)',
                  color: 'var(--text-tertiary)',
                  letterSpacing: 'var(--tracking-wider)',
                  fontWeight: 500
                }}
              >
                Unsaved Changes
              </span>
            </div>
          )}
        </div>

        {/* Settings Content - Scrollable */}
        <div 
          className="flex-1 overflow-auto"
          style={{ 
            padding: '28px 48px',
            paddingBottom: hasUnsavedChanges ? '200px' : '80px'
          }}
        >
          {/* Category Title */}
          <h2 
            className="font-medium uppercase"
            style={{ 
              fontSize: 'var(--text-xs)',
              letterSpacing: 'var(--tracking-wider)',
              color: 'var(--text-quaternary)',
              marginBottom: '16px'
            }}
          >
            {activeCategory}
          </h2>

          {/* Settings based on active category */}
          <div className="space-y-6" style={{ maxWidth: '720px' }}>
            {activeCategory === 'Alert Thresholds' && (
              <>
                <SliderSetting
                  label="Loss Velocity Threshold"
                  description="Alert triggers when a guest's loss rate exceeds this value per hour"
                  value={settings.lossVelocityThreshold}
                  min={-1000}
                  max={-100}
                  step={50}
                  unit="$/hr"
                  impactHint="Affects early exit detection and escalation timing"
                  onChange={(val) => updateSetting('lossVelocityThreshold', val)}
                />

                <DropdownSetting
                  label="State Transition Sensitivity"
                  description="How sensitive the system is to changes in guest state"
                  value={settings.stateTransitionSensitivity}
                  options={['Low', 'Moderate', 'High']}
                  impactHint="Higher sensitivity increases detection but may increase false positives"
                  onChange={(val) => updateSetting('stateTransitionSensitivity', val)}
                />

                <SliderSetting
                  label="Inactivity Duration"
                  description="Alert when a guest is inactive for this duration"
                  value={settings.inactivityDurationMinutes}
                  min={5}
                  max={60}
                  step={5}
                  unit="min"
                  impactHint="Detects periods of inactivity that may indicate frustration"
                  onChange={(val) => updateSetting('inactivityDurationMinutes', val)}
                />

                <SliderSetting
                  label="Minimum Session Duration"
                  description="Only alert for guests who have played longer than this duration"
                  value={settings.minimumSessionDuration}
                  min={60}
                  max={360}
                  step={15}
                  unit="min"
                  impactHint="Filters out short sessions and transient guests"
                  onChange={(val) => updateSetting('minimumSessionDuration', val)}
                />
              </>
            )}

            {activeCategory === 'Intervention Rules' && (
              <>
                {/* State-to-Intervention Mapping */}
                <StateMappingTable
                  label="State-to-Intervention Mapping"
                  description="Define which interventions are allowed for each guest state"
                  mapping={settings.interventionMapping}
                  allInterventions={settings.interventionPriority}
                  impactHint="Restricts interventions based on guest risk level and state"
                  onChange={(newMapping) => updateSetting('interventionMapping', newMapping)}
                />

                {/* Intervention Priority Order */}
                <PriorityOrderTable
                  label="Intervention Priority Order"
                  description="System suggests interventions in this order when multiple options are available"
                  priorities={settings.interventionPriority}
                  impactHint="First available intervention in this list will be suggested"
                  onChange={(newPriorities) => updateSetting('interventionPriority', newPriorities)}
                />

                {/* Segment Exclusions */}
                <SegmentExclusionsTable
                  label="Segment Exclusions"
                  description="Block specific interventions for certain guest segments"
                  exclusions={settings.segmentExclusions}
                  allInterventions={settings.interventionPriority}
                  impactHint="Prevents suggesting inappropriate interventions to specific segments"
                  onChange={(newExclusions) => updateSetting('segmentExclusions', newExclusions)}
                />

                {/* Cooling Period */}
                <SliderSetting
                  label="Cooling Period"
                  description="Minimum time between interventions for the same guest"
                  value={settings.coolingPeriodMinutes}
                  min={30}
                  max={240}
                  step={15}
                  unit=" min"
                  impactHint="Prevents intervention fatigue and maintains authenticity"
                  onChange={(val) => updateSetting('coolingPeriodMinutes', val)}
                />
              </>
            )}

            {activeCategory === 'Autonomy & Confidence' && (
              <>
                {/* Confidence Tiers */}
                <ConfidenceTiers
                  suggestOnlyThreshold={settings.suggestOnlyThreshold}
                  humanApprovalThreshold={settings.humanApprovalThreshold}
                  autonomousEnabled={settings.autonomousExecutionEnabled}
                  onUpdateThresholds={(suggestOnly, humanApproval) => {
                    updateSetting('suggestOnlyThreshold', suggestOnly);
                    updateSetting('humanApprovalThreshold', humanApproval);
                  }}
                  onToggleAutonomous={(enabled) => updateSetting('autonomousExecutionEnabled', enabled)}
                />

                {/* Overall Mode */}
                <DropdownSetting
                  label="Overall Operating Mode"
                  description="Defines the default level of system authority across all decisions"
                  value={settings.overallAutonomyMode}
                  options={['Human-in-Loop', 'Supervised', 'Semi-Autonomous']}
                  impactHint="Determines whether all decisions require approval or some can execute automatically"
                  onChange={(val) => updateSetting('overallAutonomyMode', val)}
                />
              </>
            )}

            {activeCategory === 'Incentive Budgets' && (
              <>
                {/* Budget Limits */}
                <BudgetLimits
                  dailyCap={settings.dailyBudgetCap}
                  morningShiftCap={settings.morningShiftCap}
                  afternoonShiftCap={settings.afternoonShiftCap}
                  eveningShiftCap={settings.eveningShiftCap}
                  onUpdateDailyCap={(val) => updateSetting('dailyBudgetCap', val)}
                  onUpdateShiftCaps={(morning, afternoon, evening) => {
                    updateSetting('morningShiftCap', morning);
                    updateSetting('afternoonShiftCap', afternoon);
                    updateSetting('eveningShiftCap', evening);
                  }}
                />

                {/* Per-Guest Caps */}
                <NumericSetting
                  label="Per-Guest Maximum Value"
                  description="Maximum total value of interventions that can be offered to a single guest in one day"
                  value={settings.perGuestMaxValue}
                  min={50}
                  max={2000}
                  step={50}
                  unit="$"
                  impactHint="Prevents disproportionate spending on individual guests; ensures fairness"
                  onChange={(val) => updateSetting('perGuestMaxValue', val)}
                />

                {/* Soft vs Cash Allocation */}
                <AllocationRules
                  softValuePercent={settings.softValueAllocationPercent}
                  onUpdateSoftPercent={(val) => updateSetting('softValueAllocationPercent', val)}
                />

                {/* Budget Alerts */}
                <NumericSetting
                  label="Budget Alert Threshold"
                  description="Send notification when daily budget utilization reaches this percentage"
                  value={settings.budgetAlertThreshold}
                  min={50}
                  max={95}
                  step={5}
                  unit="%"
                  impactHint="Provides early warning to adjust strategy before budget is exhausted"
                  onChange={(val) => updateSetting('budgetAlertThreshold', val)}
                />

                {/* Rollover Policy */}
                <ToggleSetting
                  label="Rollover Unused Budget"
                  description="Allow unused daily budget to carry over to the next day (up to 20% of daily cap)"
                  value={settings.rolloverUnusedBudget}
                  impactHint="Provides flexibility for quiet days but may create irregular spending patterns"
                  onChange={(val) => updateSetting('rolloverUnusedBudget', val)}
                />
              </>
            )}

            {activeCategory === 'Capacity Constraints' && (
              <>
                {/* Service Availability */}
                <ServiceCapacity
                  services={[
                    {
                      name: 'Spa',
                      enabled: settings.spaEnabled,
                      maxConcurrent: settings.spaMaxConcurrent,
                      onToggle: (enabled) => updateSetting('spaEnabled', enabled),
                      onUpdateMax: (max) => updateSetting('spaMaxConcurrent', max)
                    },
                    {
                      name: 'Restaurant',
                      enabled: settings.restaurantEnabled,
                      maxConcurrent: settings.restaurantMaxConcurrent,
                      onToggle: (enabled) => updateSetting('restaurantEnabled', enabled),
                      onUpdateMax: (max) => updateSetting('restaurantMaxConcurrent', max)
                    },
                    {
                      name: 'Host',
                      enabled: settings.hostEnabled,
                      maxConcurrent: settings.hostMaxConcurrent,
                      onToggle: (enabled) => updateSetting('hostEnabled', enabled),
                      onUpdateMax: (max) => updateSetting('hostMaxConcurrent', max)
                    }
                  ]}
                />

                {/* Overall Limit */}
                <NumericSetting
                  label="Max Concurrent Interventions"
                  description="Maximum number of active interventions across all services at any given time"
                  value={settings.maxConcurrentInterventions}
                  min={10}
                  max={100}
                  step={5}
                  unit=" total"
                  impactHint="Global limit to prevent operational overload regardless of individual service capacity"
                  onChange={(val) => updateSetting('maxConcurrentInterventions', val)}
                />

                {/* Enforcement */}
                <ToggleSetting
                  label="Enforce Capacity Limits"
                  description="Block intervention suggestions when service capacity is unavailable"
                  value={settings.enforceCapacityLimits}
                  impactHint="When enabled, system will not suggest interventions that exceed available capacity"
                  onChange={(val) => updateSetting('enforceCapacityLimits', val)}
                />
              </>
            )}
          </div>
        </div>

        {/* Bottom Action Bar - Fixed */}
        {hasUnsavedChanges && (
          <div 
            style={{ 
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              padding: '16px 48px',
              borderTop: '1px solid var(--border-default)',
              backgroundColor: 'var(--bg-elevated)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexShrink: 0,
              zIndex: 10
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <span 
                style={{ 
                  width: '8px',
                  height: '8px',
                  borderRadius: '50%',
                  backgroundColor: 'var(--semantic-warning)',
                  display: 'inline-block'
                }}
              />
              <span 
                style={{ 
                  fontSize: 'var(--text-sm)',
                  color: 'var(--text-secondary)',
                  fontWeight: 500
                }}
              >
                You have unsaved changes
              </span>
            </div>

            <div style={{ display: 'flex', gap: '12px' }}>
              <button
                onClick={handleDiscardClick}
                className="font-medium rounded-md transition-all"
                style={{
                  padding: '10px 24px',
                  fontSize: 'var(--text-sm)',
                  color: 'var(--text-secondary)',
                  backgroundColor: 'transparent',
                  border: '1px solid var(--border-default)',
                  cursor: 'pointer',
                  letterSpacing: 'var(--tracking-normal)',
                  borderRadius: '6px'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = 'var(--semantic-critical)';
                  e.currentTarget.style.color = 'var(--semantic-critical)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'var(--border-default)';
                  e.currentTarget.style.color = 'var(--text-secondary)';
                }}
              >
                Discard Changes
              </button>

              <button
                onClick={handleSaveClick}
                className="font-medium rounded-md transition-all"
                style={{
                  padding: '10px 24px',
                  fontSize: 'var(--text-sm)',
                  color: '#ffffff',
                  backgroundColor: 'var(--accent-indigo)',
                  border: 'none',
                  cursor: 'pointer',
                  letterSpacing: 'var(--tracking-normal)',
                  fontWeight: 600,
                  borderRadius: '6px'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = '#9ba3ff';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'var(--accent-indigo)';
                }}
              >
                Save Changes
              </button>
            </div>
          </div>
        )}

        {/* Bottom Gradient Fade - Indicates scroll continuation */}
        {hasUnsavedChanges && (
          <div
            style={{
              position: 'absolute',
              bottom: '64px',
              left: '0',
              right: '0',
              height: '120px',
              background: 'linear-gradient(to bottom, transparent 0%, var(--bg-panel) 100%)',
              pointerEvents: 'none',
              zIndex: 1
            }}
          />
        )}

        {/* Confirmation Modal */}
        {showConfirmModal && (
          <ConfirmationModal
            action={confirmAction}
            hasHighImpact={hasHighImpactChanges()}
            onConfirm={handleConfirm}
            onCancel={handleCancel}
          />
        )}
      </div>
    </div>
  );
}

// Slider Setting Component
interface SliderSettingProps {
  label: string;
  description: string;
  value: number;
  min: number;
  max: number;
  step: number;
  unit: string;
  impactHint: string;
  onChange: (value: number) => void;
  disabled?: boolean;
}

function SliderSetting({ label, description, value, min, max, step, unit, impactHint, onChange, disabled }: SliderSettingProps) {
  return (
    <div 
      className="space-y-3"
      style={{ 
        padding: '20px 0',
        borderBottom: '1px solid var(--border-subtle)',
        opacity: disabled ? 0.5 : 1,
        pointerEvents: disabled ? 'none' : 'auto'
      }}
    >
      {/* Label and Current Value */}
      <div className="flex items-baseline justify-between">
        <h3 
          className="font-medium"
          style={{ 
            fontSize: 'var(--text-sm)',
            color: 'var(--text-primary)',
            letterSpacing: 'var(--tracking-normal)'
          }}
        >
          {label}
        </h3>
        <span 
          className="font-mono font-semibold"
          style={{ 
            fontSize: 'var(--text-sm)',
            color: 'var(--text-primary)'
          }}
        >
          {value}{unit}
        </span>
      </div>

      {/* Description */}
      <p 
        style={{ 
          fontSize: 'var(--text-xs)',
          color: 'var(--text-tertiary)',
          lineHeight: 'var(--leading-relaxed)'
        }}
      >
        {description}
      </p>

      {/* Slider */}
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        style={{
          width: '100%',
          height: '4px',
          borderRadius: '2px',
          background: 'var(--border-default)',
          outline: 'none',
          appearance: 'none',
          WebkitAppearance: 'none',
          cursor: 'pointer'
        }}
      />

      {/* Impact Hint */}
      <div 
        className="flex items-start gap-2"
        style={{ 
          fontSize: 'var(--text-2xs)',
          color: 'var(--text-quaternary)',
          marginTop: '12px'
        }}
      >
        <span style={{ opacity: 0.5, marginTop: '2px' }}>→</span>
        <span style={{ lineHeight: '1.5' }}>{impactHint}</span>
      </div>
    </div>
  );
}

// Toggle Setting Component
interface ToggleSettingProps {
  label: string;
  description: string;
  value: boolean;
  impactHint: string;
  onChange: (value: boolean) => void;
}

function ToggleSetting({ label, description, value, impactHint, onChange }: ToggleSettingProps) {
  return (
    <div 
      className="space-y-3"
      style={{ 
        padding: '20px 0',
        borderBottom: '1px solid var(--border-subtle)'
      }}
    >
      {/* Label and Toggle */}
      <div className="flex items-center justify-between">
        <h3 
          className="font-medium"
          style={{ 
            fontSize: 'var(--text-sm)',
            color: 'var(--text-primary)',
            letterSpacing: 'var(--tracking-normal)'
          }}
        >
          {label}
        </h3>
        
        {/* Toggle Switch */}
        <button
          onClick={() => onChange(!value)}
          className="transition-all"
          style={{
            width: '48px',
            height: '24px',
            borderRadius: '12px',
            backgroundColor: value ? 'var(--accent-indigo)' : 'var(--border-default)',
            border: 'none',
            cursor: 'pointer',
            position: 'relative',
            padding: 0
          }}
        >
          <span
            className="transition-all"
            style={{
              width: '20px',
              height: '20px',
              borderRadius: '50%',
              backgroundColor: 'var(--bg-primary)',
              display: 'block',
              position: 'absolute',
              top: '2px',
              left: value ? '26px' : '2px',
              transition: 'left 0.2s ease'
            }}
          />
        </button>
      </div>

      {/* Description */}
      <p 
        style={{ 
          fontSize: 'var(--text-xs)',
          color: 'var(--text-tertiary)',
          lineHeight: 'var(--leading-relaxed)'
        }}
      >
        {description}
      </p>

      {/* Impact Hint */}
      <div 
        className="flex items-start gap-2"
        style={{ 
          fontSize: 'var(--text-2xs)',
          color: 'var(--text-quaternary)',
          marginTop: '12px'
        }}
      >
        <span style={{ opacity: 0.5, marginTop: '2px' }}>→</span>
        <span style={{ lineHeight: '1.5' }}>{impactHint}</span>
      </div>
    </div>
  );
}

// Dropdown Setting Component
interface DropdownSettingProps {
  label: string;
  description: string;
  value: string;
  options: string[];
  impactHint: string;
  onChange: (value: string) => void;
}

function DropdownSetting({ label, description, value, options, impactHint, onChange }: DropdownSettingProps) {
  return (
    <div 
      className="space-y-3"
      style={{ 
        padding: '20px 0',
        borderBottom: '1px solid var(--border-subtle)'
      }}
    >
      {/* Label */}
      <h3 
        className="font-medium"
        style={{ 
          fontSize: 'var(--text-sm)',
          color: 'var(--text-primary)',
          letterSpacing: 'var(--tracking-normal)'
        }}
      >
        {label}
      </h3>

      {/* Description */}
      <p 
        style={{ 
          fontSize: 'var(--text-xs)',
          color: 'var(--text-tertiary)',
          lineHeight: 'var(--leading-relaxed)'
        }}
      >
        {description}
      </p>

      {/* Dropdown */}
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        style={{
          width: '100%',
          padding: '10px 14px',
          fontSize: 'var(--text-sm)',
          color: 'var(--text-primary)',
          backgroundColor: 'var(--bg-panel)',
          border: '1px solid var(--border-default)',
          borderRadius: '4px',
          cursor: 'pointer',
          outline: 'none'
        }}
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>

      {/* Impact Hint */}
      <div 
        className="flex items-start gap-2"
        style={{ 
          fontSize: 'var(--text-2xs)',
          color: 'var(--text-quaternary)',
          marginTop: '12px'
        }}
      >
        <span style={{ opacity: 0.5, marginTop: '2px' }}>→</span>
        <span style={{ lineHeight: '1.5' }}>{impactHint}</span>
      </div>
    </div>
  );
}

// Multi-Select Setting Component
interface MultiSelectSettingProps {
  label: string;
  description: string;
  value: string[];
  options: string[];
  impactHint: string;
  onChange: (value: string[]) => void;
}

function MultiSelectSetting({ label, description, value, options, impactHint, onChange }: MultiSelectSettingProps) {
  const toggleOption = (option: string) => {
    if (value.includes(option)) {
      onChange(value.filter(v => v !== option));
    } else {
      onChange([...value, option]);
    }
  };

  return (
    <div 
      className="space-y-3"
      style={{ 
        padding: '24px',
        backgroundColor: 'var(--bg-elevated)',
        border: '1px solid var(--border-subtle)',
        borderRadius: '4px'
      }}
    >
      {/* Label */}
      <h3 
        className="font-medium"
        style={{ 
          fontSize: 'var(--text-sm)',
          color: 'var(--text-primary)',
          letterSpacing: 'var(--tracking-normal)'
        }}
      >
        {label}
      </h3>

      {/* Description */}
      <p 
        style={{ 
          fontSize: 'var(--text-xs)',
          color: 'var(--text-tertiary)',
          lineHeight: 'var(--leading-relaxed)'
        }}
      >
        {description}
      </p>

      {/* Options */}
      <div className="flex flex-wrap gap-2" style={{ marginTop: '12px' }}>
        {options.map((option) => {
          const isSelected = value.includes(option);
          return (
            <button
              key={option}
              onClick={() => toggleOption(option)}
              className="transition-all"
              style={{
                padding: '8px 16px',
                fontSize: 'var(--text-xs)',
                color: isSelected ? 'var(--text-primary)' : 'var(--text-secondary)',
                backgroundColor: isSelected ? 'var(--bg-panel)' : 'transparent',
                border: `1px solid ${isSelected ? 'var(--accent-indigo)' : 'var(--border-default)'}`,
                borderRadius: '4px',
                cursor: 'pointer',
                fontWeight: isSelected ? 500 : 400,
                letterSpacing: 'var(--tracking-normal)'
              }}
              onMouseEnter={(e) => {
                if (!isSelected) {
                  e.currentTarget.style.borderColor = 'var(--text-tertiary)';
                }
              }}
              onMouseLeave={(e) => {
                if (!isSelected) {
                  e.currentTarget.style.borderColor = 'var(--border-default)';
                }
              }}
            >
              {option}
            </button>
          );
        })}
      </div>

      {/* Impact Hint */}
      <div 
        className="flex items-start gap-2"
        style={{ 
          fontSize: 'var(--text-2xs)',
          color: 'var(--text-quaternary)',
          marginTop: '12px'
        }}
      >
        <span style={{ opacity: 0.5, marginTop: '2px' }}>→</span>
        <span style={{ lineHeight: '1.5' }}>{impactHint}</span>
      </div>
    </div>
  );
}

// State Mapping Table Component
interface StateMappingTableProps {
  label: string;
  description: string;
  mapping: { [key: string]: string[] };
  allInterventions: string[];
  impactHint: string;
  onChange: (newMapping: { [key: string]: string[] }) => void;
}

function StateMappingTable({ label, description, mapping, allInterventions, impactHint, onChange }: StateMappingTableProps) {
  const handleAddIntervention = (state: string, intervention: string) => {
    if (!mapping[state].includes(intervention)) {
      onChange({
        ...mapping,
        [state]: [...mapping[state], intervention]
      });
    }
  };

  const handleRemoveIntervention = (state: string, intervention: string) => {
    onChange({
      ...mapping,
      [state]: mapping[state].filter(v => v !== intervention)
    });
  };

  return (
    <div 
      className="space-y-3"
      style={{ 
        padding: '24px',
        backgroundColor: 'var(--bg-elevated)',
        border: '1px solid var(--border-subtle)',
        borderRadius: '4px'
      }}
    >
      {/* Label */}
      <h3 
        className="font-medium"
        style={{ 
          fontSize: 'var(--text-sm)',
          color: 'var(--text-primary)',
          letterSpacing: 'var(--tracking-normal)'
        }}
      >
        {label}
      </h3>

      {/* Description */}
      <p 
        style={{ 
          fontSize: 'var(--text-xs)',
          color: 'var(--text-tertiary)',
          lineHeight: 'var(--leading-relaxed)'
        }}
      >
        {description}
      </p>

      {/* Table */}
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th 
              style={{ 
                padding: '10px 14px',
                fontSize: 'var(--text-sm)',
                color: 'var(--text-primary)',
                backgroundColor: 'var(--bg-panel)',
                border: '1px solid var(--border-default)',
                borderRadius: '4px 0 0 4px',
                textAlign: 'left'
              }}
            >
              Guest State
            </th>
            <th 
              style={{ 
                padding: '10px 14px',
                fontSize: 'var(--text-sm)',
                color: 'var(--text-primary)',
                backgroundColor: 'var(--bg-panel)',
                border: '1px solid var(--border-default)',
                borderRadius: '0 4px 0 0',
                textAlign: 'left'
              }}
            >
              Allowed Interventions
            </th>
          </tr>
        </thead>
        <tbody>
          {Object.keys(mapping).map((state) => (
            <tr key={state}>
              <td 
                style={{ 
                  padding: '10px 14px',
                  fontSize: 'var(--text-sm)',
                  color: 'var(--text-primary)',
                  backgroundColor: 'var(--bg-elevated)',
                  border: '1px solid var(--border-subtle)',
                  textAlign: 'left'
                }}
              >
                {state}
              </td>
              <td 
                style={{ 
                  padding: '10px 14px',
                  fontSize: 'var(--text-sm)',
                  color: 'var(--text-primary)',
                  backgroundColor: 'var(--bg-elevated)',
                  border: '1px solid var(--border-subtle)',
                  textAlign: 'left'
                }}
              >
                <div className="flex flex-wrap gap-2">
                  {mapping[state].map((intervention) => (
                    <button
                      key={intervention}
                      onClick={() => handleRemoveIntervention(state, intervention)}
                      className="transition-all"
                      style={{
                        padding: '8px 16px',
                        fontSize: 'var(--text-xs)',
                        color: 'var(--text-primary)',
                        backgroundColor: 'var(--bg-panel)',
                        border: '1px solid var(--accent-indigo)',
                        borderRadius: '4px',
                        cursor: 'pointer',
                        fontWeight: 500,
                        letterSpacing: 'var(--tracking-normal)'
                      }}
                    >
                      {intervention}
                    </button>
                  ))}
                </div>
                <div className="flex flex-wrap gap-2" style={{ marginTop: '12px' }}>
                  {allInterventions.filter((intervention) => !mapping[state].includes(intervention)).map((intervention) => (
                    <button
                      key={intervention}
                      onClick={() => handleAddIntervention(state, intervention)}
                      className="transition-all"
                      style={{
                        padding: '8px 16px',
                        fontSize: 'var(--text-xs)',
                        color: 'var(--text-secondary)',
                        backgroundColor: 'transparent',
                        border: '1px solid var(--border-default)',
                        borderRadius: '4px',
                        cursor: 'pointer',
                        fontWeight: 400,
                        letterSpacing: 'var(--tracking-normal)'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.borderColor = 'var(--text-tertiary)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.borderColor = 'var(--border-default)';
                      }}
                    >
                      {intervention}
                    </button>
                  ))}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Impact Hint */}
      <div 
        className="flex items-start gap-2"
        style={{ 
          fontSize: 'var(--text-2xs)',
          color: 'var(--text-quaternary)',
          marginTop: '12px'
        }}
      >
        <span style={{ opacity: 0.5, marginTop: '2px' }}>→</span>
        <span style={{ lineHeight: '1.5' }}>{impactHint}</span>
      </div>
    </div>
  );
}

// Priority Order Table Component
interface PriorityOrderTableProps {
  label: string;
  description: string;
  priorities: string[];
  impactHint: string;
  onChange: (newPriorities: string[]) => void;
}

function PriorityOrderTable({ label, description, priorities, impactHint, onChange }: PriorityOrderTableProps) {
  const handleMoveUp = (index: number) => {
    if (index > 0) {
      const newPriorities = [...priorities];
      const temp = newPriorities[index];
      newPriorities[index] = newPriorities[index - 1];
      newPriorities[index - 1] = temp;
      onChange(newPriorities);
    }
  };

  const handleMoveDown = (index: number) => {
    if (index < priorities.length - 1) {
      const newPriorities = [...priorities];
      const temp = newPriorities[index];
      newPriorities[index] = newPriorities[index + 1];
      newPriorities[index + 1] = temp;
      onChange(newPriorities);
    }
  };

  return (
    <div 
      className="space-y-3"
      style={{ 
        padding: '24px',
        backgroundColor: 'var(--bg-elevated)',
        border: '1px solid var(--border-subtle)',
        borderRadius: '4px'
      }}
    >
      {/* Label */}
      <h3 
        className="font-medium"
        style={{ 
          fontSize: 'var(--text-sm)',
          color: 'var(--text-primary)',
          letterSpacing: 'var(--tracking-normal)'
        }}
      >
        {label}
      </h3>

      {/* Description */}
      <p 
        style={{ 
          fontSize: 'var(--text-xs)',
          color: 'var(--text-tertiary)',
          lineHeight: 'var(--leading-relaxed)'
        }}
      >
        {description}
      </p>

      {/* Table */}
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th 
              style={{ 
                padding: '10px 14px',
                fontSize: 'var(--text-sm)',
                color: 'var(--text-primary)',
                backgroundColor: 'var(--bg-panel)',
                border: '1px solid var(--border-default)',
                borderRadius: '4px 0 0 4px',
                textAlign: 'left'
              }}
            >
              Intervention
            </th>
            <th 
              style={{ 
                padding: '10px 14px',
                fontSize: 'var(--text-sm)',
                color: 'var(--text-primary)',
                backgroundColor: 'var(--bg-panel)',
                border: '1px solid var(--border-default)',
                borderRadius: '0 4px 0 0',
                textAlign: 'left'
              }}
            >
              Priority
            </th>
          </tr>
        </thead>
        <tbody>
          {priorities.map((intervention, index) => (
            <tr key={intervention}>
              <td 
                style={{ 
                  padding: '10px 14px',
                  fontSize: 'var(--text-sm)',
                  color: 'var(--text-primary)',
                  backgroundColor: 'var(--bg-elevated)',
                  border: '1px solid var(--border-subtle)',
                  textAlign: 'left'
                }}
              >
                {intervention}
              </td>
              <td 
                style={{ 
                  padding: '10px 14px',
                  fontSize: 'var(--text-sm)',
                  color: 'var(--text-primary)',
                  backgroundColor: 'var(--bg-elevated)',
                  border: '1px solid var(--border-subtle)',
                  textAlign: 'left'
                }}
              >
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleMoveUp(index)}
                    className="transition-all"
                    style={{
                      padding: '4px 8px',
                      fontSize: 'var(--text-xs)',
                      color: 'var(--text-primary)',
                      backgroundColor: 'var(--bg-panel)',
                      border: '1px solid var(--accent-indigo)',
                      borderRadius: '4px',
                      cursor: 'pointer',
                      fontWeight: 500,
                      letterSpacing: 'var(--tracking-normal)'
                    }}
                  >
                    ↑
                  </button>
                  <button
                    onClick={() => handleMoveDown(index)}
                    className="transition-all"
                    style={{
                      padding: '4px 8px',
                      fontSize: 'var(--text-xs)',
                      color: 'var(--text-primary)',
                      backgroundColor: 'var(--bg-panel)',
                      border: '1px solid var(--accent-indigo)',
                      borderRadius: '4px',
                      cursor: 'pointer',
                      fontWeight: 500,
                      letterSpacing: 'var(--tracking-normal)'
                    }}
                  >
                    ↓
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Impact Hint */}
      <div 
        className="flex items-start gap-2"
        style={{ 
          fontSize: 'var(--text-2xs)',
          color: 'var(--text-quaternary)',
          marginTop: '12px'
        }}
      >
        <span style={{ opacity: 0.5, marginTop: '2px' }}>→</span>
        <span style={{ lineHeight: '1.5' }}>{impactHint}</span>
      </div>
    </div>
  );
}

// Segment Exclusions Table Component
interface SegmentExclusionsTableProps {
  label: string;
  description: string;
  exclusions: { [key: string]: string[] };
  allInterventions: string[];
  impactHint: string;
  onChange: (newExclusions: { [key: string]: string[] }) => void;
}

function SegmentExclusionsTable({ label, description, exclusions, allInterventions, impactHint, onChange }: SegmentExclusionsTableProps) {
  const handleAddIntervention = (segment: string, intervention: string) => {
    if (!exclusions[segment].includes(intervention)) {
      onChange({
        ...exclusions,
        [segment]: [...exclusions[segment], intervention]
      });
    }
  };

  const handleRemoveIntervention = (segment: string, intervention: string) => {
    onChange({
      ...exclusions,
      [segment]: exclusions[segment].filter(v => v !== intervention)
    });
  };

  return (
    <div 
      className="space-y-3"
      style={{ 
        padding: '24px',
        backgroundColor: 'var(--bg-elevated)',
        border: '1px solid var(--border-subtle)',
        borderRadius: '4px'
      }}
    >
      {/* Label */}
      <h3 
        className="font-medium"
        style={{ 
          fontSize: 'var(--text-sm)',
          color: 'var(--text-primary)',
          letterSpacing: 'var(--tracking-normal)'
        }}
      >
        {label}
      </h3>

      {/* Description */}
      <p 
        style={{ 
          fontSize: 'var(--text-xs)',
          color: 'var(--text-tertiary)',
          lineHeight: 'var(--leading-relaxed)'
        }}
      >
        {description}
      </p>

      {/* Table */}
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th 
              style={{ 
                padding: '10px 14px',
                fontSize: 'var(--text-sm)',
                color: 'var(--text-primary)',
                backgroundColor: 'var(--bg-panel)',
                border: '1px solid var(--border-default)',
                borderRadius: '4px 0 0 4px',
                textAlign: 'left'
              }}
            >
              Guest Segment
            </th>
            <th 
              style={{ 
                padding: '10px 14px',
                fontSize: 'var(--text-sm)',
                color: 'var(--text-primary)',
                backgroundColor: 'var(--bg-panel)',
                border: '1px solid var(--border-default)',
                borderRadius: '0 4px 0 0',
                textAlign: 'left'
              }}
            >
              Excluded Interventions
            </th>
          </tr>
        </thead>
        <tbody>
          {Object.keys(exclusions).map((segment) => (
            <tr key={segment}>
              <td 
                style={{ 
                  padding: '10px 14px',
                  fontSize: 'var(--text-sm)',
                  color: 'var(--text-primary)',
                  backgroundColor: 'var(--bg-elevated)',
                  border: '1px solid var(--border-subtle)',
                  textAlign: 'left'
                }}
              >
                {segment}
              </td>
              <td 
                style={{ 
                  padding: '10px 14px',
                  fontSize: 'var(--text-sm)',
                  color: 'var(--text-primary)',
                  backgroundColor: 'var(--bg-elevated)',
                  border: '1px solid var(--border-subtle)',
                  textAlign: 'left'
                }}
              >
                <div className="flex flex-wrap gap-2">
                  {exclusions[segment].map((intervention) => (
                    <button
                      key={intervention}
                      onClick={() => handleRemoveIntervention(segment, intervention)}
                      className="transition-all"
                      style={{
                        padding: '8px 16px',
                        fontSize: 'var(--text-xs)',
                        color: 'var(--text-primary)',
                        backgroundColor: 'var(--bg-panel)',
                        border: '1px solid var(--accent-indigo)',
                        borderRadius: '4px',
                        cursor: 'pointer',
                        fontWeight: 500,
                        letterSpacing: 'var(--tracking-normal)'
                      }}
                    >
                      {intervention}
                    </button>
                  ))}
                </div>
                <div className="flex flex-wrap gap-2" style={{ marginTop: '12px' }}>
                  {allInterventions.filter((intervention) => !exclusions[segment].includes(intervention)).map((intervention) => (
                    <button
                      key={intervention}
                      onClick={() => handleAddIntervention(segment, intervention)}
                      className="transition-all"
                      style={{
                        padding: '8px 16px',
                        fontSize: 'var(--text-xs)',
                        color: 'var(--text-secondary)',
                        backgroundColor: 'transparent',
                        border: '1px solid var(--border-default)',
                        borderRadius: '4px',
                        cursor: 'pointer',
                        fontWeight: 400,
                        letterSpacing: 'var(--tracking-normal)'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.borderColor = 'var(--text-tertiary)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.borderColor = 'var(--border-default)';
                      }}
                    >
                      {intervention}
                    </button>
                  ))}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Impact Hint */}
      <div 
        className="flex items-start gap-2"
        style={{ 
          fontSize: 'var(--text-2xs)',
          color: 'var(--text-quaternary)',
          marginTop: '12px'
        }}
      >
        <span style={{ opacity: 0.5, marginTop: '2px' }}>→</span>
        <span style={{ lineHeight: '1.5' }}>{impactHint}</span>
      </div>
    </div>
  );
}

// Service Capacity Component
interface ServiceCapacityProps {
  services: Array<{
    name: string;
    enabled: boolean;
    maxConcurrent: number;
    onToggle: (enabled: boolean) => void;
    onUpdateMax: (max: number) => void;
  }>;
}

function ServiceCapacity({ services }: ServiceCapacityProps) {
  return (
    <div 
      className="space-y-4"
      style={{ 
        padding: '18px 24px',
        backgroundColor: 'var(--bg-elevated)',
        border: '1px solid var(--border-subtle)',
        borderRadius: '4px'
      }}
    >
      {/* Header */}
      <div>
        <h3 
          className="font-medium"
          style={{ 
            fontSize: 'var(--text-sm)',
            color: 'var(--text-primary)',
            letterSpacing: 'var(--tracking-normal)',
            marginBottom: '8px'
          }}
        >
          Service Availability
        </h3>
        <p 
          style={{ 
            fontSize: 'var(--text-xs)',
            color: 'var(--text-tertiary)',
            lineHeight: 'var(--leading-relaxed)'
          }}
        >
          Define capacity limits for each service type
        </p>
      </div>

      {/* Service List */}
      {services.map((service) => (
        <div 
          key={service.name}
          style={{ 
            padding: '16px 20px',
            backgroundColor: 'var(--bg-panel)',
            border: '1px solid var(--border-default)',
            borderRadius: '4px'
          }}
        >
          <div className="flex items-center justify-between" style={{ marginBottom: '12px' }}>
            <div style={{ flex: 1 }}>
              <h4 
                className="font-medium uppercase"
                style={{ 
                  fontSize: 'var(--text-xs)',
                  color: 'var(--text-secondary)',
                  letterSpacing: 'var(--tracking-wide)',
                  marginBottom: '4px'
                }}
              >
                {service.name}
              </h4>
              <p 
                style={{ 
                  fontSize: 'var(--text-xs)',
                  color: service.enabled ? 'var(--text-tertiary)' : 'var(--text-quaternary)',
                  lineHeight: '1.5'
                }}
              >
                {service.enabled ? 'Available for interventions' : 'Disabled'}
              </p>
            </div>
            <button
              onClick={() => service.onToggle(!service.enabled)}
              className="transition-all"
              style={{
                width: '48px',
                height: '24px',
                borderRadius: '12px',
                backgroundColor: service.enabled ? 'var(--accent-indigo)' : 'var(--border-default)',
                border: 'none',
                cursor: 'pointer',
                position: 'relative',
                padding: 0,
                marginLeft: '20px',
                flexShrink: 0
              }}
            >
              <span
                className="transition-all"
                style={{
                  width: '20px',
                  height: '20px',
                  borderRadius: '50%',
                  backgroundColor: 'var(--bg-primary)',
                  display: 'block',
                  position: 'absolute',
                  top: '2px',
                  left: service.enabled ? '26px' : '2px',
                  transition: 'left 0.2s ease'
                }}
              />
            </button>
          </div>

          {/* Max Concurrent */}
          {service.enabled && (
            <div 
              className="flex items-baseline justify-between"
              style={{ 
                paddingTop: '16px',
                borderTop: '1px solid var(--border-subtle)'
              }}
            >
              <label 
                style={{ 
                  fontSize: 'var(--text-xs)',
                  color: 'var(--text-secondary)',
                  letterSpacing: 'var(--tracking-normal)'
                }}
              >
                Max Concurrent Capacity
              </label>
              <div className="flex items-baseline gap-2">
                <input
                  type="number"
                  value={service.maxConcurrent}
                  onChange={(e) => service.onUpdateMax(Number(e.target.value))}
                  min={1}
                  max={50}
                  step={1}
                  className="font-mono"
                  style={{
                    width: '80px',
                    padding: '6px 10px',
                    fontSize: 'var(--text-sm)',
                    color: 'var(--text-primary)',
                    backgroundColor: 'var(--bg-elevated)',
                    border: '1px solid var(--border-default)',
                    borderRadius: '4px',
                    textAlign: 'right',
                    outline: 'none'
                  }}
                />
                <span 
                  style={{ 
                    fontSize: 'var(--text-xs)',
                    color: 'var(--text-tertiary)'
                  }}
                >
                  guests
                </span>
              </div>
            </div>
          )}
        </div>
      ))}

      {/* Impact Hint */}
      <div 
        className="flex items-start gap-2"
        style={{ 
          fontSize: 'var(--text-2xs)',
          color: 'var(--text-quaternary)'
        }}
      >
        <span style={{ opacity: 0.5, marginTop: '2px' }}>→</span>
        <span style={{ lineHeight: '1.5' }}>System checks real-time capacity before suggesting interventions; disabled services are excluded from recommendations</span>
      </div>
    </div>
  );
}

// Budget Limits Component
interface BudgetLimitsProps {
  dailyCap: number;
  morningShiftCap: number;
  afternoonShiftCap: number;
  eveningShiftCap: number;
  onUpdateDailyCap: (value: number) => void;
  onUpdateShiftCaps: (morning: number, afternoon: number, evening: number) => void;
}

function BudgetLimits({ dailyCap, morningShiftCap, afternoonShiftCap, eveningShiftCap, onUpdateDailyCap, onUpdateShiftCaps }: BudgetLimitsProps) {
  const totalShiftCaps = morningShiftCap + afternoonShiftCap + eveningShiftCap;
  const isOverAllocated = totalShiftCaps > dailyCap;

  return (
    <div 
      className="space-y-4"
      style={{ 
        padding: '18px 24px',
        backgroundColor: 'var(--bg-elevated)',
        border: '1px solid var(--border-subtle)',
        borderRadius: '4px'
      }}
    >
      {/* Header */}
      <div>
        <h3 
          className="font-medium"
          style={{ 
            fontSize: 'var(--text-sm)',
            color: 'var(--text-primary)',
            letterSpacing: 'var(--tracking-normal)',
            marginBottom: '8px'
          }}
        >
          Budget Limits
        </h3>
        <p 
          style={{ 
            fontSize: 'var(--text-xs)',
            color: 'var(--text-tertiary)',
            lineHeight: 'var(--leading-relaxed)'
          }}
        >
          Define spending caps across daily and shift-level timeframes
        </p>
      </div>

      {/* Daily Budget Cap */}
      <div 
        style={{ 
          padding: '20px',
          backgroundColor: 'var(--bg-panel)',
          border: '1px solid var(--border-default)',
          borderRadius: '4px'
        }}
      >
        <div className="flex items-baseline justify-between" style={{ marginBottom: '12px' }}>
          <label 
            className="font-medium"
            style={{ 
              fontSize: 'var(--text-sm)',
              color: 'var(--text-primary)',
              letterSpacing: 'var(--tracking-normal)'
            }}
          >
            Daily Budget Cap
          </label>
          <div className="flex items-baseline gap-2">
            <span 
              style={{ 
                fontSize: 'var(--text-xs)',
                color: 'var(--text-tertiary)'
              }}
            >
              $
            </span>
            <input
              type="number"
              value={dailyCap}
              onChange={(e) => onUpdateDailyCap(Number(e.target.value))}
              min={1000}
              max={50000}
              step={500}
              className="font-mono"
              style={{
                width: '120px',
                padding: '8px 12px',
                fontSize: 'var(--text-sm)',
                color: 'var(--text-primary)',
                backgroundColor: 'var(--bg-elevated)',
                border: '1px solid var(--border-default)',
                borderRadius: '4px',
                textAlign: 'right',
                outline: 'none'
              }}
            />
          </div>
        </div>
        <p 
          style={{ 
            fontSize: 'var(--text-xs)',
            color: 'var(--text-tertiary)',
            lineHeight: '1.6'
          }}
        >
          Maximum total value of all interventions approved in a single day. Hard limit enforced by system.
        </p>
      </div>

      {/* Shift-Level Caps */}
      <div 
        style={{ 
          padding: '16px 20px',
          backgroundColor: 'var(--bg-panel)',
          border: '1px solid var(--border-default)',
          borderRadius: '4px'
        }}
      >
        <h4 
          className="font-medium uppercase"
          style={{ 
            fontSize: 'var(--text-xs)',
            color: 'var(--text-secondary)',
            letterSpacing: 'var(--tracking-wide)',
            marginBottom: '12px'
          }}
        >
          Per-Shift Budget Caps
        </h4>
        
        {/* Morning Shift */}
        <div className="flex items-baseline justify-between" style={{ marginBottom: '10px' }}>
          <label 
            style={{ 
              fontSize: 'var(--text-xs)',
              color: 'var(--text-secondary)',
              letterSpacing: 'var(--tracking-normal)'
            }}
          >
            Morning Shift (6:00 AM – 2:00 PM)
          </label>
          <div className="flex items-baseline gap-2">
            <span 
              style={{ 
                fontSize: 'var(--text-xs)',
                color: 'var(--text-tertiary)'
              }}
            >
              $
            </span>
            <input
              type="number"
              value={morningShiftCap}
              onChange={(e) => onUpdateShiftCaps(Number(e.target.value), afternoonShiftCap, eveningShiftCap)}
              min={0}
              max={dailyCap}
              step={100}
              className="font-mono"
              style={{
                width: '100px',
                padding: '6px 10px',
                fontSize: 'var(--text-sm)',
                color: 'var(--text-primary)',
                backgroundColor: 'var(--bg-elevated)',
                border: '1px solid var(--border-default)',
                borderRadius: '4px',
                textAlign: 'right',
                outline: 'none'
              }}
            />
          </div>
        </div>

        {/* Afternoon Shift */}
        <div className="flex items-baseline justify-between" style={{ marginBottom: '10px' }}>
          <label 
            style={{ 
              fontSize: 'var(--text-xs)',
              color: 'var(--text-secondary)',
              letterSpacing: 'var(--tracking-normal)'
            }}
          >
            Afternoon Shift (2:00 PM – 10:00 PM)
          </label>
          <div className="flex items-baseline gap-2">
            <span 
              style={{ 
                fontSize: 'var(--text-xs)',
                color: 'var(--text-tertiary)'
              }}
            >
              $
            </span>
            <input
              type="number"
              value={afternoonShiftCap}
              onChange={(e) => onUpdateShiftCaps(morningShiftCap, Number(e.target.value), eveningShiftCap)}
              min={0}
              max={dailyCap}
              step={100}
              className="font-mono"
              style={{
                width: '100px',
                padding: '6px 10px',
                fontSize: 'var(--text-sm)',
                color: 'var(--text-primary)',
                backgroundColor: 'var(--bg-elevated)',
                border: '1px solid var(--border-default)',
                borderRadius: '4px',
                textAlign: 'right',
                outline: 'none'
              }}
            />
          </div>
        </div>

        {/* Evening Shift */}
        <div className="flex items-baseline justify-between" style={{ marginBottom: '12px' }}>
          <label 
            style={{ 
              fontSize: 'var(--text-xs)',
              color: 'var(--text-secondary)',
              letterSpacing: 'var(--tracking-normal)'
            }}
          >
            Evening Shift (10:00 PM – 6:00 AM)
          </label>
          <div className="flex items-baseline gap-2">
            <span 
              style={{ 
                fontSize: 'var(--text-xs)',
                color: 'var(--text-tertiary)'
              }}
            >
              $
            </span>
            <input
              type="number"
              value={eveningShiftCap}
              onChange={(e) => onUpdateShiftCaps(morningShiftCap, afternoonShiftCap, Number(e.target.value))}
              min={0}
              max={dailyCap}
              step={100}
              className="font-mono"
              style={{
                width: '100px',
                padding: '6px 10px',
                fontSize: 'var(--text-sm)',
                color: 'var(--text-primary)',
                backgroundColor: 'var(--bg-elevated)',
                border: '1px solid var(--border-default)',
                borderRadius: '4px',
                textAlign: 'right',
                outline: 'none'
              }}
            />
          </div>
        </div>

        {/* Allocation Summary */}
        <div 
          style={{ 
            padding: '12px 16px',
            backgroundColor: 'var(--bg-elevated)',
            borderRadius: '2px',
            borderTop: '1px solid var(--border-subtle)'
          }}
        >
          <div className="flex items-baseline justify-between">
            <span 
              className="uppercase"
              style={{ 
                fontSize: 'var(--text-2xs)',
                color: 'var(--text-quaternary)',
                letterSpacing: 'var(--tracking-wider)',
                fontWeight: 500
              }}
            >
              Total Shift Allocation:
            </span>
            <span 
              className="font-mono"
              style={{ 
                fontSize: 'var(--text-sm)',
                color: isOverAllocated ? 'var(--semantic-critical)' : 'var(--text-tertiary)'
              }}
            >
              ${totalShiftCaps.toLocaleString()} / ${dailyCap.toLocaleString()}
            </span>
          </div>
          {isOverAllocated && (
            <p 
              style={{ 
                fontSize: 'var(--text-2xs)',
                color: 'var(--semantic-critical)',
                marginTop: '8px',
                lineHeight: '1.5'
              }}
            >
              Shift caps exceed daily budget. System will enforce daily limit.
            </p>
          )}
        </div>
      </div>

      {/* Impact Hint */}
      <div 
        className="flex items-start gap-2"
        style={{ 
          fontSize: 'var(--text-2xs)',
          color: 'var(--text-quaternary)'
        }}
      >
        <span style={{ opacity: 0.5, marginTop: '2px' }}>→</span>
        <span style={{ lineHeight: '1.5' }}>Shift caps provide predictable budget distribution; unused shift budget does not carry forward</span>
      </div>
    </div>
  );
}

// Numeric Setting Component
interface NumericSettingProps {
  label: string;
  description: string;
  value: number;
  min: number;
  max: number;
  step: number;
  unit: string;
  impactHint: string;
  onChange: (value: number) => void;
}

function NumericSetting({ label, description, value, min, max, step, unit, impactHint, onChange }: NumericSettingProps) {
  return (
    <div 
      className="space-y-3"
      style={{ 
        padding: '20px 0',
        borderBottom: '1px solid var(--border-subtle)'
      }}
    >
      {/* Label and Value */}
      <div className="flex items-baseline justify-between">
        <h3 
          className="font-medium"
          style={{ 
            fontSize: 'var(--text-sm)',
            color: 'var(--text-primary)',
            letterSpacing: 'var(--tracking-normal)'
          }}
        >
          {label}
        </h3>
        <div className="flex items-baseline gap-2">
          {unit === '$' && (
            <span 
              style={{ 
                fontSize: 'var(--text-xs)',
                color: 'var(--text-tertiary)'
              }}
            >
              {unit}
            </span>
          )}
          <input
            type="number"
            value={value}
            onChange={(e) => onChange(Number(e.target.value))}
            min={min}
            max={max}
            step={step}
            className="font-mono"
            style={{
              width: '100px',
              padding: '8px 12px',
              fontSize: 'var(--text-sm)',
              color: 'var(--text-primary)',
              backgroundColor: 'transparent',
              border: '1px solid var(--border-default)',
              borderRadius: '6px',
              textAlign: 'right',
              outline: 'none'
            }}
          />
          {unit !== '$' && (
            <span 
              style={{ 
                fontSize: 'var(--text-xs)',
                color: 'var(--text-tertiary)'
              }}
            >
              {unit}
            </span>
          )}
        </div>
      </div>

      {/* Description */}
      <p 
        style={{ 
          fontSize: 'var(--text-xs)',
          color: 'var(--text-tertiary)',
          lineHeight: 'var(--leading-relaxed)'
        }}
      >
        {description}
      </p>

      {/* Impact Hint */}
      <div 
        className="flex items-start gap-2"
        style={{ 
          fontSize: 'var(--text-2xs)',
          color: 'var(--text-quaternary)',
          marginTop: '12px'
        }}
      >
        <span style={{ opacity: 0.5, marginTop: '2px' }}>→</span>
        <span style={{ lineHeight: '1.5' }}>{impactHint}</span>
      </div>
    </div>
  );
}

// Allocation Rules Component
interface AllocationRulesProps {
  softValuePercent: number;
  onUpdateSoftPercent: (value: number) => void;
}

function AllocationRules({ softValuePercent, onUpdateSoftPercent }: AllocationRulesProps) {
  const cashPercent = 100 - softValuePercent;

  return (
    <div 
      className="space-y-4"
      style={{ 
        padding: '18px 24px',
        backgroundColor: 'var(--bg-elevated)',
        border: '1px solid var(--border-subtle)',
        borderRadius: '4px'
      }}
    >
      {/* Header */}
      <div>
        <h3 
          className="font-medium"
          style={{ 
            fontSize: 'var(--text-sm)',
            color: 'var(--text-primary)',
            letterSpacing: 'var(--tracking-normal)',
            marginBottom: '8px'
          }}
        >
          Soft vs Cash Allocation
        </h3>
        <p 
          style={{ 
            fontSize: 'var(--text-xs)',
            color: 'var(--text-tertiary)',
            lineHeight: 'var(--leading-relaxed)'
          }}
        >
          Define preference for low-cost amenities versus cash equivalents
        </p>
      </div>

      {/* Allocation Split */}
      <div 
        style={{ 
          padding: '20px',
          backgroundColor: 'var(--bg-panel)',
          border: '1px solid var(--border-default)',
          borderRadius: '4px'
        }}
      >
        <div className="flex items-baseline justify-between" style={{ marginBottom: '16px' }}>
          <div style={{ flex: 1 }}>
            <h4 
              className="font-medium uppercase"
              style={{ 
                fontSize: 'var(--text-xs)',
                color: 'var(--text-secondary)',
                letterSpacing: 'var(--tracking-wide)',
                marginBottom: '6px'
              }}
            >
              Soft Value (Amenities)
            </h4>
            <p 
              style={{ 
                fontSize: 'var(--text-2xs)',
                color: 'var(--text-tertiary)',
                lineHeight: '1.5'
              }}
            >
              Spa, Dining, Beverage, Room Upgrades
            </p>
          </div>
          <span 
            className="font-mono"
            style={{ 
              fontSize: 'var(--text-lg)',
              color: 'var(--text-primary)',
              fontWeight: 600
            }}
          >
            {softValuePercent}%
          </span>
        </div>

        <input
          type="range"
          min={0}
          max={100}
          step={5}
          value={softValuePercent}
          onChange={(e) => onUpdateSoftPercent(Number(e.target.value))}
          style={{
            width: '100%',
            height: '4px',
            borderRadius: '2px',
            background: 'var(--border-default)',
            outline: 'none',
            appearance: 'none',
            WebkitAppearance: 'none',
            cursor: 'pointer',
            marginBottom: '16px'
          }}
        />

        <div className="flex items-baseline justify-between">
          <div style={{ flex: 1 }}>
            <h4 
              className="font-medium uppercase"
              style={{ 
                fontSize: 'var(--text-xs)',
                color: 'var(--text-secondary)',
                letterSpacing: 'var(--tracking-wide)',
                marginBottom: '6px'
              }}
            >
              Cash Equivalent
            </h4>
            <p 
              style={{ 
                fontSize: 'var(--text-2xs)',
                color: 'var(--text-tertiary)',
                lineHeight: '1.5'
              }}
            >
              Gaming Credit, Comp, Direct Value
            </p>
          </div>
          <span 
            className="font-mono"
            style={{ 
              fontSize: 'var(--text-lg)',
              color: 'var(--text-primary)',
              fontWeight: 600
            }}
          >
            {cashPercent}%
          </span>
        </div>
      </div>

      {/* Explanation */}
      <div 
        style={{ 
          padding: '16px',
          backgroundColor: 'var(--bg-base)',
          borderRadius: '2px'
        }}
      >
        <p 
          style={{ 
            fontSize: 'var(--text-xs)',
            color: 'var(--text-tertiary)',
            lineHeight: '1.6'
          }}
        >
          System will prefer interventions matching this allocation ratio. Soft value interventions typically have lower marginal cost and encourage property engagement. Cash equivalents have predictable cost but may not drive additional spend.
        </p>
      </div>

      {/* Impact Hint */}
      <div 
        className="flex items-start gap-2"
        style={{ 
          fontSize: 'var(--text-2xs)',
          color: 'var(--text-quaternary)'
        }}
      >
        <span style={{ opacity: 0.5, marginTop: '2px' }}>→</span>
        <span style={{ lineHeight: '1.5' }}>Higher soft value percentage reduces effective cost per intervention while maintaining guest satisfaction</span>
      </div>
    </div>
  );
}

// Confidence Tiers Component
interface ConfidenceTiersProps {
  suggestOnlyThreshold: number;
  humanApprovalThreshold: number;
  autonomousEnabled: boolean;
  onUpdateThresholds: (suggestOnly: number, humanApproval: number) => void;
  onToggleAutonomous: (enabled: boolean) => void;
}

function ConfidenceTiers({ suggestOnlyThreshold, humanApprovalThreshold, autonomousEnabled, onUpdateThresholds, onToggleAutonomous }: ConfidenceTiersProps) {
  return (
    <div 
      className="space-y-5"
      style={{ 
        padding: '18px 24px',
        backgroundColor: 'var(--bg-elevated)',
        border: '1px solid var(--border-subtle)',
        borderRadius: '4px'
      }}
    >
      {/* Header */}
      <div>
        <h3 
          className="font-medium"
          style={{ 
            fontSize: 'var(--text-sm)',
            color: 'var(--text-primary)',
            letterSpacing: 'var(--tracking-normal)',
            marginBottom: '8px'
          }}
        >
          Decision Confidence Tiers
        </h3>
        <p 
          style={{ 
            fontSize: 'var(--text-xs)',
            color: 'var(--text-tertiary)',
            lineHeight: 'var(--leading-relaxed)'
          }}
        >
          Define how the system behaves at different confidence levels
        </p>
      </div>

      {/* Tier 1: Information Only */}
      <div 
        style={{ 
          padding: '16px 20px',
          backgroundColor: 'var(--bg-panel)',
          border: '1px solid var(--border-default)',
          borderRadius: '4px'
        }}
      >
        <div style={{ marginBottom: '10px' }}>
          <h4 
            className="font-medium uppercase"
            style={{ 
              fontSize: 'var(--text-xs)',
              color: 'var(--text-secondary)',
              letterSpacing: 'var(--tracking-wide)',
              marginBottom: '6px'
            }}
          >
            Tier 1: Information Only
          </h4>
          <p 
            className="font-mono"
            style={{ 
              fontSize: 'var(--text-xs)',
              color: 'var(--text-tertiary)',
              marginBottom: '12px'
            }}
          >
            Below {suggestOnlyThreshold}% confidence
          </p>
          <p 
            style={{ 
              fontSize: 'var(--text-xs)',
              color: 'var(--text-tertiary)',
              lineHeight: '1.6'
            }}
          >
            The system identifies a pattern but does not recommend action. Operator may review but no suggestion is made. Used for low-certainty observations where more data is needed.
          </p>
        </div>
        <div 
          style={{ 
            marginTop: '16px',
            padding: '12px 16px',
            backgroundColor: 'var(--bg-elevated)',
            borderRadius: '2px'
          }}
        >
          <span 
            className="uppercase"
            style={{ 
              fontSize: 'var(--text-2xs)',
              color: 'var(--text-quaternary)',
              letterSpacing: 'var(--tracking-wider)',
              fontWeight: 500
            }}
          >
            Consequence:
          </span>
          <span 
            style={{ 
              fontSize: 'var(--text-xs)',
              color: 'var(--text-tertiary)',
              marginLeft: '8px'
            }}
          >
            Displayed as informational alert only
          </span>
        </div>
      </div>

      {/* Threshold Control */}
      <div style={{ padding: '0 20px' }}>
        <label 
          className="font-mono"
          style={{ 
            fontSize: 'var(--text-xs)',
            color: 'var(--text-secondary)',
            marginBottom: '8px',
            display: 'block'
          }}
        >
          Suggestion Threshold: {suggestOnlyThreshold}%
        </label>
        <input
          type="range"
          min={50}
          max={85}
          step={5}
          value={suggestOnlyThreshold}
          onChange={(e) => onUpdateThresholds(Number(e.target.value), humanApprovalThreshold)}
          style={{
            width: '100%',
            height: '4px',
            borderRadius: '2px',
            background: 'var(--border-default)',
            outline: 'none',
            appearance: 'none',
            WebkitAppearance: 'none',
            cursor: 'pointer'
          }}
        />
      </div>

      {/* Tier 2: Suggest with Approval Required */}
      <div 
        style={{ 
          padding: '16px 20px',
          backgroundColor: 'var(--bg-panel)',
          border: '1px solid var(--border-default)',
          borderRadius: '4px'
        }}
      >
        <div style={{ marginBottom: '10px' }}>
          <h4 
            className="font-medium uppercase"
            style={{ 
              fontSize: 'var(--text-xs)',
              color: 'var(--text-secondary)',
              letterSpacing: 'var(--tracking-wide)',
              marginBottom: '6px'
            }}
          >
            Tier 2: Suggest with Approval Required
          </h4>
          <p 
            className="font-mono"
            style={{ 
              fontSize: 'var(--text-xs)',
              color: 'var(--text-tertiary)',
              marginBottom: '12px'
            }}
          >
            {suggestOnlyThreshold}% to {humanApprovalThreshold}% confidence
          </p>
          <p 
            style={{ 
              fontSize: 'var(--text-xs)',
              color: 'var(--text-tertiary)',
              lineHeight: '1.6'
            }}
          >
            The system recommends a specific intervention but requires operator approval before execution. Provides full context and predicted outcomes. Operator must explicitly approve or dismiss.
          </p>
        </div>
        <div 
          style={{ 
            marginTop: '16px',
            padding: '12px 16px',
            backgroundColor: 'var(--bg-elevated)',
            borderRadius: '2px'
          }}
        >
          <span 
            className="uppercase"
            style={{ 
              fontSize: 'var(--text-2xs)',
              color: 'var(--text-quaternary)',
              letterSpacing: 'var(--tracking-wider)',
              fontWeight: 500
            }}
          >
            Consequence:
          </span>
          <span 
            style={{ 
              fontSize: 'var(--text-xs)',
              color: 'var(--text-tertiary)',
              marginLeft: '8px'
            }}
          >
            Intervention queued; waits for human approval
          </span>
        </div>
      </div>

      {/* Threshold Control for Autonomous */}
      {autonomousEnabled && (
        <>
          <div style={{ padding: '0 20px' }}>
            <label 
              className="font-mono"
              style={{ 
                fontSize: 'var(--text-xs)',
                color: 'var(--text-secondary)',
                marginBottom: '8px',
                display: 'block'
              }}
            >
              Autonomous Execution Threshold: {humanApprovalThreshold}%
            </label>
            <input
              type="range"
              min={70}
              max={95}
              step={1}
              value={humanApprovalThreshold}
              onChange={(e) => onUpdateThresholds(suggestOnlyThreshold, Number(e.target.value))}
              style={{
                width: '100%',
                height: '4px',
                borderRadius: '2px',
                background: 'var(--border-default)',
                outline: 'none',
                appearance: 'none',
                WebkitAppearance: 'none',
                cursor: 'pointer'
              }}
            />
          </div>

          {/* Tier 3: Autonomous Execution */}
          <div 
            style={{ 
              padding: '16px 20px',
              backgroundColor: 'var(--bg-panel)',
              border: '1px solid var(--border-default)',
              borderRadius: '4px'
            }}
          >
            <div style={{ marginBottom: '10px' }}>
              <h4 
                className="font-medium uppercase"
                style={{ 
                  fontSize: 'var(--text-xs)',
                  color: 'var(--text-secondary)',
                  letterSpacing: 'var(--tracking-wide)',
                  marginBottom: '6px'
                }}
              >
                Tier 3: Autonomous Execution
              </h4>
              <p 
                className="font-mono"
                style={{ 
                  fontSize: 'var(--text-xs)',
                  color: 'var(--text-tertiary)',
                  marginBottom: '12px'
                }}
              >
                Above {humanApprovalThreshold}% confidence
              </p>
              <p 
                style={{ 
                  fontSize: 'var(--text-xs)',
                  color: 'var(--text-tertiary)',
                  lineHeight: '1.6'
                }}
              >
                The system automatically approves and executes the intervention without human approval. Reserved for high-confidence decisions with proven track records. Operator is notified after execution.
              </p>
            </div>
            <div 
              style={{ 
                marginTop: '16px',
                padding: '12px 16px',
                backgroundColor: 'var(--bg-elevated)',
                borderRadius: '2px'
              }}
            >
              <span 
                className="uppercase"
                style={{ 
                  fontSize: 'var(--text-2xs)',
                  color: 'var(--text-quaternary)',
                  letterSpacing: 'var(--tracking-wider)',
                  fontWeight: 500
                }}
              >
                Consequence:
              </span>
              <span 
                style={{ 
                  fontSize: 'var(--text-xs)',
                  color: 'var(--text-tertiary)',
                  marginLeft: '8px'
                }}
              >
                Intervention executed immediately; operator notified
              </span>
            </div>
          </div>
        </>
      )}

      {/* Autonomous Toggle */}
      <div 
        style={{ 
          padding: '16px 20px',
          backgroundColor: 'var(--bg-base)',
          border: '1px solid var(--border-default)',
          borderRadius: '4px'
        }}
      >
        <div className="flex items-center justify-between">
          <div style={{ flex: 1 }}>
            <h4 
              className="font-medium"
              style={{ 
                fontSize: 'var(--text-sm)',
                color: 'var(--text-primary)',
                letterSpacing: 'var(--tracking-normal)',
                marginBottom: '6px'
              }}
            >
              Enable Autonomous Execution
            </h4>
            <p 
              style={{ 
                fontSize: 'var(--text-xs)',
                color: 'var(--text-tertiary)',
                lineHeight: '1.6'
              }}
            >
              Allow the system to execute high-confidence interventions without human approval
            </p>
          </div>
          <button
            onClick={() => onToggleAutonomous(!autonomousEnabled)}
            className="transition-all"
            style={{
              width: '48px',
              height: '24px',
              borderRadius: '12px',
              backgroundColor: autonomousEnabled ? 'var(--accent-indigo)' : 'var(--border-default)',
              border: 'none',
              cursor: 'pointer',
              position: 'relative',
              padding: 0,
              marginLeft: '20px',
              flexShrink: 0
            }}
          >
            <span
              className="transition-all"
              style={{
                width: '20px',
                height: '20px',
                borderRadius: '50%',
                backgroundColor: 'var(--bg-primary)',
                display: 'block',
                position: 'absolute',
                top: '2px',
                left: autonomousEnabled ? '26px' : '2px',
                transition: 'left 0.2s ease'
              }}
            />
          </button>
        </div>
      </div>

      {/* Impact Hint */}
      <div 
        className="flex items-start gap-2"
        style={{ 
          fontSize: 'var(--text-2xs)',
          color: 'var(--text-quaternary)',
          marginTop: '12px'
        }}
      >
        <span style={{ opacity: 0.5, marginTop: '2px' }}>→</span>
        <span style={{ lineHeight: '1.5' }}>Changes to these thresholds affect all future decisions; existing queued decisions are not affected</span>
      </div>
    </div>
  );
}

// Confirmation Modal Component
interface ConfirmationModalProps {
  action: 'save' | 'discard' | null;
  hasHighImpact: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

function ConfirmationModal({ action, hasHighImpact, onConfirm, onCancel }: ConfirmationModalProps) {
  if (!action) return null;

  const isSave = action === 'save';
  const title = isSave ? 'Save Configuration Changes?' : 'Discard Changes?';
  const message = isSave
    ? hasHighImpact
      ? 'You are about to save changes that will significantly impact system behavior. These changes will take effect immediately and apply to all future guest alerts.'
      : 'Your changes will be saved and take effect immediately for all future guest alerts.'
    : 'Your recent changes will be discarded. This action cannot be undone.';

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.75)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1000
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onCancel();
      }}
    >
      <div
        style={{
          width: '480px',
          backgroundColor: 'var(--bg-elevated)',
          border: '1px solid var(--border-default)',
          borderRadius: '6px',
          boxShadow: '0 20px 60px rgba(0, 0, 0, 0.5)'
        }}
      >
        {/* Header */}
        <div
          style={{
            padding: '24px 28px',
            borderBottom: '1px solid var(--border-subtle)'
          }}
        >
          <h3
            className="font-medium"
            style={{
              fontSize: 'var(--text-base)',
              color: 'var(--text-primary)',
              letterSpacing: 'var(--tracking-normal)',
              marginBottom: '8px'
            }}
          >
            {title}
          </h3>
          <p
            style={{
              fontSize: 'var(--text-sm)',
              color: 'var(--text-secondary)',
              lineHeight: 'var(--leading-relaxed)'
            }}
          >
            {message}
          </p>
        </div>

        {/* High Impact Notice */}
        {isSave && hasHighImpact && (
          <div
            style={{
              padding: '20px 28px',
              backgroundColor: 'var(--bg-base)',
              borderBottom: '1px solid var(--border-subtle)'
            }}
          >
            <div className="flex items-start gap-3">
              <span
                style={{
                  fontSize: 'var(--text-sm)',
                  color: 'var(--semantic-warning)',
                  marginTop: '2px'
                }}
              >
                ⚠
              </span>
              <div>
                <h4
                  className="font-medium"
                  style={{
                    fontSize: 'var(--text-xs)',
                    color: 'var(--text-secondary)',
                    letterSpacing: 'var(--tracking-normal)',
                    marginBottom: '6px'
                  }}
                >
                  High-Impact Changes Detected
                </h4>
                <ul
                  style={{
                    fontSize: 'var(--text-xs)',
                    color: 'var(--text-tertiary)',
                    lineHeight: '1.7',
                    paddingLeft: '18px'
                  }}
                >
                  <li>Review changes carefully before confirming</li>
                  <li>Consider testing in a controlled environment first</li>
                  <li>Monitor system behavior after deployment</li>
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* Actions */}
        <div
          style={{
            padding: '20px 28px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'flex-end',
            gap: '12px'
          }}
        >
          <button
            onClick={onCancel}
            className="font-medium rounded transition-all"
            style={{
              padding: '10px 24px',
              fontSize: 'var(--text-sm)',
              color: 'var(--text-secondary)',
              backgroundColor: 'transparent',
              border: '1px solid var(--border-default)',
              cursor: 'pointer',
              letterSpacing: 'var(--tracking-normal)'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = 'var(--bg-panel)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'transparent';
            }}
          >
            Cancel
          </button>

          <button
            onClick={onConfirm}
            className="font-medium rounded transition-all"
            style={{
              padding: '10px 24px',
              fontSize: 'var(--text-sm)',
              color: '#ffffff',
              backgroundColor: isSave ? 'var(--accent-indigo)' : 'var(--semantic-critical)',
              border: 'none',
              cursor: 'pointer',
              letterSpacing: 'var(--tracking-normal)',
              fontWeight: 600
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.opacity = '0.85';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.opacity = '1';
            }}
          >
            {isSave ? 'Confirm & Save' : 'Discard Changes'}
          </button>
        </div>
      </div>
    </div>
  );
}