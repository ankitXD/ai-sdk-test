import React, { useState } from "react";

const lightStyles = {
  container: {
    maxWidth: "100vh",
    width: "95vw",
    margin: "32px auto",
    padding: "18px",
    border: "1px solid #ddd",
    borderRadius: "8px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.07)",
    background: "#fafafa",
    fontFamily: "sans-serif",
  },
  textarea: {
    width: "95%",
    minHeight: "80px",
    marginBottom: "12px",
    padding: "8px",
    borderRadius: "4px",
    border: "1px solid #ccc",
    fontSize: "16px",
    resize: "vertical",
    background: "#fff",
    color: "#222",
  },
  button: {
    padding: "8px 20px",
    borderRadius: "4px",
    border: "none",
    background: "#007bff",
    color: "#fff",
    fontWeight: "bold",
    cursor: "pointer",
    marginBottom: "16px",
  },
  response: {
    background: "#e9ecef",
    padding: "10px",
    borderRadius: "4px",
    minHeight: "40px",
    marginTop: "8px",
    color: "#333",
    whiteSpace: "pre-wrap",
  },
};

const darkStyles = {
  container: {
    ...lightStyles.container,
    border: "1px solid #333",
    background: "#181818",
    boxShadow: "0 2px 8px rgba(0,0,0,0.5)",
    color: "#eee",
  },
  textarea: {
    ...lightStyles.textarea,
    background: "#222",
    color: "#eee",
    border: "1px solid #444",
  },
  button: {
    ...lightStyles.button,
    background: "#4444ff",
    color: "#fff",
  },
  response: {
    ...lightStyles.response,
    background: "#222",
    color: "#fff",
  },
};

const App = () => {
  const [input, setInput] = useState("");
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  const handleSend = async () => {
    setResponse(""); // reset
    setLoading(true);

    const res = await fetch(
      "https://ai-sdk-demo.onrender.com/api/ai/chat/stream",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: input }),
      }
    );

    // ✅ Use ReadableStream to handle chunks
    const reader = res.body.getReader();
    const decoder = new TextDecoder();
    let done = false;

    while (!done) {
      const { value, done: readerDone } = await reader.read();
      done = readerDone;

      if (value) {
        const chunk = decoder.decode(value, { stream: true });
        setResponse((prev) => prev + chunk);
      }
    }

    setLoading(false);
  };

  // Toggle dark mode
  const toggleDarkMode = () => {
    setDarkMode((prev) => !prev);
  };

  // Apply dark mode styles if darkMode is true
  const appliedStyles = darkMode ? darkStyles : lightStyles;

  return (
    <div
      style={{
        minHeight: "100vh",
        background: darkMode ? "#121212" : "#f5f5f5",
        transition: "background 0.3s",
      }}
    >
      <div style={appliedStyles.container}>
        <div>Made using AI SDK (Streaming)</div>
        <button>
          <a target="_blank" href="https://ai-sdk-demo.onrender.com/health">
            Click on this to Activate Render
          </a>
        </button>
        <button
          onClick={toggleDarkMode}
          style={{
            ...appliedStyles.button,
            marginBottom: "24px",
            width: "100%",
          }}
        >
          {darkMode ? "Light Mode" : "Dark Mode"}
        </button>
        <textarea
          style={appliedStyles.textarea}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type your message..."
        />
        <button
          style={appliedStyles.button}
          onClick={handleSend}
          disabled={loading}
        >
          {loading ? "Streaming..." : "Send"}
        </button>
        <div style={appliedStyles.response}>{response}</div>
      </div>
    </div>
  );
};

export default App;
