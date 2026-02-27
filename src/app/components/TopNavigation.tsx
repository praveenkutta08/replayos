interface TopNavigationProps {
  activeMode: 'LIVE' | 'LEARN' | 'CONFIGURE';
  onModeChange: (mode: 'LIVE' | 'LEARN' | 'CONFIGURE') => void;
  replayMode: 'Live' | 'Historical';
  connectionStatus: 'Connected' | 'Disconnected';
  userName: string;
  isDecideMode?: boolean;
}

export function TopNavigation({ 
  activeMode, 
  onModeChange, 
  replayMode, 
  connectionStatus, 
  userName,
  isDecideMode = false
}: TopNavigationProps) {
  const modes: Array<'LIVE' | 'LEARN' | 'CONFIGURE'> = ['LIVE', 'LEARN', 'CONFIGURE'];

  const getCurrentDate = () => {
    const now = new Date();
    const options: Intl.DateTimeFormatOptions = { 
      month: 'short', 
      day: 'numeric', 
      year: 'numeric' 
    };
    return now.toLocaleDateString('en-US', options);
  };

  // Get styling properties for each mode
  const getModeStyle = (mode: typeof modes[number], isActive: boolean) => {
    const baseStyle = {
      letterSpacing: 'var(--tracking-wide)',
      fontWeight: isActive ? 600 : 500,
    };

    // LIVE: Primary, confident, slightly tighter spacing
    if (mode === 'LIVE') {
      return {
        ...baseStyle,
        letterSpacing: 'var(--tracking-normal)',
        fontWeight: isActive ? 600 : 500,
      };
    }

    // LEARN: Reflective, more open spacing
    if (mode === 'LEARN') {
      return {
        ...baseStyle,
        letterSpacing: 'var(--tracking-wider)',
        fontWeight: isActive ? 500 : 400,
      };
    }

    // CONFIGURE: Controlled, technical spacing
    if (mode === 'CONFIGURE') {
      return {
        ...baseStyle,
        letterSpacing: 'var(--tracking-wider)',
        fontWeight: isActive ? 600 : 500,
      };
    }

    return baseStyle;
  };

  return (
    <nav 
      className="w-full flex items-center justify-between px-8"
      style={{ 
        height: '56px',
        backgroundColor: 'var(--bg-base)',
        borderBottom: '1px solid var(--border-subtle)',
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        backdropFilter: 'blur(8px)',
        WebkitBackdropFilter: 'blur(8px)'
      }}
    >
      {/* Left Section - Product Name */}
      <div 
        className="font-medium"
        style={{ 
          fontSize: 'var(--text-sm)',
          letterSpacing: 'var(--tracking-wider)',
          color: 'var(--text-secondary)',
          textTransform: 'uppercase',
          fontWeight: 600
        }}
      >
        REPLAY OS
      </div>

      {/* Center Section - Navigation Modes */}
      <div className="flex items-center gap-2">
        {modes.map((mode) => {
          const isActive = activeMode === mode;
          const modeStyle = getModeStyle(mode, isActive);
          const isLiveMode = mode === 'LIVE';
          const isLearnMode = mode === 'LEARN';
          const isConfigureMode = mode === 'CONFIGURE';
          
          return (
            <button
              key={mode}
              onClick={() => !isDecideMode && onModeChange(mode)}
              disabled={isDecideMode}
              className="px-5 py-2 uppercase transition-colors relative flex items-center gap-2"
              style={{ 
                fontSize: 'var(--text-xs)',
                letterSpacing: modeStyle.letterSpacing,
                fontWeight: modeStyle.fontWeight,
                color: isActive ? 'var(--text-primary)' : 'var(--text-muted)',
                backgroundColor: 'transparent',
                border: 'none',
                cursor: isDecideMode ? 'not-allowed' : 'pointer',
                // LIVE mode active: full brightness. Other modes when LIVE is active: more muted
                // LEARN mode active: full brightness for LEARN, all others more muted
                // CONFIGURE mode active: full brightness for CONFIGURE, all others muted
                // In decide mode: significantly reduced opacity
                opacity: isDecideMode 
                  ? 0.25
                  : isActive 
                    ? 1 
                    : activeMode === 'LIVE' 
                      ? 0.5 
                      : activeMode === 'LEARN'
                          ? 0.5
                          : activeMode === 'CONFIGURE'
                            ? 0.55
                            : 0.65,
                transition: 'color 0.15s ease, opacity 0.15s ease'
              }}
              onMouseEnter={(e) => {
                if (!isActive && !isDecideMode) {
                  e.currentTarget.style.color = 'var(--text-tertiary)';
                  e.currentTarget.style.opacity = activeMode === 'LIVE' 
                    ? '0.7' 
                    : activeMode === 'LEARN'
                        ? '0.65'
                        : activeMode === 'CONFIGURE'
                          ? '0.7'
                          : '0.85';
                }
              }}
              onMouseLeave={(e) => {
                if (!isActive && !isDecideMode) {
                  e.currentTarget.style.color = 'var(--text-muted)';
                  e.currentTarget.style.opacity = activeMode === 'LIVE' 
                    ? '0.5' 
                    : activeMode === 'LEARN'
                        ? '0.5'
                        : activeMode === 'CONFIGURE'
                          ? '0.55'
                          : '0.65';
                }
              }}
            >
              {mode}
              
              {/* LIVE indicator - only show when LIVE is active and not in decide mode */}
              {isLiveMode && isActive && !isDecideMode && (
                <span 
                  className="font-mono"
                  style={{ 
                    fontSize: '9px',
                    color: 'var(--semantic-healthy)',
                    letterSpacing: '0.05em',
                    fontWeight: 500,
                    marginLeft: '2px',
                    opacity: 0.9
                  }}
                >
                  LIVE
                </span>
              )}
              
              {/* LEARN context indicator - only show when LEARN is active */}
              {isLearnMode && isActive && (
                <span 
                  className="font-mono"
                  style={{ 
                    fontSize: '9px',
                    color: 'var(--text-quaternary)',
                    letterSpacing: '0.05em',
                    fontWeight: 400,
                    marginLeft: '2px',
                    opacity: 0.6
                  }}
                >
                  REVIEW
                </span>
              )}
              
              {/* CONFIGURE context indicator - only show when CONFIGURE is active */}
              {isConfigureMode && isActive && (
                <span 
                  className="font-mono"
                  style={{ 
                    fontSize: '9px',
                    color: 'var(--text-tertiary)',
                    letterSpacing: '0.05em',
                    fontWeight: 500,
                    marginLeft: '2px',
                    opacity: 0.75
                  }}
                >
                  SYSTEM
                </span>
              )}
              
              {/* Active Indicator - subtle underline */}
              {isActive && (
                <div
                  className="absolute left-0 right-0"
                  style={{
                    bottom: '-1px',
                    height: '2px',
                    backgroundColor: isLiveMode ? 'var(--semantic-healthy)' : 'var(--accent-indigo)',
                    opacity: isLiveMode ? 0.6 : 0.8
                  }}
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Right Section - Context Indicators */}
      <div className="flex items-center gap-6">
        {/* Date / Replay Mode - context dependent - hide in decide mode */}
        {!isDecideMode && (
          <div 
            className="font-mono"
            style={{ 
              fontSize: 'var(--text-xs)',
              color: 'var(--text-tertiary)',
              opacity: activeMode === 'LIVE' 
                ? 0.6 
                : activeMode === 'LEARN' 
                    ? 0.7 
                    : activeMode === 'CONFIGURE'
                      ? 0.65
                      : 0.8
            }}
          >
            {activeMode === 'LEARN' && replayMode === 'Live' 
              ? 'Historical Data' 
              : activeMode === 'CONFIGURE' && replayMode === 'Live'
                ? 'System Settings'
                : replayMode === 'Live' 
                  ? getCurrentDate() 
                  : 'Historical Mode'}
          </div>
        )}

        {/* Connection Status / Decision Context / Historical Replay / Policy Context */}
        {isDecideMode ? (
          // In DECIDE mode: show decision mode active indicator
          <div 
            className="font-mono"
            style={{ 
              fontSize: 'var(--text-xs)',
              color: 'var(--text-tertiary)',
              opacity: 0.7,
              fontWeight: 400,
              letterSpacing: 'var(--tracking-normal)'
            }}
          >
            Decision mode active
          </div>
        ) : activeMode === 'LEARN' ? (
          // In LEARN mode: show historical replay indicator
          <div 
            className="flex items-center gap-2 font-mono"
            style={{ 
              fontSize: 'var(--text-xs)',
              color: 'var(--text-quaternary)',
              opacity: 0.7,
              fontWeight: 400
            }}
          >
            <span style={{ fontSize: '8px', color: 'var(--text-quaternary)' }}>◐</span>
            <span>Historical Replay</span>
          </div>
        ) : activeMode === 'CONFIGURE' ? (
          // In CONFIGURE mode: show policy/guardrail context
          <div 
            className="flex items-center gap-2 font-mono"
            style={{ 
              fontSize: 'var(--text-xs)',
              color: 'var(--text-tertiary)',
              opacity: 0.8,
              fontWeight: 500
            }}
          >
            <span style={{ fontSize: '8px', color: 'var(--text-tertiary)' }}>▪</span>
            <span>Policy & Guardrails</span>
          </div>
        ) : (
          // In other modes: show connection status
          <div 
            className="flex items-center gap-2 font-mono"
            style={{ 
              fontSize: 'var(--text-xs)',
              color: connectionStatus === 'Connected' ? 'var(--semantic-healthy)' : 'var(--semantic-critical)',
              opacity: activeMode === 'LIVE' ? 1 : 0.9,
              fontWeight: activeMode === 'LIVE' ? 500 : 400
            }}
          >
            {/* Pulsing dot when LIVE and connected */}
            {activeMode === 'LIVE' && connectionStatus === 'Connected' ? (
              <span 
                style={{ 
                  fontSize: '8px',
                  position: 'relative',
                  display: 'inline-block'
                }}
              >
                ●
                {/* Pulse ring */}
                <span
                  style={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    backgroundColor: 'var(--semantic-healthy)',
                    opacity: 0.4,
                    animation: 'pulse-ring 2s cubic-bezier(0.4, 0, 0.6, 1) infinite'
                  }}
                />
              </span>
            ) : (
              <span style={{ fontSize: '8px' }}>●</span>
            )}
            <span>{connectionStatus}</span>
          </div>
        )}

        {/* User Profile - more prominent in DECIDE/CONFIGURE modes, subtle in LEARN */}
        <div 
          className="flex items-center gap-2.5 px-3 py-1.5"
          style={{ 
            backgroundColor: 'transparent',
            border: 'none',
            cursor: 'pointer',
            transition: 'opacity 0.15s ease',
            opacity: activeMode === 'LIVE' 
              ? 0.85 
              : activeMode === 'LEARN' 
                ? 0.75 
                : activeMode === 'CONFIGURE'
                  ? 0.95
                  : 1
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.opacity = '1';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.opacity = activeMode === 'LIVE' 
              ? '0.85' 
              : activeMode === 'LEARN' 
                ? '0.75' 
                : activeMode === 'CONFIGURE'
                  ? '0.95'
                  : '1';
          }}
        >
          {/* User Avatar */}
          <div 
            className="rounded-full flex items-center justify-center font-medium"
            style={{ 
              width: '24px',
              height: '24px',
              backgroundColor: 'var(--bg-elevated)',
              color: 'var(--text-tertiary)',
              fontSize: 'var(--text-2xs)',
              border: 'none'
            }}
          >
            {userName.charAt(0).toUpperCase()}
          </div>
          {/* User Name */}
          <span 
            className="font-medium"
            style={{ 
              fontSize: 'var(--text-xs)',
              color: 'var(--text-secondary)'
            }}
          >
            {userName}
          </span>
        </div>
      </div>

      {/* Pulse animation for LIVE mode indicator */}
      <style>{`
        @keyframes pulse-ring {
          0% {
            transform: translate(-50%, -50%) scale(0.8);
            opacity: 0.4;
          }
          50% {
            transform: translate(-50%, -50%) scale(1.5);
            opacity: 0;
          }
          100% {
            transform: translate(-50%, -50%) scale(0.8);
            opacity: 0;
          }
        }
      `}</style>
    </nav>
  );
}