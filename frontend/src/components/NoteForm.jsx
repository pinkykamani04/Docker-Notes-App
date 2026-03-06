import { useState, useEffect } from 'react'

const COLORS = [
  { value: '#fef9c3', label: 'Yellow' },
  { value: '#dcfce7', label: 'Green'  },
  { value: '#dbeafe', label: 'Blue'   },
  { value: '#fce7f3', label: 'Pink'   },
  { value: '#ede9fe', label: 'Purple' },
  { value: '#ffedd5', label: 'Orange' },
  { value: '#f1f5f9', label: 'Grey'   },
]

export default function NoteForm({ initial, onSubmit, onCancel }) {
  const [title,   setTitle]   = useState(initial?.title   ?? '')
  const [content, setContent] = useState(initial?.content ?? '')
  const [color,   setColor]   = useState(initial?.color   ?? '#fef9c3')
  const [errors,  setErrors]  = useState({})

  useEffect(() => {
    if (initial) {
      setTitle(initial.title)
      setContent(initial.content)
      setColor(initial.color)
    }
  }, [initial])

  const validate = () => {
    const e = {}
    if (!title.trim())   e.title   = 'Title is required'
    if (!content.trim()) e.content = 'Content is required'
    return e
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const e2 = validate()
    if (Object.keys(e2).length) { setErrors(e2); return }
    onSubmit({ title: title.trim(), content: content.trim(), color })
  }

  return (
    <div className="note-form-card" style={{ borderTop: `4px solid ${color}` }}>
      <h2 className="form-title">{initial ? 'Edit Note' : 'New Note'}</h2>

      <form onSubmit={handleSubmit}>
        <div className="field">
          <label>Title</label>
          <input
            value={title}
            onChange={e => { setTitle(e.target.value); setErrors(v => ({ ...v, title: '' })) }}
            placeholder="Give your note a title…"
            className={errors.title ? 'input-error' : ''}
          />
          {errors.title && <span className="field-error">{errors.title}</span>}
        </div>

        <div className="field">
          <label>Content</label>
          <textarea
            value={content}
            onChange={e => { setContent(e.target.value); setErrors(v => ({ ...v, content: '' })) }}
            placeholder="Write your note…"
            rows={5}
            className={errors.content ? 'input-error' : ''}
          />
          {errors.content && <span className="field-error">{errors.content}</span>}
        </div>

        <div className="field">
          <label>Color</label>
          <div className="color-picker">
            {COLORS.map(c => (
              <button
                key={c.value}
                type="button"
                title={c.label}
                className={`color-swatch ${color === c.value ? 'selected' : ''}`}
                style={{ background: c.value }}
                onClick={() => setColor(c.value)}
              />
            ))}
          </div>
        </div>

        <div className="form-actions">
          <button type="button" className="btn-cancel" onClick={onCancel}>Cancel</button>
          <button type="submit" className="btn-save">
            {initial ? 'Save Changes' : 'Create Note'}
          </button>
        </div>
      </form>
    </div>
  )
}
