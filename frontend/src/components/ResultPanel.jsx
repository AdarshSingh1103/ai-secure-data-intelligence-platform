import React, { useState } from 'react'
import RiskMeter from './RiskMeter.jsx'
import FindingsTable from './FindingsTable.jsx'
import InsightsPanel from './InsightsPanel.jsx'
import LogViewer from './LogViewer.jsx'

export default function ResultPanel({ result, originalContent, inputType }) {
  const [showMasked, setShowMasked] = useState(false)
  const [activeTab, setActiveTab] = useState('findings')

  const tabs = [
    { id: 'findings', label: 'Findings', count: result.findings?.length },
    { id: 'insights', label: 'AI Insights' },
    { id: 'logs', label: 'Log View', hidden: inputType !== 'log' && inputType !== 'file' },
  ].filter(t => !t.hidden)

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16, animation: 'fadeIn 0.4s ease' }}>
      {/* Top row: Risk meter + stats */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 12 }}>
        <RiskMeter riskLevel={result.risk_level} riskScore={result.risk_score} />

        <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 12, padding: '20px 24px' }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--text-muted)', letterSpacing: '0.12em', marginBottom: 12 }}>
            DETECTION STATS
          </div>
          {['critical', 'high', 'medium', 'low'].map(r => {
            const count = result.findings?.filter(f => f.risk === r).length || 0
            const colors = { critical: 'var(--risk-critical)', high: 'var(--risk-high)', medium: 'var(--risk-medium)', low: 'var(--risk-low)' }
            return (
              <div key={r} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: colors[r], textTransform: 'uppercase', letterSpacing: '0.08em' }}>{r}</span>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <div style={{ width: 60, height: 3, background: 'var(--border)', borderRadius: 2, overflow: 'hidden' }}>
                    <div style={{ height: '100%', width: `${Math.min(100, count * 20)}%`, background: colors[r], borderRadius: 2 }} />
                  </div>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: count > 0 ? colors[r] : 'var(--text-muted)', minWidth: 16, textAlign: 'right' }}>{count}</span>
                </div>
              </div>
            )
          })}
        </div>

        <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 12, padding: '20px 24px' }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--text-muted)', letterSpacing: '0.12em', marginBottom: 12 }}>
            METADATA
          </div>
          {[
            { label: 'Input Type', value: result.content_type?.toUpperCase() },
            { label: 'Total Findings', value: result.findings?.length || 0 },
            { label: 'Action', value: result.action?.toUpperCase() },
            { label: 'Masked', value: result.masked_content ? 'YES' : 'NO' },
          ].map(({ label, value }) => (
            <div key={label} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--text-muted)' }}>{label}</span>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--accent-cyan)' }}>{value}</span>
            </div>
          ))}

          {result.masked_content && (
            <button
              onClick={() => setShowMasked(p => !p)}
              style={{
                marginTop: 8,
                width: '100%',
                padding: '6px',
                background: showMasked ? 'rgba(255,170,0,0.1)' : 'rgba(0,212,255,0.08)',
                border: `1px solid ${showMasked ? 'var(--risk-medium)' : 'var(--border-bright)'}`,
                borderRadius: 6,
                color: showMasked ? 'var(--risk-medium)' : 'var(--accent-cyan)',
                fontFamily: 'var(--font-mono)',
                fontSize: 10,
                cursor: 'pointer',
                letterSpacing: '0.08em',
              }}
            >
              {showMasked ? '🔓 SHOW ORIGINAL' : '🎭 SHOW MASKED'}
            </button>
          )}
        </div>
      </div>

      {/* Tabs */}
      <div>
        <div style={{ display: 'flex', gap: 0, borderBottom: '1px solid var(--border)', marginBottom: 0 }}>
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                padding: '10px 20px',
                background: 'transparent',
                border: 'none',
                borderBottom: `2px solid ${activeTab === tab.id ? 'var(--accent-cyan)' : 'transparent'}`,
                color: activeTab === tab.id ? 'var(--accent-cyan)' : 'var(--text-muted)',
                fontFamily: 'var(--font-mono)',
                fontSize: 11,
                cursor: 'pointer',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                transition: 'all 0.2s',
              }}
            >
              {tab.label}{tab.count !== undefined ? ` (${tab.count})` : ''}
            </button>
          ))}
        </div>

        <div style={{ marginTop: 16 }}>
          {activeTab === 'findings' && (
            <FindingsTable findings={result.findings || []} />
          )}
          {activeTab === 'insights' && (
            <InsightsPanel
              insights={result.insights}
              summary={result.summary}
              action={result.action}
            />
          )}
          {activeTab === 'logs' && (
            <LogViewer
              content={originalContent}
              findings={result.findings}
              maskedContent={result.masked_content}
              showMasked={showMasked}
            />
          )}
        </div>
      </div>
    </div>
  )
}
