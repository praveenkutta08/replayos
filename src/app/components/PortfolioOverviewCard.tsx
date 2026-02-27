interface PortfolioOverviewCardProps {
  label: string;
  value: string | number;
  subtitle?: string;
  valueColor?: string;
  size?: 'default' | 'large';
}

export function PortfolioOverviewCard({ 
  label, 
  value, 
  subtitle,
  valueColor = 'var(--text-primary)',
  size = 'default'
}: PortfolioOverviewCardProps) {
  return (
    <div 
      className="p-5"
      style={{
        backgroundColor: 'transparent',
        borderBottom: '1px solid var(--border-subtle)'
      }}
    >
      {/* Label */}
      <div 
        className="font-mono uppercase mb-3"
        style={{
          fontSize: 'var(--text-2xs)',
          color: 'var(--text-quaternary)',
          letterSpacing: 'var(--tracking-wide)',
          fontWeight: 500
        }}
      >
        {label}
      </div>

      {/* Value */}
      <div 
        className="font-mono"
        style={{
          fontSize: size === 'large' ? '36px' : '32px',
          color: valueColor,
          fontWeight: 600,
          lineHeight: 1,
          marginBottom: subtitle ? '10px' : '0'
        }}
      >
        {value}
      </div>

      {/* Subtitle / Context */}
      {subtitle && (
        <div 
          style={{
            fontSize: 'var(--text-xs)',
            color: 'var(--text-tertiary)',
            fontWeight: 400,
            lineHeight: 1.4
          }}
        >
          {subtitle}
        </div>
      )}
    </div>
  );
}