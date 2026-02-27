interface FloatingDecideButtonProps {
  isVisible: boolean;
  onClick: () => void;
}

export function FloatingDecideButton({ isVisible, onClick }: FloatingDecideButtonProps) {
  return (
    <button
      onClick={onClick}
      className="font-medium rounded-full shadow-lg transition-all"
      style={{
        position: 'fixed',
        bottom: '32px',
        right: '32px',
        zIndex: 40,
        backgroundColor: 'var(--bg-elevated)',
        color: 'var(--text-secondary)',
        fontSize: 'var(--text-xs)',
        padding: '12px 24px',
        border: '1px solid var(--border-default)',
        letterSpacing: 'var(--tracking-wide)',
        fontWeight: 500,
        cursor: 'pointer',
        opacity: isVisible ? 1 : 0,
        pointerEvents: isVisible ? 'auto' : 'none',
        transform: isVisible ? 'translateY(0) scale(1)' : 'translateY(10px) scale(0.95)',
        boxShadow: isVisible 
          ? '0 4px 12px rgba(0, 0, 0, 0.3), 0 0 0 1px rgba(255, 255, 255, 0.05)' 
          : 'none',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)'
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.backgroundColor = 'var(--bg-panel)';
        e.currentTarget.style.color = 'var(--text-primary)';
        e.currentTarget.style.borderColor = 'var(--text-tertiary)';
        e.currentTarget.style.transform = 'translateY(-2px) scale(1.02)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.backgroundColor = 'var(--bg-elevated)';
        e.currentTarget.style.color = 'var(--text-secondary)';
        e.currentTarget.style.borderColor = 'var(--border-default)';
        e.currentTarget.style.transform = 'translateY(0) scale(1)';
      }}
    >
      Decide
    </button>
  );
}
