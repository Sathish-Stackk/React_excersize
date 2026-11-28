import { useState, useEffect } from "react";

function App() {
  const [note, setNote] = useState("");
  const [notes, setNotes] = useState(() =>
    JSON.parse(localStorage.getItem("notes") || "[]")
  );

  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  const addNote = () => {
    if (!note.trim()) return;
    setNotes([...notes, note]);
    setNote("");
  };

  return (
    <div>
      <h2>My Notes</h2>
      <input value={note} onChange={e => setNote(e.target.value)}
        placeholder="Write a note..." />
      <button onClick={addNote}>Save Note</button>
      {notes.map((n, i) => <p key={i}>{n}</p>)}
    </div>
  );
}

export default App;
