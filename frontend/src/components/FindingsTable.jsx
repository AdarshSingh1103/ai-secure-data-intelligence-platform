import React, { useState } from 'react'

const RISK_COLORS = {
  low: 'var(--risk-low)',
  medium: 'var(--risk-medium)',
  high: 'var(--risk-high)',
  critical: 'var(--risk-critical)',
}

const RISK_BG = {
  low: 'rgba(0,204,102,0.08)',
  medium: 'rgba(255,170,0,0.08)',
  high: 'rgba(255,85,0,0.08)',
  critical: 'rgba(255,0,68,0.08)',
}

const TYPE_ICONS = {
  email: '📧',
  phone: '📞',
  api_key: '🔑',
  sk_key: '🗝',
  password: '🔐',
  token: '🎫',
  jwt: '🔒',
  aws_key: '☁️',
  secret: '🤫',
  stack_trace: '💥',
  ip_address: '🌐',
  credit_card: '💳',
  private_key: '🔏',
  database_url: '🗄',
  brute_force: '⚠️',
}

export default function FindingsTable({ findings }) {
  const [filter, setFilter] = useState('all')

  const levels = ['all', 'critical', 'high', 'medium', 'low']
  const filtered = filter === 'all' ? findings : findings.filter(f => f.risk === filter)

  const counts = levels.reduce((acc, l) => {
    acc[l] = l === 'all' ? findings.length : findings.filter(f => f.risk === l).length
    return acc
  }, {})

  return (
    <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 12, overflow: 'hidden' }}>
      <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--text-muted)', letterSpacing: '0.12em' }}>
          FINDINGS — {findings.length} DETECTED
        </div>
        <div style={{ display: 'flex', gap: 6 }}>
          {levels.map(l => counts[l] > 0 || l === 'all' ? (
            <button
              key={l}
              onClick={() => setFilter(l)}
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 10,
                padding: '4px 10px',
                borderRadius: 20,
                border: `1px solid ${filter === l ? (RISK_COLORS[l] || 'var(--accent-cyan)') : 'var(--border)'}`,
                background: filter === l ? (RISK_BG[l] || 'rgba(0,212,255,0.1)') : 'transparent',
                color: filter === l ? (RISK_COLORS[l] || 'var(--accent-cyan)') : 'var(--text-muted)',
                cursor: 'pointer',
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                transition: 'all 0.2s',
              }}
            >
              {l} {counts[l] > 0 ? `(${counts[l]})` : ''}
            </button>
          ) : null)}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div style={{ padding: 32, textAlign: 'center', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', fontSize: 12 }}>
          No findings at this risk level
        </div>
      ) : (
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border)' }}>
                {['Type', 'Risk', 'Line', 'Value', 'Description'].map(h => (
                  <th key={h} style={{
                    padding: '10px 16px',
                    textAlign: 'left',
                    fontFamily: 'var(--font-mono)',
                    fontSize: 10,
                    color: 'var(--text-muted)',
                    letterSpacing: '0.1em',
                    fontWeight: 400,
                  }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((f, i) => (
                <tr
                  key={i}
                  style={{
                    borderBottom: '1px solid rgba(26,58,92,0.5)',
                    background: i % 2 === 0 ? 'transparent' : 'rgba(255,255,255,0.01)',
                    transition: 'background 0.15s',
                  }}
                  onMouseEnter={e => e.currentTarget.style.background = RISK_BG[f.risk] || 'rgba(0,212,255,0.04)'}
                  onMouseLeave={e => e.currentTarget.style.background = i % 2 === 0 ? 'transparent' : 'rgba(255,255,255,0.01)'}
                >
                  <td style={{ padding: '10px 16px' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      <span style={{ fontSize: 14 }}>{TYPE_ICONS[f.type] || '🔍'}</span>
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                        {f.type?.replace(/_/g, ' ')}
                      </span>
                    </span>
                  </td>
                  <td style={{ padding: '10px 16px' }}>
                    <span style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: 10,
                      color: RISK_COLORS[f.risk],
                      background: RISK_BG[f.risk],
                      border: `1px solid ${RISK_COLORS[f.risk]}44`,
                      padding: '2px 8px',
                      borderRadius: 4,
                      textTransform: 'uppercase',
                      letterSpacing: '0.1em',
                    }}>
                      {f.risk}
                    </span>
                  </td>
                  <td style={{ padding: '10px 16px', fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-muted)' }}>
                    {f.line ? `L${f.line}` : '—'}
                  </td>
                  <td style={{ padding: '10px 16px', fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--accent-cyan)', maxWidth: 180, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {f.value || '—'}
                  </td>
                  <td style={{ padding: '10px 16px', fontFamily: 'var(--font-display)', fontSize: 12, color: 'var(--text-secondary)' }}>
                    {f.description || '—'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
