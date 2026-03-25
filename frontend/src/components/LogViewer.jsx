import React, { useMemo } from 'react'

const RISK_COLORS = {
  low: 'var(--risk-low)',
  medium: 'var(--risk-medium)',
  high: 'var(--risk-high)',
  critical: 'var(--risk-critical)',
}

const RISK_BG = {
  low: 'rgba(0,204,102,0.06)',
  medium: 'rgba(255,170,0,0.08)',
  high: 'rgba(255,85,0,0.1)',
  critical: 'rgba(255,0,68,0.12)',
}

export default function LogViewer({ content, findings, maskedContent, showMasked }) {
  const displayContent = showMasked && maskedContent ? maskedContent : content
  const lines = displayContent ? displayContent.split('\n') : []

  // Map line number → worst risk
  const lineRiskMap = useMemo(() => {
    const map = {}
    const riskOrder = { low: 1, medium: 2, high: 3, critical: 4 }
    findings?.forEach(f => {
      if (f.line) {
        const existing = map[f.line]
        if (!existing || riskOrder[f.risk] > riskOrder[existing]) {
          map[f.line] = f.risk
        }
      }
    })
    return map
  }, [findings])

  if (!content) return null

  return (
    <div style={{
      background: 'var(--bg-card)',
      border: '1px solid var(--border)',
      borderRadius: 12,
      overflow: 'hidden',
    }}>
      <div style={{
        padding: '12px 20px',
        borderBottom: '1px solid var(--border)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
      }}>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--text-muted)', letterSpacing: '0.12em' }}>
          LOG VIEWER — {lines.length} LINES
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          {['critical', 'high', 'medium', 'low'].map(r => {
            const count = findings?.filter(f => f.risk === r).length || 0
            if (!count) return null
            return (
              <span key={r} style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 9,
                padding: '2px 8px',
                borderRadius: 10,
                background: RISK_BG[r],
                color: RISK_COLORS[r],
                border: `1px solid ${RISK_COLORS[r]}44`,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
              }}>
                {count} {r}
              </span>
            )
          })}
        </div>
      </div>

      <div style={{
        maxHeight: 420,
        overflowY: 'auto',
        fontFamily: 'var(--font-mono)',
        fontSize: 12,
        lineHeight: 1.7,
      }}>
        {lines.map((line, idx) => {
          const lineNum = idx + 1
          const risk = lineRiskMap[lineNum]
          return (
            <div
              key={idx}
              style={{
                display: 'flex',
                background: risk ? RISK_BG[risk] : 'transparent',
                borderLeft: risk ? `3px solid ${RISK_COLORS[risk]}` : '3px solid transparent',
                transition: 'background 0.15s',
              }}
            >
              <span style={{
                minWidth: 48,
                padding: '0 12px',
                color: risk ? RISK_COLORS[risk] : 'var(--text-muted)',
                textAlign: 'right',
                userSelect: 'none',
                fontSize: 10,
                opacity: 0.7,
                flexShrink: 0,
                lineHeight: 1.7,
              }}>
                {lineNum}
              </span>
              <span style={{
                padding: '0 12px',
                color: risk ? 'var(--text-primary)' : 'var(--text-secondary)',
                whiteSpace: 'pre-wrap',
                wordBreak: 'break-all',
                flex: 1,
              }}>
                {line || ' '}
              </span>
              {risk && (
                <span style={{
                  padding: '0 8px',
                  fontSize: 10,
                  color: RISK_COLORS[risk],
                  flexShrink: 0,
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                  opacity: 0.8,
                }}>
                  ◀ {risk}
                </span>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
