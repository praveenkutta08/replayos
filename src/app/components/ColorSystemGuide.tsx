export function ColorSystemGuide() {
  return (
    <div className="p-8 space-y-10 text-sm">
      <div>
        <h2 className="mb-4 text-slate-100" style={{ fontSize: 'var(--text-lg)' }}>Enterprise Operations Typography System</h2>
        <p className="text-slate-400 mb-6" style={{ fontSize: 'var(--text-sm)', lineHeight: 'var(--leading-relaxed)' }}>
          A compact, technical typography system designed for data-dense operational interfaces. 
          Precise numeric display with minimal weight contrast.
        </p>
      </div>

      {/* Font Families */}
      <section>
        <h3 className="font-medium uppercase tracking-wide text-slate-400 mb-4" style={{ fontSize: 'var(--text-xs)', letterSpacing: 'var(--tracking-wider)' }}>Font Families</h3>
        <div className="space-y-4">
          <div className="bg-slate-900/50 p-5 rounded border border-slate-800">
            <div className="mb-2" style={{ fontSize: 'var(--text-base)' }}>
              Inter - Primary Interface Font
            </div>
            <div className="text-slate-500 font-mono" style={{ fontSize: 'var(--text-xs)' }}>
              var(--font-sans)
            </div>
            <div className="mt-3 text-slate-400" style={{ fontSize: 'var(--text-sm)' }}>
              Used for all general UI text, labels, buttons, and body content.
            </div>
          </div>
          <div className="bg-slate-900/50 p-5 rounded border border-slate-800">
            <div className="mb-2 font-mono" style={{ fontSize: 'var(--text-base)' }}>
              JetBrains Mono - Monospaced Technical Font
            </div>
            <div className="text-slate-500 font-mono" style={{ fontSize: 'var(--text-xs)' }}>
              var(--font-mono)
            </div>
            <div className="mt-3 text-slate-400" style={{ fontSize: 'var(--text-sm)' }}>
              Reserved for IDs, numeric data, timestamps, and technical precision values.
            </div>
          </div>
        </div>
      </section>

      {/* Type Scale */}
      <section>
        <h3 className="font-medium uppercase tracking-wide text-slate-400 mb-4" style={{ fontSize: 'var(--text-xs)', letterSpacing: 'var(--tracking-wider)' }}>
          Type Scale - Compact & Dense
        </h3>
        <div className="bg-slate-900/50 rounded border border-slate-800 divide-y divide-slate-800">
          <div className="p-4 flex items-baseline justify-between">
            <div style={{ fontSize: 'var(--text-xs)' }}>Meta labels, timestamps</div>
            <div className="flex items-baseline gap-3">
              <span className="font-mono text-slate-500" style={{ fontSize: 'var(--text-xs)' }}>11px</span>
              <span className="font-mono text-slate-400" style={{ fontSize: 'var(--text-xs)' }}>--text-xs</span>
            </div>
          </div>
          <div className="p-4 flex items-baseline justify-between">
            <div style={{ fontSize: 'var(--text-sm)' }}>Table content, body text</div>
            <div className="flex items-baseline gap-3">
              <span className="font-mono text-slate-500" style={{ fontSize: 'var(--text-xs)' }}>13px</span>
              <span className="font-mono text-slate-400" style={{ fontSize: 'var(--text-xs)' }}>--text-sm</span>
            </div>
          </div>
          <div className="p-4 flex items-baseline justify-between">
            <div style={{ fontSize: 'var(--text-base)' }}>Default text</div>
            <div className="flex items-baseline gap-3">
              <span className="font-mono text-slate-500" style={{ fontSize: 'var(--text-xs)' }}>14px</span>
              <span className="font-mono text-slate-400" style={{ fontSize: 'var(--text-xs)' }}>--text-base</span>
            </div>
          </div>
          <div className="p-4 flex items-baseline justify-between">
            <div style={{ fontSize: 'var(--text-md)' }}>Emphasized content</div>
            <div className="flex items-baseline gap-3">
              <span className="font-mono text-slate-500" style={{ fontSize: 'var(--text-xs)' }}>15px</span>
              <span className="font-mono text-slate-400" style={{ fontSize: 'var(--text-xs)' }}>--text-md</span>
            </div>
          </div>
          <div className="p-4 flex items-baseline justify-between">
            <div style={{ fontSize: 'var(--text-lg)' }}>Section headers</div>
            <div className="flex items-baseline gap-3">
              <span className="font-mono text-slate-500" style={{ fontSize: 'var(--text-xs)' }}>16px</span>
              <span className="font-mono text-slate-400" style={{ fontSize: 'var(--text-xs)' }}>--text-lg</span>
            </div>
          </div>
          <div className="p-4 flex items-baseline justify-between">
            <div style={{ fontSize: 'var(--text-xl)' }}>Page titles</div>
            <div className="flex items-baseline gap-3">
              <span className="font-mono text-slate-500" style={{ fontSize: 'var(--text-xs)' }}>18px</span>
              <span className="font-mono text-slate-400" style={{ fontSize: 'var(--text-xs)' }}>--text-xl</span>
            </div>
          </div>
          <div className="p-4 flex items-baseline justify-between">
            <div style={{ fontSize: 'var(--text-2xl)' }}>Major page titles</div>
            <div className="flex items-baseline gap-3">
              <span className="font-mono text-slate-500" style={{ fontSize: 'var(--text-xs)' }}>20px</span>
              <span className="font-mono text-slate-400" style={{ fontSize: 'var(--text-xs)' }}>--text-2xl</span>
            </div>
          </div>
        </div>
      </section>

      {/* Font Weights */}
      <section>
        <h3 className="font-medium uppercase tracking-wide text-slate-400 mb-4" style={{ fontSize: 'var(--text-xs)', letterSpacing: 'var(--tracking-wider)' }}>
          Font Weights - Minimal Contrast
        </h3>
        <div className="bg-slate-900/50 rounded border border-slate-800 divide-y divide-slate-800">
          <div className="p-4 flex items-center justify-between">
            <div style={{ fontWeight: 'var(--font-weight-normal)', fontSize: 'var(--text-base)' }}>
              Normal (400) - Body text
            </div>
            <span className="font-mono text-slate-400" style={{ fontSize: 'var(--text-xs)' }}>--font-weight-normal</span>
          </div>
          <div className="p-4 flex items-center justify-between">
            <div style={{ fontWeight: 'var(--font-weight-medium)', fontSize: 'var(--text-base)' }}>
              Medium (500) - Headers, labels, buttons
            </div>
            <span className="font-mono text-slate-400" style={{ fontSize: 'var(--text-xs)' }}>--font-weight-medium</span>
          </div>
          <div className="p-4 flex items-center justify-between">
            <div style={{ fontWeight: 'var(--font-weight-semibold)', fontSize: 'var(--text-base)' }}>
              Semibold (600) - Emphasis (rare)
            </div>
            <span className="font-mono text-slate-400" style={{ fontSize: 'var(--text-xs)' }}>--font-weight-semibold</span>
          </div>
        </div>
      </section>

      {/* Examples */}
      <section>
        <h3 className="font-medium uppercase tracking-wide text-slate-400 mb-4" style={{ fontSize: 'var(--text-xs)', letterSpacing: 'var(--tracking-wider)' }}>
          Real-World Examples
        </h3>
        <div className="space-y-4">
          {/* Guest ID */}
          <div className="bg-slate-900/50 p-5 rounded border border-slate-800">
            <div className="text-slate-500 mb-2" style={{ fontSize: 'var(--text-xs)' }}>Guest ID (Monospace)</div>
            <div className="font-mono" style={{ fontSize: 'var(--text-md)', letterSpacing: 'var(--tracking-normal)', color: 'var(--text-primary)' }}>
              G-7834
            </div>
          </div>

          {/* Section Header */}
          <div className="bg-slate-900/50 p-5 rounded border border-slate-800">
            <div className="text-slate-500 mb-2" style={{ fontSize: 'var(--text-xs)' }}>Section Header</div>
            <h3 className="font-medium uppercase text-slate-400" style={{ fontSize: 'var(--text-xs)', letterSpacing: 'var(--tracking-wider)' }}>
              STATE TRANSITION
            </h3>
          </div>

          {/* Numeric Data */}
          <div className="bg-slate-900/50 p-5 rounded border border-slate-800">
            <div className="text-slate-500 mb-2" style={{ fontSize: 'var(--text-xs)' }}>Numeric Precision (Monospace)</div>
            <div className="flex gap-6">
              <div>
                <div className="font-mono text-slate-300" style={{ fontSize: 'var(--text-base)' }}>87%</div>
                <div className="text-slate-500 mt-1" style={{ fontSize: 'var(--text-xs)' }}>Confidence</div>
              </div>
              <div>
                <div className="font-mono text-slate-300" style={{ fontSize: 'var(--text-base)' }}>$1,840</div>
                <div className="text-slate-500 mt-1" style={{ fontSize: 'var(--text-xs)' }}>Margin</div>
              </div>
              <div>
                <div className="font-mono text-slate-300" style={{ fontSize: 'var(--text-base)' }}>4.2h</div>
                <div className="text-slate-500 mt-1" style={{ fontSize: 'var(--text-xs)' }}>Retained</div>
              </div>
            </div>
          </div>

          {/* Table Row */}
          <div className="bg-slate-900/50 p-5 rounded border border-slate-800">
            <div className="text-slate-500 mb-3" style={{ fontSize: 'var(--text-xs)' }}>Table-Style Dense Text</div>
            <div className="space-y-2">
              <div className="flex gap-2 text-slate-300" style={{ fontSize: 'var(--text-sm)', lineHeight: 'var(--leading-snug)' }}>
                <span className="text-slate-600">•</span>
                <span>Loss velocity exceeded -$450/hr threshold in the past 90 minutes</span>
              </div>
              <div className="flex gap-2 text-slate-300" style={{ fontSize: 'var(--text-sm)', lineHeight: 'var(--leading-snug)' }}>
                <span className="text-slate-600">•</span>
                <span>Session duration now exceeds behavioral baseline by 40%</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Rules */}
      <section>
        <h3 className="font-medium uppercase tracking-wide text-slate-400 mb-3" style={{ fontSize: 'var(--text-xs)', letterSpacing: 'var(--tracking-wider)' }}>Typography Rules</h3>
        <div className="bg-slate-900/50 p-5 rounded border border-slate-800 space-y-3">
          <div className="flex gap-3">
            <div className="text-emerald-400 mt-0.5">✓</div>
            <div className="text-slate-300" style={{ fontSize: 'var(--text-sm)' }}>Use monospace font for all IDs, timestamps, and numeric data</div>
          </div>
          <div className="flex gap-3">
            <div className="text-emerald-400 mt-0.5">✓</div>
            <div className="text-slate-300" style={{ fontSize: 'var(--text-sm)' }}>Keep section headers compact with uppercase and wide letter-spacing</div>
          </div>
          <div className="flex gap-3">
            <div className="text-emerald-400 mt-0.5">✓</div>
            <div className="text-slate-300" style={{ fontSize: 'var(--text-sm)' }}>Maintain tight line-height for dense information display</div>
          </div>
          <div className="flex gap-3">
            <div className="text-red-400 mt-0.5">✗</div>
            <div className="text-slate-300" style={{ fontSize: 'var(--text-sm)' }}>Avoid large marketing-style headings</div>
          </div>
          <div className="flex gap-3">
            <div className="text-red-400 mt-0.5">✗</div>
            <div className="text-slate-300" style={{ fontSize: 'var(--text-sm)' }}>Avoid excessive font weight contrast (no bold/black weights)</div>
          </div>
          <div className="flex gap-3">
            <div className="text-red-400 mt-0.5">✗</div>
            <div className="text-slate-300" style={{ fontSize: 'var(--text-sm)' }}>Never use decorative fonts or mixed font families</div>
          </div>
        </div>
      </section>
    </div>
  );
}