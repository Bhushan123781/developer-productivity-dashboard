import { useCallback, useRef, useState } from 'react'

export default function FileUpload({ onUpload, loading }) {
  const [dragging, setDragging] = useState(false)
  const [fileName, setFileName] = useState(null)
  const inputRef = useRef(null)

  const handleFile = useCallback((file) => {
    if (!file) return
    if (!file.name.endsWith('.xlsx')) {
      alert('Please upload an .xlsx file')
      return
    }
    setFileName(file.name)
    onUpload(file)
  }, [onUpload])

  const onDrop = useCallback((e) => {
    e.preventDefault()
    setDragging(false)
    handleFile(e.dataTransfer.files[0])
  }, [handleFile])

  const onDragOver = (e) => { e.preventDefault(); setDragging(true) }
  const onDragLeave = () => setDragging(false)

  return (
    <div
      onDragOver={onDragOver}
      onDragLeave={onDragLeave}
      onDrop={onDrop}
      onClick={() => !loading && inputRef.current?.click()}
      style={{
        border: `2px dashed ${dragging ? 'var(--purple)' : 'var(--border-strong)'}`,
        borderRadius: 'var(--radius-lg)',
        padding: '3rem 2rem',
        textAlign: 'center',
        cursor: loading ? 'default' : 'pointer',
        background: dragging ? 'var(--purple-light)' : 'var(--surface)',
        transition: 'all 0.15s ease',
        boxShadow: 'var(--shadow-sm)',
      }}
    >
      <input
        ref={inputRef}
        type="file"
        accept=".xlsx"
        style={{ display: 'none' }}
        onChange={(e) => handleFile(e.target.files[0])}
      />

      {loading ? (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16 }}>
          <div className="spinner" />
          <div>
            <div style={{ fontSize: 15, fontWeight: 500, color: 'var(--text-primary)', marginBottom: 4 }}>
              Analyzing workbook…
            </div>
            {fileName && (
              <div style={{ fontSize: 13, color: 'var(--text-secondary)' }}>
                {fileName}
              </div>
            )}
          </div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', justifyContent: 'center' }}>
            {['Parsing sheets', 'Calculating metrics', 'Generating insights'].map((step, i) => (
              <span key={i} style={{
                fontSize: 12, padding: '4px 10px',
                background: 'var(--surface-2)', borderRadius: 999,
                color: 'var(--text-muted)',
              }}>
                {step}
              </span>
            ))}
          </div>
        </div>
      ) : (
        <>
          <div style={{
            width: 52, height: 52, margin: '0 auto 16px',
            background: 'var(--purple-light)',
            borderRadius: 14,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--purple)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="17 8 12 3 7 8" />
              <line x1="12" y1="3" x2="12" y2="15" />
            </svg>
          </div>

          <div style={{ fontSize: 16, fontWeight: 600, color: 'var(--text-primary)', marginBottom: 6 }}>
            Drop your Excel workbook here
          </div>
          <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 20 }}>
            or click to browse — .xlsx files only
          </div>

          <div style={{
            display: 'inline-flex', gap: 6, flexWrap: 'wrap', justifyContent: 'center',
            maxWidth: 480, margin: '0 auto',
          }}>
            {['Developers', 'Issues', 'PullRequests', 'Deployments', 'Bugs'].map(sheet => (
              <span key={sheet} style={{
                fontSize: 11, fontWeight: 500,
                padding: '4px 10px',
                background: 'var(--surface-2)',
                border: '1px solid var(--border)',
                borderRadius: 999,
                color: 'var(--text-muted)',
                fontFamily: 'var(--font-mono, monospace)',
              }}>
                {sheet}
              </span>
            ))}
          </div>
        </>
      )}
    </div>
  )
}
