import { useState, useEffect } from 'react'
import { supabase } from './supabaseClient'

function App() {
  const [notes, setNotes] = useState([])
  const [newNote, setNewNote] = useState("")

  useEffect(() => {
    fetchNotes()
  }, [])

  async function fetchNotes() {
    const { data, error } = await supabase.from('notes').select()
    if (error) console.error(error)
    else setNotes(data)
  }

  async function addNote() {
    if (!newNote) return
    const { data, error } = await supabase.from('notes').insert([{ content: newNote }])
    if (error) console.error(error)
    else {
      setNotes([...notes, ...data])
      setNewNote("")
    }
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>Kwik Notebook</h1>
      <input
        type="text"
        placeholder="Write a note..."
        value={newNote}
        onChange={(e) => setNewNote(e.target.value)}
      />
      <button onClick={addNote}>Add Note</button>

      <ul>
        {notes.map(note => (
          <li key={note.id}>{note.content}</li>
        ))}
      </ul>
    </div>
  )
}

export default App
