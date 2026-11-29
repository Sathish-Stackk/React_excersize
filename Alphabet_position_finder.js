import { useState } from "react";

function App() {
  const [letter, setLetter] = useState("");

  const position = letter.toUpperCase().charCodeAt(0) - 64;

  return (
    <div>
      <h2>Alphabet Position Finder</h2>
      <input maxLength="1" placeholder="Enter a letter"
        onChange={e => setLetter(e.target.value)} />
      <p>Position: {letter.match(/^[a-z]$/i) ? position : "--"}</p>
    </div>
  );
}

export default App;
