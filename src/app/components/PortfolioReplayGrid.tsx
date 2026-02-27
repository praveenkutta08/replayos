import { useState } from 'react';
import { ChevronUp, ChevronDown } from 'lucide-react';

interface GuestReplayData {
  id: string;
  state: 'HEALTHY' | 'BLEEDING' | 'EXIT RISK';
  stateColor: 'green' | 'amber' | 'red';
  turningPoint: boolean;
  intervention: string;
  outcome: string;
  outcomeType: 'positive' | 'negative' | 'neutral';
  marginImpact: string;
}

interface PortfolioReplayGridProps {
  guests: GuestReplayData[];
  selectedHour: number;
  onGuestClick?: (guestId: string) => void;
}

type SortField = 'id' | 'state' | 'turningPoint' | 'intervention' | 'outcome' | 'marginImpact';
type SortDirection = 'asc' | 'desc' | null;

export function PortfolioReplayGrid({ guests, selectedHour, onGuestClick }: PortfolioReplayGridProps) {
  const [sortField, setSortField] = useState<SortField | null>(null);
  const [sortDirection, setSortDirection] = useState<SortDirection>(null);
  const [hoveredRow, setHoveredRow] = useState<string | null>(null);

  // Sorting logic
  const handleSort = (field: SortField) => {
    if (sortField === field) {
      if (sortDirection === 'asc') {
        setSortDirection('desc');
      } else if (sortDirection === 'desc') {
        setSortDirection(null);
        setSortField(null);
      } else {
        setSortDirection('asc');
      }
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  // Sort guests
  const sortedGuests = [...guests].sort((a, b) => {
    if (!sortField || !sortDirection) return 0;

    let aVal: any = a[sortField];
    let bVal: any = b[sortField];

    // Handle boolean sorting for turningPoint
    if (sortField === 'turningPoint') {
      aVal = a.turningPoint ? 1 : 0;
      bVal = b.turningPoint ? 1 : 0;
    }

    // Handle margin impact numeric sorting
    if (sortField === 'marginImpact') {
      aVal = parseFloat(a.marginImpact.replace(/[$,k+]/g, ''));
      bVal = parseFloat(b.marginImpact.replace(/[$,k+]/g, ''));
    }

    if (aVal < bVal) return sortDirection === 'asc' ? -1 : 1;
    if (aVal > bVal) return sortDirection === 'asc' ? 1 : -1;
    return 0;
  });

  const SortIcon = ({ field }: { field: SortField }) => {
    if (sortField !== field) {
      return (
        <span style={{ opacity: 0.3, fontSize: '10px', marginLeft: '4px' }}>
          ⇅
        </span>
      );
    }
    return sortDirection === 'asc' ? (
      <ChevronUp style={{ width: '12px', height: '12px', marginLeft: '4px', opacity: 0.8 }} />
    ) : (
      <ChevronDown style={{ width: '12px', height: '12px', marginLeft: '4px', opacity: 0.8 }} />
    );
  };

  return (
    <div 
      className="rounded"
      style={{
        backgroundColor: 'var(--bg-elevated)',
        border: '1px solid var(--border-subtle)',
        overflow: 'hidden'
      }}
    >
      {/* Header */}
      <div 
        className="px-6 py-3.5"
        style={{
          borderBottom: '1px solid var(--border-subtle)',
          backgroundColor: 'var(--bg-panel)'
        }}
      >
        <div className="flex items-center justify-between">
          <h2 
            className="font-mono uppercase"
            style={{
              fontSize: 'var(--text-xs)',
              color: 'var(--text-secondary)',
              letterSpacing: 'var(--tracking-wide)',
              fontWeight: 600
            }}
          >
            Portfolio Snapshot at Hour {selectedHour}
          </h2>

          {/* Result Count */}
          <span 
            className="font-mono"
            style={{
              fontSize: 'var(--text-xs)',
              color: 'var(--text-tertiary)'
            }}
          >
            {sortedGuests.length} {sortedGuests.length === 1 ? 'guest' : 'guests'}
          </span>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr 
              style={{
                borderBottom: '1px solid var(--border-subtle)',
                backgroundColor: 'var(--bg-elevated)'
              }}
            >
              <th 
                className="px-6 py-3 text-left font-mono uppercase cursor-pointer"
                style={{
                  fontSize: 'var(--text-2xs)',
                  color: 'var(--text-quaternary)',
                  letterSpacing: 'var(--tracking-wide)',
                  fontWeight: 500
                }}
                onClick={() => handleSort('id')}
              >
                <div className="flex items-center">
                  Guest ID
                  <SortIcon field="id" />
                </div>
              </th>
              <th 
                className="px-6 py-3 text-left font-mono uppercase cursor-pointer"
                style={{
                  fontSize: 'var(--text-2xs)',
                  color: 'var(--text-quaternary)',
                  letterSpacing: 'var(--tracking-wide)',
                  fontWeight: 500
                }}
                onClick={() => handleSort('state')}
              >
                <div className="flex items-center">
                  State
                  <SortIcon field="state" />
                </div>
              </th>
              <th 
                className="px-6 py-3 text-left font-mono uppercase cursor-pointer"
                style={{
                  fontSize: 'var(--text-2xs)',
                  color: 'var(--text-quaternary)',
                  letterSpacing: 'var(--tracking-wide)',
                  fontWeight: 500
                }}
                onClick={() => handleSort('turningPoint')}
              >
                <div className="flex items-center">
                  Turning Point
                  <SortIcon field="turningPoint" />
                </div>
              </th>
              <th 
                className="px-6 py-3 text-left font-mono uppercase cursor-pointer"
                style={{
                  fontSize: 'var(--text-2xs)',
                  color: 'var(--text-quaternary)',
                  letterSpacing: 'var(--tracking-wide)',
                  fontWeight: 500
                }}
                onClick={() => handleSort('intervention')}
              >
                <div className="flex items-center">
                  Intervention
                  <SortIcon field="intervention" />
                </div>
              </th>
              <th 
                className="px-6 py-3 text-left font-mono uppercase cursor-pointer"
                style={{
                  fontSize: 'var(--text-2xs)',
                  color: 'var(--text-quaternary)',
                  letterSpacing: 'var(--tracking-wide)',
                  fontWeight: 500
                }}
                onClick={() => handleSort('outcome')}
              >
                <div className="flex items-center">
                  24h Outcome
                  <SortIcon field="outcome" />
                </div>
              </th>
              <th 
                className="px-6 py-3 text-right font-mono uppercase cursor-pointer"
                style={{
                  fontSize: 'var(--text-2xs)',
                  color: 'var(--text-quaternary)',
                  letterSpacing: 'var(--tracking-wide)',
                  fontWeight: 500
                }}
                onClick={() => handleSort('marginImpact')}
              >
                <div className="flex items-center justify-end">
                  Margin Impact
                  <SortIcon field="marginImpact" />
                </div>
              </th>
            </tr>
          </thead>
          <tbody>
            {sortedGuests.map((guest, index) => (
              <tr 
                key={guest.id}
                onMouseEnter={() => setHoveredRow(guest.id)}
                onMouseLeave={() => setHoveredRow(null)}
                onClick={() => onGuestClick?.(guest.id)}
                style={{
                  borderBottom: index < sortedGuests.length - 1 ? '1px solid var(--border-subtle)' : 'none',
                  borderLeft: `3px solid var(--semantic-${guest.stateColor === 'red' ? 'critical' : guest.stateColor === 'amber' ? 'caution' : 'healthy'})`,
                  backgroundColor: hoveredRow === guest.id ? 'var(--bg-panel)' : 'var(--bg-elevated)',
                  cursor: 'pointer',
                  transition: 'background-color 0.1s ease'
                }}
              >
                {/* Guest ID */}
                <td 
                  className="px-6 py-4 font-mono"
                  style={{
                    fontSize: 'var(--text-xs)',
                    color: 'var(--text-primary)',
                    fontWeight: 600
                  }}
                >
                  {guest.id}
                </td>

                {/* State with Pill */}
                <td className="px-6 py-4">
                  <div 
                    className="inline-flex items-center px-2 py-1 rounded uppercase font-medium"
                    style={{
                      fontSize: 'var(--text-2xs)',
                      letterSpacing: 'var(--tracking-wide)',
                      backgroundColor: guest.stateColor === 'red' 
                        ? 'rgba(239, 68, 68, 0.12)' 
                        : guest.stateColor === 'amber' 
                          ? 'rgba(245, 158, 11, 0.12)' 
                          : 'rgba(34, 197, 94, 0.12)',
                      color: guest.stateColor === 'red' 
                        ? 'var(--semantic-critical)' 
                        : guest.stateColor === 'amber' 
                          ? 'var(--semantic-caution)' 
                          : 'var(--semantic-healthy)',
                      border: `1px solid ${guest.stateColor === 'red' 
                        ? 'var(--semantic-critical)' 
                        : guest.stateColor === 'amber' 
                          ? 'var(--semantic-caution)' 
                          : 'var(--semantic-healthy)'}`,
                      borderOpacity: 0.2
                    }}
                  >
                    {guest.state}
                  </div>
                </td>

                {/* Turning Point Indicator */}
                <td className="px-6 py-4">
                  {guest.turningPoint ? (
                    <div className="flex items-center gap-2">
                      <div 
                        style={{
                          width: '8px',
                          height: '8px',
                          borderRadius: '50%',
                          backgroundColor: 'var(--text-primary)'
                        }}
                      />
                      <span 
                        className="font-medium"
                        style={{ 
                          fontSize: 'var(--text-xs)',
                          color: 'var(--text-primary)' 
                        }}
                      >
                        Yes
                      </span>
                    </div>
                  ) : (
                    <span 
                      style={{ 
                        fontSize: 'var(--text-xs)',
                        color: 'var(--text-muted)' 
                      }}
                    >
                      —
                    </span>
                  )}
                </td>

                {/* Intervention */}
                <td 
                  className="px-6 py-4"
                  style={{
                    fontSize: 'var(--text-xs)',
                    color: guest.intervention === 'None' ? 'var(--text-muted)' : 'var(--text-secondary)'
                  }}
                >
                  {guest.intervention}
                </td>

                {/* Outcome */}
                <td 
                  className="px-6 py-4"
                  style={{
                    fontSize: 'var(--text-xs)',
                    color: guest.outcomeType === 'positive' 
                      ? 'var(--semantic-healthy)' 
                      : guest.outcomeType === 'negative' 
                        ? 'var(--semantic-critical)' 
                        : 'var(--text-secondary)'
                  }}
                >
                  {guest.outcome}
                </td>

                {/* Margin Impact */}
                <td 
                  className="px-6 py-4 text-right font-mono font-medium"
                  style={{
                    fontSize: 'var(--text-xs)',
                    color: guest.marginImpact.startsWith('+') 
                      ? 'var(--semantic-healthy)' 
                      : 'var(--semantic-critical)'
                  }}
                >
                  {guest.marginImpact}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Empty State */}
      {sortedGuests.length === 0 && (
        <div 
          className="px-6 py-12 text-center"
          style={{
            color: 'var(--text-tertiary)'
          }}
        >
          <p style={{ fontSize: 'var(--text-sm)' }}>
            No guests match the current filters
          </p>
        </div>
      )}
    </div>
  );
}