import { useState } from 'react';
import { PortfolioOverviewCard } from './PortfolioOverviewCard';
import { PortfolioReplayGrid } from './PortfolioReplayGrid';
import { FilterPanel } from './FilterPanel';
import { LearningPatterns } from './LearningPatterns';
import { GuestReplayModal } from './GuestReplayModal';

// Mock portfolio data
const portfolioData = [
  {
    id: 'G-7834',
    state: 'EXIT RISK' as const,
    stateColor: 'red' as const,
    turningPoint: true,
    intervention: 'Spa Credit – $100',
    outcome: 'Stayed 5hr longer',
    outcomeType: 'positive' as const,
    marginImpact: '+$1,840'
  },
  {
    id: 'G-5621',
    state: 'BLEEDING' as const,
    stateColor: 'amber' as const,
    turningPoint: true,
    intervention: 'Dinner Voucher – $150',
    outcome: 'Left early',
    outcomeType: 'negative' as const,
    marginImpact: '-$220'
  },
  {
    id: 'G-9012',
    state: 'HEALTHY' as const,
    stateColor: 'green' as const,
    turningPoint: false,
    intervention: 'None',
    outcome: 'Continued play',
    outcomeType: 'neutral' as const,
    marginImpact: '+$450'
  },
  {
    id: 'G-3387',
    state: 'EXIT RISK' as const,
    stateColor: 'red' as const,
    turningPoint: true,
    intervention: 'Beverage Service – $45',
    outcome: 'Recovered, stayed 3hr',
    outcomeType: 'positive' as const,
    marginImpact: '+$890'
  },
  {
    id: 'G-2156',
    state: 'BLEEDING' as const,
    stateColor: 'amber' as const,
    turningPoint: true,
    intervention: 'None',
    outcome: 'Left within 1hr',
    outcomeType: 'negative' as const,
    marginImpact: '-$340'
  },
  {
    id: 'G-8923',
    state: 'HEALTHY' as const,
    stateColor: 'green' as const,
    turningPoint: false,
    intervention: 'None',
    outcome: 'Continued play',
    outcomeType: 'neutral' as const,
    marginImpact: '+$620'
  },
  {
    id: 'G-4472',
    state: 'EXIT RISK' as const,
    stateColor: 'red' as const,
    turningPoint: true,
    intervention: 'Spa Credit – $100',
    outcome: 'Stayed 4hr longer',
    outcomeType: 'positive' as const,
    marginImpact: '+$1,650'
  },
  {
    id: 'G-6701',
    state: 'BLEEDING' as const,
    stateColor: 'amber' as const,
    turningPoint: false,
    intervention: 'None',
    outcome: 'Recovered naturally',
    outcomeType: 'neutral' as const,
    marginImpact: '+$280'
  },
  {
    id: 'G-1298',
    state: 'HEALTHY' as const,
    stateColor: 'green' as const,
    turningPoint: false,
    intervention: 'None',
    outcome: 'Continued play',
    outcomeType: 'neutral' as const,
    marginImpact: '+$510'
  },
  {
    id: 'G-5534',
    state: 'EXIT RISK' as const,
    stateColor: 'red' as const,
    turningPoint: true,
    intervention: 'Room Upgrade – $200',
    outcome: 'Left early',
    outcomeType: 'negative' as const,
    marginImpact: '-$180'
  },
  {
    id: 'G-7789',
    state: 'BLEEDING' as const,
    stateColor: 'amber' as const,
    turningPoint: true,
    intervention: 'Dinner Voucher – $150',
    outcome: 'Stayed 2hr longer',
    outcomeType: 'positive' as const,
    marginImpact: '+$480'
  },
  {
    id: 'G-3045',
    state: 'HEALTHY' as const,
    stateColor: 'green' as const,
    turningPoint: false,
    intervention: 'None',
    outcome: 'Continued play',
    outcomeType: 'neutral' as const,
    marginImpact: '+$390'
  }
];

