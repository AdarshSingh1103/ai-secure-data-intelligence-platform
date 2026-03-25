import React, { useState } from 'react'
import Header from './components/Header.jsx'
import InputPanel from './components/InputPanel.jsx'
import ResultPanel from './components/ResultPanel.jsx'
import { analyzeText, analyzeFile } from './services/api.js'

const SAMPLE_LOG = `2026-03-10 10:00:01 INFO User login email=admin@company.com
2026-03-10 10:00:02 DEBUG Connecting to database postgres://admin:supersecret123@prod-db.internal/appdb
2026-03-10 10:00:03 INFO Auth token: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIxMjMifQ.abc123
2026-03-10 10:00:05 DEBUG API key loaded: api_key=sk-prod-xyz789abcdefghijk
2026-03-10 10:00:06 ERROR password=admin123 stored in plain text!
2026-03-10 10:00:07 ERROR NullPointerException at UserService.java:145
2026-03-10 10:00:08 WARN Failed login attempt from 192.168.1.105
2026-03-10 10:00:09 WARN Failed login attempt from 192.168.1.105
2026-03-10 10:00:10 WARN Failed login attempt from 192.168.1.105
2026-03-10 10:00:11 INFO User phone: +1-555-123-4567 registered
2026-03-10 10:00:12 DEBUG AWS_ACCESS_KEY_ID=AKIAIOSFODNN7EXAMPLE
2026-03-10 10:00:13 INFO Request completed successfully`

