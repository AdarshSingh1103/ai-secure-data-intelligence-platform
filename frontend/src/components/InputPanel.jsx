import React, { useState } from 'react'
import FileUpload from './FileUpload.jsx'

const INPUT_TYPES = [
  { id: 'text', label: 'Text', icon: '📝', placeholder: 'Paste any text content to analyze for sensitive data...' },
  { id: 'log', label: 'Log', icon: '🗒', placeholder: '2026-01-01 10:00:01 INFO User login\nemail=admin@company.com\npassword=admin123\napi_key=sk-prod-xyz123\nERROR NullPointerException at service.java:45' },
  { id: 'sql', label: 'SQL', icon: '🗃', placeholder: "SELECT * FROM users WHERE password = 'admin123';\n-- db_url=postgres://user:pass@host/db" },
  { id: 'chat', label: 'Chat', icon: '💬', placeholder: 'User: My API key is sk-abc123\nBot: Got it, let me connect...' },
  { id: 'file', label: 'File Upload', icon: '📁', placeholder: '' },
]

export default function InputPanel({ onAnalyze, loading }) {
  const [activeType, setActiveType] = useState('text')
  const [content, setContent] = useState('')
  const [file, setFile] = useState(null)
  const [options, setOptions] = useState({ mask: true, block_high_risk: true, log_analysis: true })

  const currentType = INPUT_TYPES.find(t => t.id === activeType)
  const isFileMode = activeType === 'file'

  const handleSubmit = () => {
    if (isFileMode && file) {
      onAnalyze({ type: 'file', file, options })
    } else if (!isFileMode && content.trim()) {
      onAnalyze({ type: 'text', input_type: activeType, content, options })
    }
  }

  const canSubmit = isFileMode ? !!file : content.trim().length > 0

  const toggleOption = (key) => setOptions(prev => ({ ...prev, [key]: !prev[key] }))

  return (
    <div style={{
      background: 'var(--bg-card)',
      border: '1px solid var(--border)',
      borderRadius: 16,
      overflow: 'hidden',
    }}>
      {/* Input type tabs */}
      <div style={{
        display: 'flex',
        borderBottom: '1px solid var(--border)',
        overflowX: 'auto',
      }}>
        {INPUT_TYPES.map(type => (
          <button
            key={type.id}
            onClick={() => { setActiveType(type.id); setContent('') }}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              padding: '14px 20px',
              background: activeType === type.id
                ? 'rgba(0,212,255,0.08)'
                : 'transparent',
              border: 'none',
              borderBottom: `2px solid ${activeType === type.id ? 'var(--accent-cyan)' : 'transparent'}`,
              color: activeType === type.id ? 'var(--accent-cyan)' : 'var(--text-muted)',
              fontFamily: 'var(--font-mono)',
              fontSize: 11,
              cursor: 'pointer',
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
              whiteSpace: 'nowrap',
              transition: 'all 0.2s',
            }}
          >
            <span style={{ fontSize: 14 }}>{type.icon}</span>
            {type.label}
          </button>
        ))}
      </div>

      <div style={{ padding: 24 }}>
        {isFileMode ? (
          <FileUpload onFileSelect={setFile} file={file} loading={loading} />
        ) : (
          <div style={{ position: 'relative' }}>
            <textarea
              value={content}
              onChange={e => setContent(e.target.value)}
              placeholder={currentType?.placeholder}
              rows={10}
              style={{
                width: '100%',
                background: 'var(--bg-input)',
                border: '1px solid var(--border)',
                borderRadius: 10,
                padding: '14px 16px',
                color: 'var(--text-primary)',
                fontFamily: 'var(--font-mono)',
                fontSize: 13,
                lineHeight: 1.7,
                resize: 'vertical',
                outline: 'none',
                transition: 'border-color 0.2s',
                minHeight: 200,
              }}
              onFocus={e => e.target.style.borderColor = 'var(--border-bright)'}
              onBlur={e => e.target.style.borderColor = 'var(--border)'}
            />
            <div style={{
              position: 'absolute',
              bottom: 10,
              right: 12,
              fontFamily: 'var(--font-mono)',
              fontSize: 10,
              color: 'var(--text-muted)',
            }}>
              {content.length} chars
            </div>
          </div>
        )}

        {/* Options row */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 16, flexWrap: 'wrap', gap: 12 }}>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            {[
              { key: 'mask', label: 'Mask Data' },
              { key: 'block_high_risk', label: 'Block Critical' },
              { key: 'log_analysis', label: 'Log Analysis' },
            ].map(({ key, label }) => (
              <button
                key={key}
                onClick={() => toggleOption(key)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6,
                  padding: '6px 12px',
                  background: options[key] ? 'rgba(0,212,255,0.08)' : 'transparent',
                  border: `1px solid ${options[key] ? 'var(--border-bright)' : 'var(--border)'}`,
                  borderRadius: 20,
                  color: options[key] ? 'var(--accent-cyan)' : 'var(--text-muted)',
                  fontFamily: 'var(--font-mono)',
                  fontSize: 10,
                  cursor: 'pointer',
                  letterSpacing: '0.06em',
                  transition: 'all 0.2s',
                }}
              >
                <span style={{
                  width: 10,
                  height: 10,
                  borderRadius: '50%',
                  background: options[key] ? 'var(--accent-cyan)' : 'var(--border)',
                  display: 'inline-block',
                  flexShrink: 0,
                }} />
                {label}
              </button>
            ))}
          </div>

          <button
            onClick={handleSubmit}
            disabled={!canSubmit || loading}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              padding: '12px 28px',
              background: canSubmit && !loading
                ? 'linear-gradient(135deg, var(--accent-cyan), var(--accent-blue))'
                : 'var(--border)',
              border: 'none',
              borderRadius: 10,
              color: canSubmit && !loading ? '#050a0f' : 'var(--text-muted)',
              fontFamily: 'var(--font-display)',
              fontWeight: 700,
              fontSize: 13,
              letterSpacing: '0.06em',
              cursor: canSubmit && !loading ? 'pointer' : 'not-allowed',
              transition: 'all 0.2s',
              boxShadow: canSubmit && !loading ? '0 0 20px rgba(0,212,255,0.25)' : 'none',
            }}
          >
            {loading ? (
              <>
                <span style={{
                  width: 14,
                  height: 14,
                  border: '2px solid var(--text-muted)',
                  borderTopColor: 'transparent',
                  borderRadius: '50%',
                  display: 'inline-block',
                  animation: 'spin 0.8s linear infinite',
                }} />
                ANALYZING...
              </>
            ) : (
              <>🔍 ANALYZE</>
            )}
          </button>
        </div>
      </div>

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>
    </div>
  )
}
