import { useState } from "react";

function App() {
  const [email, setEmail] = useState("");
  const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  return (
    <div>
      <h2>Email Validator</h2>
      <input value={email} placeholder="Enter email"
        onChange={e => setEmail(e.target.value)} />
      {email && <p>{valid ? "Valid Email" : "Invalid Email"}</p>}
    </div>
  );
}

export default App;
