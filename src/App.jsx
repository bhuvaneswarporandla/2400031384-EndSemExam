// src/App.js
import React, { useState, useEffect } from 'react';

export default function App() {
  const [notes, setNotes] = useState(() => {
    // get notes from localStorage or return empty array
    return JSON.parse(localStorage.getItem('notes') || '[]');
  });

  const [text, setText] = useState('');

  // save notes to localStorage whenever notes change
  useEffect(() => {
    localStorage.setItem('notes', JSON.stringify(notes));
  }, [notes]);

  function addNote() {
    if (!text.trim()) return; // avoid adding empty notes
    setNotes([{ id: Date.now(), text }, ...notes]);
    setText('');
  }

  function removeNote(id) {
    setNotes(notes.filter(n => n.id !== id));
  }

  function editNote(id, newText) {
    setNotes(
      notes.map(n =>
        n.id === id ? { ...n, text: newText } : n
      )
    );
  }

  return (
    <div style={{ padding: '20px' }}>
      <h1>Notes App</h1>
      <input
        value={text}
        onChange={e => setText(e.target.value)}
        placeholder="Type a note..."
        style={{ width: '250px', marginRight: '8px' }}
      />
      <button onClick={addNote}>Add</button>

      <ul style={{ listStyle: 'none', padding: 0, marginTop: '20px' }}>
        {notes.map(n => (
          <li key={n.id} style={{ marginBottom: '10px' }}>
            <textarea
              value={n.text}
              onChange={e => editNote(n.id, e.target.value)}
              rows="2"
              cols="30"
            />
            <button
              onClick={() => removeNote(n.id)}
              style={{ marginLeft: '8px' }}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