export default function App() {
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [originalContent, setOriginalContent] = useState('')
  const [originalInputType, setOriginalInputType] = useState('text')

  const handleAnalyze = async ({ type, input_type, content, file, options }) => {
    setLoading(true)
    setError(null)
    setResult(null)

    try {
      let data
      if (type === 'file' && file) {
        setOriginalContent('')
        setOriginalInputType('file')
        data = await analyzeFile(file, options)
        // Read file for log viewer
        const text = await file.text()
        setOriginalContent(text)
      } else {
        setOriginalContent(content)
        setOriginalInputType(input_type)
        data = await analyzeText({ input_type, content, options })
      }
      setResult(data)
    } catch (err) {
      const msg = err?.response?.data?.detail || err.message || 'Analysis failed. Is the backend running?'
      setError(msg)
    } finally {
      setLoading(false)
    }
  }

  const loadSample = () => {
    // Trigger a sample log analysis
    handleAnalyze({
      type: 'text',
      input_type: 'log',
      content: SAMPLE_LOG,
      options: { mask: true, block_high_risk: true, log_analysis: true }
    })
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Header />

      <main style={{ flex: 1, maxWidth: 1400, margin: '0 auto', width: '100%', padding: '32px 24px' }}>

        {/* Hero */}
        <div style={{ marginBottom: 32, textAlign: 'center' }}>
          <h1 style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 800,
            fontSize: 'clamp(28px, 4vw, 48px)',
            letterSpacing: '-0.02em',
            lineHeight: 1.1,
            marginBottom: 12,
          }}>
            <span style={{ color: 'var(--text-primary)' }}>Intelligent </span>
            <span style={{
              background: 'linear-gradient(90deg, var(--accent-cyan), var(--accent-blue))',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}>Security Scanner</span>
          </h1>
          <p style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 13,
            color: 'var(--text-muted)',
            letterSpacing: '0.06em',
            marginBottom: 16,
          }}>
            AI Gateway · Data Scanner · Log Analyzer · Risk Engine
          </p>
          <button
            onClick={loadSample}
            disabled={loading}
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 11,
              color: 'var(--accent-cyan)',
              background: 'rgba(0,212,255,0.06)',
              border: '1px solid rgba(0,212,255,0.2)',
              borderRadius: 20,
              padding: '6px 18px',
              cursor: 'pointer',
              letterSpacing: '0.08em',
            }}
          >
            ▶ RUN SAMPLE LOG ANALYSIS
          </button>
        </div>

        {/* Two-column layout when result exists */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: result ? '1fr 1.8fr' : '1fr',
          gap: 24,
          alignItems: 'start',
          transition: 'grid-template-columns 0.3s ease',
        }}>
          {/* Input panel */}
          <div>
            <InputPanel onAnalyze={handleAnalyze} loading={loading} />

            {/* Pipeline diagram */}
            {!result && !loading && (
              <div style={{
                marginTop: 20,
                background: 'var(--bg-card)',
                border: '1px solid var(--border)',
                borderRadius: 12,
                padding: '20px 24px',
              }}>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--text-muted)', letterSpacing: '0.12em', marginBottom: 16 }}>
                  PROCESSING PIPELINE
                </div>
                {[
                  { icon: '📥', label: 'Input', sub: 'Text / File / SQL / Log / Chat' },
                  { icon: '✅', label: 'Validation', sub: 'Format & size checks' },
                  { icon: '🔍', label: 'Pattern Detection', sub: '15+ regex rules' },
                  { icon: '🤖', label: 'AI Analysis', sub: 'Claude-powered insights' },
                  { icon: '⚖️', label: 'Risk Engine', sub: 'Score & classify' },
                  { icon: '🛡', label: 'Policy Engine', sub: 'Block / Mask / Allow' },
                  { icon: '📤', label: 'Response', sub: 'Structured JSON output' },
                ].map((step, i, arr) => (
                  <div key={i}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <div style={{
                        width: 32,
                        height: 32,
                        borderRadius: 8,
                        background: 'rgba(0,212,255,0.08)',
                        border: '1px solid var(--border)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: 14,
                        flexShrink: 0,
                      }}>
                        {step.icon}
                      </div>
                      <div>
                        <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 13, color: 'var(--text-primary)' }}>
                          {step.label}
                        </div>
                        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--text-muted)' }}>
                          {step.sub}
                        </div>
                      </div>
                    </div>
                    {i < arr.length - 1 && (
                      <div style={{ marginLeft: 15, height: 10, borderLeft: '1px dashed var(--border)' }} />
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Results panel */}
          {(result || loading || error) && (
            <div>
              {loading && (
                <div style={{
                  background: 'var(--bg-card)',
                  border: '1px solid var(--border)',
                  borderRadius: 16,
                  padding: 48,
                  textAlign: 'center',
                }}>
                  <div style={{
                    width: 48,
                    height: 48,
                    border: '3px solid var(--border)',
                    borderTopColor: 'var(--accent-cyan)',
                    borderRadius: '50%',
                    margin: '0 auto 20px',
                    animation: 'spin 0.8s linear infinite',
                  }} />
                  <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 16, color: 'var(--text-primary)', marginBottom: 6 }}>
                    Analyzing...
                  </div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-muted)' }}>
                    Running detection engine + AI analysis
                  </div>
                </div>
              )}

              {error && (
                <div style={{
                  background: 'rgba(255,0,68,0.06)',
                  border: '1px solid rgba(255,0,68,0.3)',
                  borderRadius: 12,
                  padding: 24,
                  display: 'flex',
                  gap: 12,
                  alignItems: 'flex-start',
                }}>
                  <span style={{ fontSize: 20 }}>🚨</span>
                  <div>
                    <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 14, color: 'var(--risk-critical)', marginBottom: 4 }}>
                      Error
                    </div>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--text-secondary)' }}>
                      {error}
                    </div>
                  </div>
                </div>
              )}

              {result && !loading && (
                <ResultPanel
                  result={result}
                  originalContent={originalContent}
                  inputType={originalInputType}
                />
              )}
            </div>
          )}
        </div>

        {/* Feature cards when idle */}
        {!result && !loading && !error && (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: 12,
            marginTop: 24,
          }}>
            {[
              { icon: '🔑', title: 'API Key Detection', desc: 'Finds exposed API keys, tokens, and secrets' },
              { icon: '🔐', title: 'Password Scanner', desc: 'Detects plain-text passwords and credentials' },
              { icon: '🗒', title: 'Log Analysis', desc: 'Line-by-line security analysis of log files' },
              { icon: '🤖', title: 'AI Insights', desc: 'Claude-powered contextual security insights' },
              { icon: '⚖️', title: 'Risk Scoring', desc: 'Automatic risk classification and scoring' },
              { icon: '🎭', title: 'Data Masking', desc: 'Masks sensitive data in output' },
            ].map(({ icon, title, desc }) => (
              <div key={title} style={{
                background: 'var(--bg-card)',
                border: '1px solid var(--border)',
                borderRadius: 10,
                padding: '16px 18px',
                transition: 'border-color 0.2s',
              }}
                onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--border-bright)'}
                onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border)'}
              >
                <div style={{ fontSize: 22, marginBottom: 8 }}>{icon}</div>
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 13, color: 'var(--text-primary)', marginBottom: 4 }}>{title}</div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--text-muted)', lineHeight: 1.5 }}>{desc}</div>
              </div>
            ))}
          </div>
        )}
      </main>

      <footer style={{
        borderTop: '1px solid var(--border)',
        padding: '16px 24px',
        textAlign: 'center',
        fontFamily: 'var(--font-mono)',
        fontSize: 10,
        color: 'var(--text-muted)',
        letterSpacing: '0.1em',
      }}>
        AI SECURE DATA INTELLIGENCE PLATFORM · HACKATHON 2026 · BUILT WITH FASTAPI + REACT + CLAUDE
      </footer>

      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  )
}
