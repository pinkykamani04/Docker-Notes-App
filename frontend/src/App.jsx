import { useState, useEffect, useCallback } from 'react'
import axios from 'axios'
import NoteForm from './components/NoteForm'
import NoteList from './components/NoteList'

// In Docker, Nginx proxies /api → backend container.
// In local dev, vite.config.js proxy handles it.
const API = '/api/notes'

export default function App() {
  const [notes, setNotes]         = useState([])
  const [search, setSearch]       = useState('')
  const [loading, setLoading]     = useState(true)
  const [error, setError]         = useState(null)
  const [showForm, setShowForm]   = useState(false)
  const [editNote, setEditNote]   = useState(null)

  const fetchNotes = useCallback(async () => {
    try {
      setLoading(true)
      setError(null)
      const res = await axios.get(API, { params: search ? { search } : {} })
      setNotes(res.data)
    } catch (err) {
      setError('Could not connect to the API. Is the backend running?')
    } finally {
      setLoading(false)
    }
  }, [search])

  useEffect(() => {
    const timer = setTimeout(fetchNotes, 300) // debounce search
    return () => clearTimeout(timer)
  }, [fetchNotes])

  const handleCreate = async (data) => {
    await axios.post(API, data)
    setShowForm(false)
    fetchNotes()
  }

  const handleUpdate = async (id, data) => {
    await axios.put(`${API}/${id}`, data)
    setEditNote(null)
    fetchNotes()
  }

  const handleDelete = async (id) => {
    await axios.delete(`${API}/${id}`)
    fetchNotes()
  }

  return (
    <div className="app">
      <header className="header">
        <div className="header-inner">
          <div className="logo">
            <span className="logo-icon">◈</span>
            <span className="logo-text">NoteVault</span>
          </div>
          <div className="header-right">
            <div className="search-wrap">
              <span className="search-icon">⌕</span>
              <input
                className="search"
                placeholder="Search notes…"
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
              {search && (
                <button className="search-clear" onClick={() => setSearch('')}>✕</button>
              )}
            </div>
            <button className="btn-new" onClick={() => { setEditNote(null); setShowForm(true) }}>
              + New Note
            </button>
          </div>
        </div>
      </header>

      <main className="main">
        {(showForm || editNote) && (
          <div className="modal-overlay" onClick={() => { setShowForm(false); setEditNote(null) }}>
            <div onClick={e => e.stopPropagation()}>
              <NoteForm
                initial={editNote}
                onSubmit={editNote ? (d) => handleUpdate(editNote.id, d) : handleCreate}
                onCancel={() => { setShowForm(false); setEditNote(null) }}
              />
            </div>
          </div>
        )}

        {error && (
          <div className="error-banner">
            <span>⚠</span> {error}
          </div>
        )}

        <NoteList
          notes={notes}
          loading={loading}
          onEdit={note => setEditNote(note)}
          onDelete={handleDelete}
        />
      </main>

      <footer className="footer">
        <span>NoteVault · ASP.NET Core + React + PostgreSQL · Containerized with Docker</span>
      </footer>
    </div>
  )
}
