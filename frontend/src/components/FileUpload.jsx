import React, { useState, useRef } from 'react'

const ACCEPTED = ['.pdf', '.doc', '.docx', '.txt', '.log', '.sql', '.csv']

export default function FileUpload({ onFileSelect, file, loading }) {
  const [drag, setDrag] = useState(false)
  const inputRef = useRef()

  const handleDrop = (e) => {
    e.preventDefault()
    setDrag(false)
    const dropped = e.dataTransfer.files[0]
    if (dropped) onFileSelect(dropped)
  }

  const handleFile = (e) => {
    const selected = e.target.files[0]
    if (selected) onFileSelect(selected)
  }

  const getFileIcon = (name) => {
    const ext = name?.split('.').pop()?.toLowerCase()
    const icons = { pdf: '📄', doc: '📝', docx: '📝', txt: '📋', log: '🗒', sql: '🗃', csv: '📊' }
    return icons[ext] || '📁'
  }

  return (
    <div
      onDragOver={(e) => { e.preventDefault(); setDrag(true) }}
      onDragLeave={() => setDrag(false)}
      onDrop={handleDrop}
      onClick={() => !file && inputRef.current?.click()}
      style={{
        border: `2px dashed ${drag ? 'var(--accent-cyan)' : file ? 'var(--border-bright)' : 'var(--border)'}`,
        borderRadius: 12,
        padding: file ? '20px 24px' : '40px 24px',
        textAlign: 'center',
        cursor: file ? 'default' : 'pointer',
        transition: 'all 0.2s',
        background: drag
          ? 'rgba(0,212,255,0.05)'
          : file
          ? 'rgba(0,128,255,0.04)'
          : 'var(--bg-input)',
        boxShadow: drag ? '0 0 20px rgba(0,212,255,0.1) inset' : 'none',
      }}
    >
      <input
        ref={inputRef}
        type="file"
        accept={ACCEPTED.join(',')}
        style={{ display: 'none' }}
        onChange={handleFile}
      />

      {file ? (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <span style={{ fontSize: 28 }}>{getFileIcon(file.name)}</span>
            <div style={{ textAlign: 'left' }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--text-primary)' }}>
                {file.name}
              </div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--text-muted)', marginTop: 2 }}>
                {(file.size / 1024).toFixed(1)} KB · {file.type || 'unknown type'}
              </div>
            </div>
          </div>
          <button
            onClick={(e) => { e.stopPropagation(); onFileSelect(null) }}
            style={{
              background: 'rgba(255,0,68,0.1)',
              border: '1px solid rgba(255,0,68,0.3)',
              color: 'var(--risk-critical)',
              borderRadius: 6,
              padding: '6px 12px',
              cursor: 'pointer',
              fontFamily: 'var(--font-mono)',
              fontSize: 11,
            }}
          >
            Remove
          </button>
        </div>
      ) : (
        <>
          <div style={{ fontSize: 36, marginBottom: 12 }}>
            {drag ? '📂' : '📁'}
          </div>
          <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 15, color: 'var(--text-primary)', marginBottom: 6 }}>
            {drag ? 'Drop file here' : 'Drag & drop or click to upload'}
          </div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--text-muted)', letterSpacing: '0.08em' }}>
            SUPPORTED: {ACCEPTED.join(' · ').toUpperCase()}
          </div>
        </>
      )}
    </div>
  )
}