export function PortfolioReplay() {
  const [selectedDate, setSelectedDate] = useState('Feb 18, 2026');
  const [selectedHour, setSelectedHour] = useState(72);
  
  // Modal state
  const [selectedGuestId, setSelectedGuestId] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  // Filter state
  const [filters, setFilters] = useState({
    state: 'all',
    turningPoint: 'all',
    intervention: 'all',
    outcome: 'all'
  });

  const handleFilterChange = (filterKey: string, value: string) => {
    setFilters(prev => ({ ...prev, [filterKey]: value }));
  };

  const handleClearFilters = () => {
    setFilters({
      state: 'all',
      turningPoint: 'all',
      intervention: 'all',
      outcome: 'all'
    });
  };

  const activeFilterCount = Object.values(filters).filter(v => v !== 'all').length;

  // Apply filters to data
  const filteredGuests = portfolioData.filter(guest => {
    // State filter
    if (filters.state !== 'all' && guest.state !== filters.state) return false;
    
    // Turning point filter
    if (filters.turningPoint === 'detected' && !guest.turningPoint) return false;
    if (filters.turningPoint === 'missed' && guest.turningPoint) return false;
    
    // Intervention filter
    if (filters.intervention === 'spa' && !guest.intervention.toLowerCase().includes('spa')) return false;
    if (filters.intervention === 'dining' && !guest.intervention.toLowerCase().includes('dinner')) return false;
    if (filters.intervention === 'beverage' && !guest.intervention.toLowerCase().includes('beverage')) return false;
    if (filters.intervention === 'room' && !guest.intervention.toLowerCase().includes('room')) return false;
    if (filters.intervention === 'none' && guest.intervention !== 'None') return false;
    
    // Outcome filter
    if (filters.outcome === 'recovered' && !guest.outcome.toLowerCase().includes('recovered')) return false;
    if (filters.outcome === 'stayed' && !guest.outcome.toLowerCase().includes('stayed')) return false;
    if (filters.outcome === 'left' && !guest.outcome.toLowerCase().includes('left')) return false;
    if (filters.outcome === 'continued' && !guest.outcome.toLowerCase().includes('continued')) return false;
    
    return true;
  });

  const handleGuestClick = (guestId: string) => {
    setSelectedGuestId(guestId);
    setIsModalOpen(true);
  };

  return (
    <div className="flex flex-col h-full overflow-auto" style={{ backgroundColor: 'var(--bg-primary)' }}>
      {/* Header */}
      <div 
        className="px-8 py-6"
        style={{ 
          borderBottom: '1px solid var(--border-subtle)',
          backgroundColor: 'var(--bg-base)'
        }}
      >
        <div className="flex items-start justify-between">
          <div>
            <h1 
              className="font-medium uppercase"
              style={{ 
                fontSize: 'var(--text-lg)',
                color: 'var(--text-primary)',
                letterSpacing: 'var(--tracking-wide)',
                marginBottom: '6px'
              }}
            >
              LEARN – Portfolio Replay
            </h1>
            <p 
              style={{ 
                fontSize: 'var(--text-sm)',
                color: 'var(--text-tertiary)',
                fontWeight: 400
              }}
            >
              Historical review of guest decisions and outcomes
            </p>
          </div>

          {/* Controls */}
          <div className="flex items-center gap-4">
            {/* Date Selector */}
            <div>
              <label 
                className="block font-mono uppercase mb-1.5"
                style={{ 
                  fontSize: 'var(--text-2xs)',
                  color: 'var(--text-quaternary)',
                  letterSpacing: 'var(--tracking-wide)'
                }}
              >
                Historical Date
              </label>
              <select
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="font-mono px-3 py-2 rounded"
                style={{
                  fontSize: 'var(--text-xs)',
                  backgroundColor: 'var(--bg-elevated)',
                  color: 'var(--text-secondary)',
                  border: '1px solid var(--border-default)',
                  cursor: 'pointer'
                }}
              >
                <option>Feb 18, 2026</option>
                <option>Feb 17, 2026</option>
                <option>Feb 16, 2026</option>
                <option>Feb 15, 2026</option>
              </select>
            </div>

            {/* Replay Hour Selector */}
            <div>
              <label 
                className="block font-mono uppercase mb-1.5"
                style={{ 
                  fontSize: 'var(--text-2xs)',
                  color: 'var(--text-quaternary)',
                  letterSpacing: 'var(--tracking-wide)'
                }}
              >
                Replay Hour
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="range"
                  min="0"
                  max="168"
                  step="1"
                  value={selectedHour}
                  onChange={(e) => setSelectedHour(Number(e.target.value))}
                  className="w-32"
                  style={{
                    accentColor: 'var(--text-tertiary)'
                  }}
                />
                <span 
                  className="font-mono font-medium"
                  style={{
                    fontSize: 'var(--text-xs)',
                    color: 'var(--text-secondary)',
                    minWidth: '48px'
                  }}
                >
                  {selectedHour}h
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 px-8 py-6" style={{ maxWidth: '1440px', width: '100%', margin: '0 auto' }}>
        {/* SECTION 1 – Portfolio Overview */}
        <div className="grid grid-cols-4 gap-4 mb-8">
          {/* Guests Active */}
          <PortfolioOverviewCard
            label="Guests Active"
            value={portfolioData.length}
            subtitle={`at hour ${selectedHour}`}
          />

          {/* Turning Points */}
          <PortfolioOverviewCard
            label="Turning Points"
            value={portfolioData.filter(g => g.turningPoint).length}
            subtitle="detected"
          />

          {/* Interventions */}
          <PortfolioOverviewCard
            label="Interventions"
            value={portfolioData.filter(g => g.intervention !== 'None').length}
            subtitle="taken"
          />

          {/* Margin Protected */}
          <PortfolioOverviewCard
            label="Margin Impact"
            value="+$6.2k"
            subtitle="net portfolio"
            valueColor="var(--semantic-healthy)"
          />
        </div>

        {/* SECTION 2 – Portfolio Replay Grid */}
        <div className="space-y-4 mb-8">
          {/* Filter Panel */}
          <FilterPanel
            filters={filters}
            onFilterChange={handleFilterChange}
            onClearFilters={handleClearFilters}
            activeFilterCount={activeFilterCount}
          />
          
          {/* Grid */}
          <PortfolioReplayGrid
            guests={filteredGuests}
            selectedHour={selectedHour}
            onGuestClick={handleGuestClick}
          />
        </div>

        {/* SECTION 3 – Learning & Patterns */}
        <LearningPatterns selectedDate={selectedDate} />
      </div>

      {/* Guest Replay Modal */}
      {isModalOpen && selectedGuestId && (
        <GuestReplayModal
          isOpen={isModalOpen}
          guestId={selectedGuestId}
          replayDate={selectedDate}
          replayHour={selectedHour}
          onClose={() => setIsModalOpen(false)}
        />
      )}
    </div>
  );
}