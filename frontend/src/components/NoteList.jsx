import NoteCard from './NoteCard'

export default function NoteList({ notes, loading, onEdit, onDelete }) {
  if (loading) {
    return (
      <div className="state-container">
        <div className="spinner" />
        <p>Loading notes…</p>
      </div>
    )
  }

  if (notes.length === 0) {
    return (
      <div className="state-container empty">
        <div className="empty-icon">◈</div>
        <h3>No notes yet</h3>
        <p>Click <strong>+ New Note</strong> to create your first one</p>
      </div>
    )
  }

  return (
    <div className="notes-grid">
      {notes.map(note => (
        <NoteCard
          key={note.id}
          note={note}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  )
}
