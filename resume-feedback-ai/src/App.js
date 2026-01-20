import { useState } from "react";
import "./App.css";

function App() {
  const [resume, setResume] = useState("");
  const [feedback, setFeedback] = useState("");

  const analyzeResume = () => {
    let suggestions = [];

    if (!resume.toLowerCase().includes("react")) {
      suggestions.push("Consider adding React projects or experience.");
    }
    if (!resume.toLowerCase().includes("api")) {
      suggestions.push("Mention API integration or backend experience.");
    }
    if (!resume.toLowerCase().includes("project")) {
      suggestions.push("Add 2–3 strong personal or academic projects.");
    }

    if (suggestions.length === 0) {
      setFeedback("Great resume! Your profile looks strong for entry-level roles.");
    } else {
      setFeedback(suggestions.join(" "));
    }
  };

  return (
    <div style={{ padding: "40px", maxWidth: "700px", margin: "auto" }}>
      <h2>AI Resume Feedback Tool (Prototype)</h2>

      <textarea
        rows="10"
        style={{ width: "100%", padding: "10px" }}
        placeholder="Paste your resume text here..."
        value={resume}
        onChange={(e) => setResume(e.target.value)}
      />

      <br /><br />

      <button onClick={analyzeResume} style={{ padding: "10px 20px" }}>
        Analyze Resume
      </button>

      <p style={{ marginTop: "20px" }}><b>Feedback:</b></p>
      <p>{feedback}</p>
    </div>
  );
}

export default App;
