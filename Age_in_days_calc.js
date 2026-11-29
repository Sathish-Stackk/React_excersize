import { useState } from "react";

function App() {
  const [date, setDate] = useState("");
  const days = date
    ? Math.floor((new Date() - new Date(date)) / 86400000)
    : 0;

  return (
    <div>
      <h2>Days Since Birth</h2>
      <input type="date" onChange={e => setDate(e.target.value)} />
      <p>Days lived: {days >= 0 ? days : "Invalid date"}</p>
    </div>
  );
}

export default App;
