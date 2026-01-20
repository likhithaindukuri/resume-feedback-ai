import { useState } from "react";
import "./App.css";

function App() {
  const [resume, setResume] = useState("");
  const [feedback, setFeedback] = useState([]);
  const [strengths, setStrengths] = useState([]);

  const analyzeResume = () => {
    let suggestions = [];
    let strongPoints = [];

    const text = resume.toLowerCase();

    // Suggestions
    if (!text.includes("react")) {
      suggestions.push("Consider adding React projects or hands-on experience.");
    } else {
      strongPoints.push("Good exposure to React.");
    }

    if (!text.includes("api")) {
      suggestions.push("Mention API integration or backend development experience.");
    } else {
      strongPoints.push("Backend/API integration experience is visible.");
    }

    if (!text.includes("project")) {
      suggestions.push("Add 2–3 strong personal or academic projects.");
    } else {
      strongPoints.push("Strong project-based learning.");
    }

    if (suggestions.length === 0) {
      suggestions.push("Your resume looks strong for entry-level software roles.");
    }

    setFeedback(suggestions);
    setStrengths(strongPoints);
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

      {/* Strengths Section */}
      {strengths.length > 0 && (
        <>
          <p style={{ marginTop: "20px" }}><b>Strengths:</b></p>
          <ul>
            {strengths.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </>
      )}

      {/* Feedback Section */}
      {feedback.length > 0 && (
        <>
          <p><b>Suggestions:</b></p>
          <ul>
            {feedback.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}

export default App;
