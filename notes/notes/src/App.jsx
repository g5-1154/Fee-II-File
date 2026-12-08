import { useEffect, useState } from 'react'
import './App.css'

export function App() {
  const [notes, setNotes] = useState(() => {
    const saved = localStorage.getItem('secure-notes')
    if (saved) return JSON.parse(saved)
    return [{
      id: 1,
      title: 'InfiniteScroll',
      text: 'Used to avoid network congestion so we used that in many apps.',
    }]
  })
  const [draft, setDraft] = useState('')
  const [editingId, setEditingId] = useState(null)

  useEffect(() => {
    localStorage.setItem('secure-notes', JSON.stringify(notes))
  }, [notes])

  function addOrUpdateNote(event) {
    event.preventDefault()
    const text = draft.trim()
    if (!text) return

    if (editingId !== null) {
      setNotes(current => current.map(note =>
        note.id === editingId ? { ...note, text } : note
      ))
      setEditingId(null)
    } else {
      setNotes(current => [{
        id: Date.now(),
        title: 'InfiniteScroll',
        text,
      }, ...current])
    }
    setDraft('')
  }

  function editNote(note) {
    setEditingId(note.id)
    setDraft(note.text)
  }

  function deleteNote(id) {
    setNotes(current => current.filter(note => note.id !== id))
    if (editingId === id) {
      setEditingId(null)
      setDraft('')
    }
  }

  return (
    <main className="app-shell">
      <header className="brand">Logo</header>

      <section className="notes-page">
        <h1>My Secure Notes</h1>

        <form className="note-form" onSubmit={addOrUpdateNote}>
          <label htmlFor="note-text">Write Note</label>
          <textarea
            id="note-text"
            value={draft}
            onChange={event => setDraft(event.target.value)}
            rows="4"
          />
          <button type="submit" className="add-button">
            {editingId !== null ? 'Update Note' : 'Add Note'}
          </button>
        </form>

        <div className="notes-list">
          {notes.map(note => (
            <article className="note-card" key={note.id}>
              <div className="note-copy">
                <h2>{note.title}</h2>
                <p>{note.text}</p>
              </div>
              <div className="note-actions">
                <button type="button" className="edit-button" onClick={() => editNote(note)}>
                  Edit
                </button>
                <button type="button" className="delete-button" onClick={() => deleteNote(note.id)}>
                  Delete
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  )
}

export default App
