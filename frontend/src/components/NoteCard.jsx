import { useState } from 'react'

export default function NoteCard({ note, onEdit, onDelete }) {
  const [confirmDelete, setConfirmDelete] = useState(false)

  const formatDate = (iso) =>
    new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })

  return (
    <div className="note-card" style={{ background: note.color, borderTop: `3px solid ${darken(note.color)}` }}>
      <div className="card-body">
        <h3 className="card-title">{note.title}</h3>
        <p className="card-content">{note.content}</p>
      </div>

      <div className="card-footer">
        <span className="card-date">{formatDate(note.updatedAt || note.createdAt)}</span>
        <div className="card-actions">
          {confirmDelete ? (
            <>
              <button className="btn-confirm-delete" onClick={() => onDelete(note.id)}>Delete?</button>
              <button className="btn-icon" onClick={() => setConfirmDelete(false)}>✕</button>
            </>
          ) : (
            <>
              <button className="btn-icon" title="Edit" onClick={() => onEdit(note)}>✎</button>
              <button className="btn-icon danger" title="Delete" onClick={() => setConfirmDelete(true)}>⌫</button>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

// Slightly darken hex color for border accent
function darken(hex) {
  const n = parseInt(hex.replace('#', ''), 16)
  const r = Math.max(0, (n >> 16) - 30)
  const g = Math.max(0, ((n >> 8) & 0xff) - 30)
  const b = Math.max(0, (n & 0xff) - 30)
  return `#${[r, g, b].map(x => x.toString(16).padStart(2, '0')).join('')}`
}
