import React, { useState } from "react";
import "./App.css";

function App() {
  const [text, setText] = useState("");
  const [question, setQuestion] = useState("");
  const [correct, setCorrect] = useState("");
  const [options, setOptions] = useState([]);
  const [selected, setSelected] = useState("");

  const generate = async () => {
    setSelected("");

    const res = await fetch("http://127.0.0.1:8000/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ paragraph: text }),
    });

    const data = await res.json();

    if (data.error) {
      alert("Paragraph too short!");
      return;
    }

    // highlight blank in yellow
    const highlighted = data.question.replace(
      "_____",
      '<span class="highlight">_____</span>'
    );

    setQuestion(highlighted);
    setCorrect(data.correct);
    setOptions(data.options);
  };

  return (
    <div className="container">
      <h1>AI Quiz Generator</h1>

      <textarea
        className="input-box"
        placeholder="Paste your paragraph here..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <button className="generate-btn" onClick={generate}>
        Generate Question
      </button>

      {question && (
        <h2
          className="question"
          dangerouslySetInnerHTML={{ __html: question }}
        ></h2>
      )}

      <div className="options">
        {options.map((opt, i) => (
          <button
            key={i}
            className={
              selected === ""
                ? "option-btn"
                : opt === correct
                ? "option-btn correct"
                : selected === opt
                ? "option-btn wrong"
                : "option-btn"
            }
            onClick={() => setSelected(opt)}
          >
            {opt}
          </button>
        ))}
      </div>
    </div>
  );
}

export default App;
