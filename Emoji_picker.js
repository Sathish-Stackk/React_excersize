import { useState } from "react";

function App() {
  const [selected, setSelected] = useState("😊");
  const emojis = ["😀", "😂", "😍", "🔥", "🚀", "❤️", "🎯"];

  return (
    <div>
      <h2>Emoji Picker</h2>
      <h1>{selected}</h1>
      {emojis.map((emoji, i) => (
        <button key={i} onClick={() => setSelected(emoji)}>
          {emoji}
        </button>
      ))}
    </div>
  );
}

export default App;
