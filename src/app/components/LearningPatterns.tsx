import { CheckCircle2, AlertCircle, TrendingDown } from 'lucide-react';

interface InsightCardProps {
  title: string;
  icon: 'success' | 'warning' | 'failure';
  insights: string[];
  summary: string;
}

function InsightCard({ title, icon, insights, summary }: InsightCardProps) {
  const iconColor = icon === 'success' 
    ? 'var(--semantic-healthy)' 
    : icon === 'warning' 
      ? 'var(--semantic-caution)' 
      : 'var(--semantic-critical)';

  const IconComponent = icon === 'success' 
    ? CheckCircle2 
    : icon === 'warning' 
      ? AlertCircle 
      : TrendingDown;

  return (
    <div 
      className="rounded px-6 py-5"
      style={{
        backgroundColor: 'var(--bg-elevated)',
        border: '1px solid var(--border-subtle)'
      }}
    >
      {/* Header */}
      <div className="flex items-start gap-3 mb-4">
        <div 
          style={{
            marginTop: '2px',
            flexShrink: 0
          }}
        >
          <IconComponent 
            style={{ 
              width: '18px', 
              height: '18px', 
              color: iconColor,
              opacity: 0.9
            }} 
          />
        </div>
        <div className="flex-1">
          <h3 
            className="font-medium mb-1"
            style={{
              fontSize: 'var(--text-base)',
              color: 'var(--text-primary)',
              lineHeight: '1.4'
            }}
          >
            {title}
          </h3>
          <p 
            style={{
              fontSize: 'var(--text-sm)',
              color: 'var(--text-tertiary)',
              lineHeight: '1.5'
            }}
          >
            {summary}
          </p>
        </div>
      </div>

      {/* Insights */}
      <div 
        className="pl-8"
        style={{
          borderLeft: '2px solid var(--border-subtle)',
          marginLeft: '8px'
        }}
      >
        <ul className="space-y-2.5">
          {insights.map((insight, index) => (
            <li 
              key={index}
              style={{
                fontSize: 'var(--text-sm)',
                color: 'var(--text-secondary)',
                lineHeight: '1.6',
                position: 'relative',
                paddingLeft: '0'
              }}
            >
              {insight}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

interface LearningPatternsProps {
  selectedDate: string;
}

export function LearningPatterns({ selectedDate }: LearningPatternsProps) {
  return (
    <div className="space-y-6">
      {/* Section Header */}
      <div>
        <h2 
          className="font-medium mb-2"
          style={{
            fontSize: 'var(--text-lg)',
            color: 'var(--text-primary)'
          }}
        >
          Learning & Patterns
        </h2>
        <p 
          className="font-mono uppercase"
          style={{
            fontSize: 'var(--text-xs)',
            color: 'var(--text-quaternary)',
            letterSpacing: 'var(--tracking-wide)'
          }}
        >
          Insights from {selectedDate}
        </p>
      </div>

      {/* Insight Cards Grid */}
      <div className="grid grid-cols-1 gap-4">
        {/* Most Effective Interventions */}
        <InsightCard
          title="Most Effective Interventions"
          icon="success"
          summary="Timing and context mattered more than cost. Spa credits during losing streaks showed highest conversion."
          insights={[
            "Spa credits ($100) recovered 73% of guests during late-afternoon exit risk (12 of 16 cases)",
            "Beverage service worked best for short-duration bleeding states — 8 of 10 guests stayed 2+ hours longer",
            "Room upgrades underperformed when offered after the guest had already decided to leave (2 of 6 success)",
            "Dining vouchers showed mixed results: effective for couples (5 of 7), less so for solo guests (2 of 8)"
          ]}
        />

        {/* Common Failure Patterns */}
        <InsightCard
          title="Common Failure Patterns"
          icon="warning"
          summary="Several interventions failed due to poor timing or mismatch between guest state and offer type."
          insights={[
            "Intervening too late: 6 guests left within 20 minutes of receiving an offer, suggesting the decision was already made",
            "Over-intervention: 3 guests who received multiple offers in quick succession left earlier than baseline",
            "Wrong match: High-value room upgrades offered to day-trip guests who weren't staying overnight (4 cases)",
            "Missing context: Beverage service offered to guests who were already at the bar showed no impact (3 cases)"
          ]}
        />

        {/* Where Inaction Led to Early Exit */}
        <InsightCard
          title="Where Inaction Led to Early Exit"
          icon="failure"
          summary="Several guests showed clear turning points but received no intervention. Most left within the hour."
          insights={[
            "9 guests detected with exit risk received no intervention — 7 left within 45 minutes, average loss ~$1,240 per guest",
            "4 guests in bleeding state for 30+ minutes with no offer — all transitioned to exit risk, 3 departed early",
            "Pattern: Guests who checked their phone 3+ times in a 10-minute window during a loss (5 cases, all left)",
            "Late-night exits: 6 guests between 2–4am showed exit signals but were not flagged for intervention until too late"
          ]}
        />

        {/* Meta-Learning */}
        <div 
          className="rounded px-6 py-5"
          style={{
            backgroundColor: 'var(--bg-panel)',
            border: '1px solid var(--border-default)'
          }}
        >
          <h3 
            className="font-medium mb-3"
            style={{
              fontSize: 'var(--text-sm)',
              color: 'var(--text-secondary)',
              textTransform: 'uppercase',
              letterSpacing: 'var(--tracking-wide)'
            }}
          >
            Recommended Next Steps
          </h3>
          <div className="space-y-2">
            <p 
              style={{
                fontSize: 'var(--text-sm)',
                color: 'var(--text-tertiary)',
                lineHeight: '1.6'
              }}
            >
              • <span style={{ color: 'var(--text-secondary)' }}>Refine timing windows:</span> Test intervening 5–10 minutes earlier when exit risk is first detected
            </p>
            <p 
              style={{
                fontSize: 'var(--text-sm)',
                color: 'var(--text-tertiary)',
                lineHeight: '1.6'
              }}
            >
              • <span style={{ color: 'var(--text-secondary)' }}>Context matching:</span> Cross-reference guest profile (overnight vs. day-trip) before selecting offer type
            </p>
            <p 
              style={{
                fontSize: 'var(--text-sm)',
                color: 'var(--text-tertiary)',
                lineHeight: '1.6'
              }}
            >
              • <span style={{ color: 'var(--text-secondary)' }}>Night shift coverage:</span> Review late-night detection thresholds and alert routing for 2–4am period
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
