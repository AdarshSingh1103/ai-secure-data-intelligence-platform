import React from 'react'

const LEVEL_CONFIG = {
  low: { color: 'var(--risk-low)', label: 'LOW', percent: 15, glow: '#00cc66' },
  medium: { color: 'var(--risk-medium)', label: 'MEDIUM', percent: 45, glow: '#ffaa00' },
  high: { color: 'var(--risk-high)', label: 'HIGH', percent: 75, glow: '#ff5500' },
  critical: { color: 'var(--risk-critical)', label: 'CRITICAL', percent: 98, glow: '#ff0044' },
}

export default function RiskMeter({ riskLevel, riskScore }) {
  const cfg = LEVEL_CONFIG[riskLevel] || LEVEL_CONFIG.low

  return (
    <div style={{
      background: 'var(--bg-card)',
      border: '1px solid var(--border)',
      borderRadius: 12,
      padding: '20px 24px',
    }}>
      <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--text-muted)', letterSpacing: '0.12em', marginBottom: 16 }}>
        RISK ASSESSMENT
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
        {/* Circular gauge */}
        <div style={{ position: 'relative', width: 90, height: 90, flexShrink: 0 }}>
          <svg width="90" height="90" viewBox="0 0 90 90">
            <circle cx="45" cy="45" r="36" fill="none" stroke="var(--border)" strokeWidth="8" />
            <circle
              cx="45" cy="45" r="36"
              fill="none"
              stroke={cfg.color}
              strokeWidth="8"
              strokeDasharray={`${2 * Math.PI * 36}`}
              strokeDashoffset={`${2 * Math.PI * 36 * (1 - cfg.percent / 100)}`}
              strokeLinecap="round"
              transform="rotate(-90 45 45)"
              style={{ filter: `drop-shadow(0 0 6px ${cfg.glow})`, transition: 'stroke-dashoffset 1s ease' }}
            />
          </svg>
          <div style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 20, fontWeight: 700, color: cfg.color, lineHeight: 1 }}>
              {riskScore}
            </div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 8, color: 'var(--text-muted)', letterSpacing: '0.1em' }}>
              SCORE
            </div>
          </div>
        </div>

        <div>
          <div style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 800,
            fontSize: 28,
            color: cfg.color,
            textShadow: `0 0 20px ${cfg.glow}`,
            letterSpacing: '0.04em',
          }}>
            {cfg.label}
          </div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-secondary)', marginTop: 4 }}>
            Risk Level
          </div>

          {/* Progress bar */}
          <div style={{
            marginTop: 12,
            width: 160,
            height: 4,
            background: 'var(--border)',
            borderRadius: 2,
            overflow: 'hidden',
          }}>
            <div style={{
              height: '100%',
              width: `${cfg.percent}%`,
              background: `linear-gradient(90deg, ${cfg.color}88, ${cfg.color})`,
              borderRadius: 2,
              boxShadow: `0 0 8px ${cfg.glow}`,
              transition: 'width 1s ease',
            }} />
          </div>
        </div>
      </div>
    </div>
  )
}
