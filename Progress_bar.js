import { useState } from "react";

function App() {
  const [progress, setProgress] = useState(0);

  return (
    <div>
      <h2>Progress Tracker</h2>
      <div style={{
        width: "250px",
        background: "#ddd",
        borderRadius: "10px"
      }}>
        <div style={{
          width: `${progress}%`,
          background: "green",
          height: "20px",
          borderRadius: "10px"
        }} />
      </div>
      <p>{progress}% Completed</p>
      <button onClick={() =>
        setProgress(p => Math.min(p + 10, 100))}>
        Increase
      </button>
      <button onClick={() => setProgress(0)}>Reset</button>
    </div>
  );
}

export default App;
