import { X } from 'lucide-react';

interface FilterPanelProps {
  filters: {
    state: string;
    turningPoint: string;
    intervention: string;
    outcome: string;
  };
  onFilterChange: (filterKey: string, value: string) => void;
  onClearFilters: () => void;
  activeFilterCount: number;
}

export function FilterPanel({ 
  filters, 
  onFilterChange, 
  onClearFilters,
  activeFilterCount 
}: FilterPanelProps) {
  return (
    <div 
      className="px-5 py-4"
      style={{
        backgroundColor: 'transparent',
        borderBottom: '1px solid var(--border-subtle)'
      }}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <h3 
            className="font-mono uppercase"
            style={{
              fontSize: 'var(--text-xs)',
              color: 'var(--text-secondary)',
              letterSpacing: 'var(--tracking-wide)',
              fontWeight: 600
            }}
          >
            Filters
          </h3>
          {activeFilterCount > 0 && (
            <div 
              className="font-mono rounded-full flex items-center justify-center"
              style={{
                fontSize: 'var(--text-2xs)',
                color: 'var(--text-primary)',
                backgroundColor: 'var(--bg-panel)',
                border: '1px solid var(--border-default)',
                minWidth: '20px',
                height: '20px',
                padding: '0 6px',
                fontWeight: 600
              }}
            >
              {activeFilterCount}
            </div>
          )}
        </div>

        {/* Clear All Button */}
        {activeFilterCount > 0 && (
          <button
            onClick={onClearFilters}
            className="flex items-center gap-1.5 px-2 py-1 rounded"
            style={{
              fontSize: 'var(--text-2xs)',
              color: 'var(--text-tertiary)',
              border: '1px solid var(--border-default)',
              backgroundColor: 'transparent',
              cursor: 'pointer',
              transition: 'color 0.15s ease, border-color 0.15s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = 'var(--text-secondary)';
              e.currentTarget.style.borderColor = 'var(--border-emphasis)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = 'var(--text-tertiary)';
              e.currentTarget.style.borderColor = 'var(--border-default)';
            }}
          >
            <X style={{ width: '10px', height: '10px' }} />
            <span className="uppercase font-mono" style={{ letterSpacing: 'var(--tracking-wide)' }}>
              Clear
            </span>
          </button>
        )}
      </div>

      {/* Filter Grid */}
      <div className="grid grid-cols-4 gap-3">
        {/* Guest State Filter */}
        <div>
          <label 
            className="block font-mono uppercase mb-1.5"
            style={{
              fontSize: 'var(--text-2xs)',
              color: 'var(--text-quaternary)',
              letterSpacing: 'var(--tracking-wide)',
              fontWeight: 500
            }}
          >
            Guest State
          </label>
          <select
            value={filters.state}
            onChange={(e) => onFilterChange('state', e.target.value)}
            className="w-full font-mono px-2.5 py-2 rounded"
            style={{
              fontSize: 'var(--text-xs)',
              backgroundColor: 'var(--bg-panel)',
              color: filters.state === 'all' ? 'var(--text-tertiary)' : 'var(--text-secondary)',
              border: '1px solid var(--border-default)',
              cursor: 'pointer',
              fontWeight: filters.state === 'all' ? 400 : 500
            }}
          >
            <option value="all">All States</option>
            <option value="HEALTHY">Healthy</option>
            <option value="BLEEDING">Bleeding</option>
            <option value="EXIT RISK">Exit Risk</option>
          </select>
        </div>

        {/* Turning Point Filter */}
        <div>
          <label 
            className="block font-mono uppercase mb-1.5"
            style={{
              fontSize: 'var(--text-2xs)',
              color: 'var(--text-quaternary)',
              letterSpacing: 'var(--tracking-wide)',
              fontWeight: 500
            }}
          >
            Turning Point
          </label>
          <select
            value={filters.turningPoint}
            onChange={(e) => onFilterChange('turningPoint', e.target.value)}
            className="w-full font-mono px-2.5 py-2 rounded"
            style={{
              fontSize: 'var(--text-xs)',
              backgroundColor: 'var(--bg-panel)',
              color: filters.turningPoint === 'all' ? 'var(--text-tertiary)' : 'var(--text-secondary)',
              border: '1px solid var(--border-default)',
              cursor: 'pointer',
              fontWeight: filters.turningPoint === 'all' ? 400 : 500
            }}
          >
            <option value="all">All</option>
            <option value="detected">Detected</option>
            <option value="missed">Missed</option>
          </select>
        </div>

        {/* Intervention Filter */}
        <div>
          <label 
            className="block font-mono uppercase mb-1.5"
            style={{
              fontSize: 'var(--text-2xs)',
              color: 'var(--text-quaternary)',
              letterSpacing: 'var(--tracking-wide)',
              fontWeight: 500
            }}
          >
            Intervention
          </label>
          <select
            value={filters.intervention}
            onChange={(e) => onFilterChange('intervention', e.target.value)}
            className="w-full font-mono px-2.5 py-2 rounded"
            style={{
              fontSize: 'var(--text-xs)',
              backgroundColor: 'var(--bg-panel)',
              color: filters.intervention === 'all' ? 'var(--text-tertiary)' : 'var(--text-secondary)',
              border: '1px solid var(--border-default)',
              cursor: 'pointer',
              fontWeight: filters.intervention === 'all' ? 400 : 500
            }}
          >
            <option value="all">All Types</option>
            <option value="spa">Spa Credit</option>
            <option value="dining">Dining Voucher</option>
            <option value="beverage">Beverage Service</option>
            <option value="room">Room Upgrade</option>
            <option value="none">None</option>
          </select>
        </div>

        {/* Outcome Filter */}
        <div>
          <label 
            className="block font-mono uppercase mb-1.5"
            style={{
              fontSize: 'var(--text-2xs)',
              color: 'var(--text-quaternary)',
              letterSpacing: 'var(--tracking-wide)',
              fontWeight: 500
            }}
          >
            Outcome
          </label>
          <select
            value={filters.outcome}
            onChange={(e) => onFilterChange('outcome', e.target.value)}
            className="w-full font-mono px-2.5 py-2 rounded"
            style={{
              fontSize: 'var(--text-xs)',
              backgroundColor: 'var(--bg-panel)',
              color: filters.outcome === 'all' ? 'var(--text-tertiary)' : 'var(--text-secondary)',
              border: '1px solid var(--border-default)',
              cursor: 'pointer',
              fontWeight: filters.outcome === 'all' ? 400 : 500
            }}
          >
            <option value="all">All Outcomes</option>
            <option value="recovered">Recovered</option>
            <option value="stayed">Stayed Longer</option>
            <option value="left">Left Early</option>
            <option value="continued">Continued Play</option>
          </select>
        </div>
      </div>

      {/* Active Filters Summary */}
      {activeFilterCount > 0 && (
        <div 
          className="mt-3 pt-3"
          style={{
            borderTop: '1px solid var(--border-subtle)'
          }}
        >
          <div className="flex flex-wrap gap-2">
            {filters.state !== 'all' && (
              <div 
                className="inline-flex items-center gap-1.5 px-2 py-1 rounded"
                style={{
                  fontSize: 'var(--text-2xs)',
                  backgroundColor: 'var(--bg-panel)',
                  border: '1px solid var(--border-default)',
                  color: 'var(--text-secondary)'
                }}
              >
                <span className="font-mono" style={{ opacity: 0.6 }}>State:</span>
                <span className="font-medium">{filters.state}</span>
                <button
                  onClick={() => onFilterChange('state', 'all')}
                  style={{
                    color: 'var(--text-quaternary)',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    background: 'none',
                    border: 'none',
                    padding: 0,
                    marginLeft: '2px'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = 'var(--text-primary)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = 'var(--text-quaternary)';
                  }}
                >
                  <X style={{ width: '10px', height: '10px' }} />
                </button>
              </div>
            )}

            {filters.turningPoint !== 'all' && (
              <div 
                className="inline-flex items-center gap-1.5 px-2 py-1 rounded"
                style={{
                  fontSize: 'var(--text-2xs)',
                  backgroundColor: 'var(--bg-panel)',
                  border: '1px solid var(--border-default)',
                  color: 'var(--text-secondary)'
                }}
              >
                <span className="font-mono" style={{ opacity: 0.6 }}>Turning Point:</span>
                <span className="font-medium">{filters.turningPoint}</span>
                <button
                  onClick={() => onFilterChange('turningPoint', 'all')}
                  style={{
                    color: 'var(--text-quaternary)',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    background: 'none',
                    border: 'none',
                    padding: 0,
                    marginLeft: '2px'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = 'var(--text-primary)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = 'var(--text-quaternary)';
                  }}
                >
                  <X style={{ width: '10px', height: '10px' }} />
                </button>
              </div>
            )}

            {filters.intervention !== 'all' && (
              <div 
                className="inline-flex items-center gap-1.5 px-2 py-1 rounded"
                style={{
                  fontSize: 'var(--text-2xs)',
                  backgroundColor: 'var(--bg-panel)',
                  border: '1px solid var(--border-default)',
                  color: 'var(--text-secondary)'
                }}
              >
                <span className="font-mono" style={{ opacity: 0.6 }}>Intervention:</span>
                <span className="font-medium">{filters.intervention}</span>
                <button
                  onClick={() => onFilterChange('intervention', 'all')}
                  style={{
                    color: 'var(--text-quaternary)',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    background: 'none',
                    border: 'none',
                    padding: 0,
                    marginLeft: '2px'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = 'var(--text-primary)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = 'var(--text-quaternary)';
                  }}
                >
                  <X style={{ width: '10px', height: '10px' }} />
                </button>
              </div>
            )}

            {filters.outcome !== 'all' && (
              <div 
                className="inline-flex items-center gap-1.5 px-2 py-1 rounded"
                style={{
                  fontSize: 'var(--text-2xs)',
                  backgroundColor: 'var(--bg-panel)',
                  border: '1px solid var(--border-default)',
                  color: 'var(--text-secondary)'
                }}
              >
                <span className="font-mono" style={{ opacity: 0.6 }}>Outcome:</span>
                <span className="font-medium">{filters.outcome}</span>
                <button
                  onClick={() => onFilterChange('outcome', 'all')}
                  style={{
                    color: 'var(--text-quaternary)',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    background: 'none',
                    border: 'none',
                    padding: 0,
                    marginLeft: '2px'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = 'var(--text-primary)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = 'var(--text-quaternary)';
                  }}
                >
                  <X style={{ width: '10px', height: '10px' }} />
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}