import React from 'react'

export default function InsightsPanel({ insights, summary, action }) {
  const ACTION_CONFIG = {
    blocked: { color: 'var(--risk-critical)', bg: 'rgba(255,0,68,0.1)', icon: '🚫', label: 'BLOCKED' },
    masked: { color: 'var(--risk-medium)', bg: 'rgba(255,170,0,0.1)', icon: '🎭', label: 'MASKED' },
    allowed: { color: 'var(--risk-low)', bg: 'rgba(0,204,102,0.1)', icon: '✅', label: 'ALLOWED' },
  }
  const act = ACTION_CONFIG[action] || ACTION_CONFIG.allowed

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      {/* Summary */}
      <div style={{
        background: 'var(--bg-card)',
        border: '1px solid var(--border)',
        borderRadius: 12,
        padding: '20px 24px',
      }}>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--text-muted)', letterSpacing: '0.12em', marginBottom: 10 }}>
          AI SUMMARY
        </div>
        <p style={{ fontFamily: 'var(--font-display)', fontSize: 14, color: 'var(--text-primary)', lineHeight: 1.6 }}>
          {summary}
        </p>
      </div>

      {/* Action badge */}
      <div style={{
        background: act.bg,
        border: `1px solid ${act.color}33`,
        borderRadius: 12,
        padding: '14px 20px',
        display: 'flex',
        alignItems: 'center',
        gap: 12,
      }}>
        <span style={{ fontSize: 20 }}>{act.icon}</span>
        <div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: act.color, letterSpacing: '0.1em' }}>
            POLICY ACTION: {act.label}
          </div>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 12, color: 'var(--text-secondary)', marginTop: 2 }}>
            {action === 'blocked' ? 'Content blocked due to critical risk level'
              : action === 'masked' ? 'Sensitive data has been masked in output'
              : 'Content passed all security checks'}
          </div>
        </div>
      </div>

      {/* Insights list */}
      <div style={{
        background: 'var(--bg-card)',
        border: '1px solid var(--border)',
        borderRadius: 12,
        padding: '20px 24px',
      }}>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--text-muted)', letterSpacing: '0.12em', marginBottom: 14 }}>
          SECURITY INSIGHTS
        </div>
        {insights && insights.length > 0 ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {insights.map((insight, i) => (
              <div key={i} style={{
                display: 'flex',
                gap: 12,
                alignItems: 'flex-start',
                padding: '10px 14px',
                background: 'rgba(0,212,255,0.04)',
                border: '1px solid rgba(0,212,255,0.1)',
                borderRadius: 8,
                animation: `fadeIn 0.3s ease ${i * 0.1}s both`,
              }}>
                <span style={{ color: 'var(--accent-cyan)', fontSize: 14, marginTop: 1, flexShrink: 0 }}>▸</span>
                <span style={{ fontFamily: 'var(--font-display)', fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  {insight}
                </span>
              </div>
            ))}
          </div>
        ) : (
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--text-muted)' }}>
            No insights generated
          </div>
        )}
      </div>
    </div>
  )
}
