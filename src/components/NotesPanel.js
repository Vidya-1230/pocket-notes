import React, { useState } from "react";

export default function NotesPanel({ group, notes, addNote, onBack, isMobile }) {
  const [input, setInput] = useState("");

  // Welcome screen when no group is selected
  if (!group) {
    return (
      <div className="main-panel">
        <div className="welcome-section">
          <div className="welcome-image">
            <img
              src="image.png"
              alt="Pocket Notes Illustration"
              className="welcome-illustration"
            />
          </div>
          <h1>Pocket Notes</h1>
          <p className="notes-subtitle">
            Send and receive messages without keeping your phone online.
            <br />
            Use Pocket Notes on up to 4 linked devices and 1 mobile phone
          </p>
          <div className="encryption-badge">
            <span role="img" aria-label="lock" style={{ marginRight: 8 }}>
              🔒
            </span>
            end-to-end encrypted
          </div>
        </div>
      </div>
    );
  }

  // Handlers for submitting notes
  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim()) {
      addNote(input.trim());
      setInput("");
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  return (
    <div className="main-panel">
      {/* Notes header */}
      <div className="notes-header">
        {isMobile && (
          <button className="back-button" onClick={onBack}>
            ←
          </button>
        )}
        <div
          className="group-avatar"
          style={{ backgroundColor: group.color }}
        >
          {group.initials}
        </div>
        <h2>{group.name}</h2>
      </div>

      {/* Notes list */}
      <div className="notes-content">
        {notes.length === 0 ? (
          <div className="no-notes-message">
            No notes yet. Start typing below to add your first note!
          </div>
        ) : (
          notes.map((note) => (
            <div key={note.id} className="note-item">
              <div className="note-text">{note.text}</div>
              <div className="note-timestamp">{note.timestamp}</div>
            </div>
          ))
        )}
      </div>

      {/* Input form */}
      <div className="note-input-form">
        <form onSubmit={handleSubmit}>
          <div className="input-container">
            <div className="input-wrapper">
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Enter your text here..........."
                className="note-input"
                rows="4"
              />
              <button
                type="submit"
                className="send-button"
                disabled={!input.trim()}
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M2 21L23 12L2 3V10L17 12L2 14V21Z"
                    fill="currentColor"
                  />
                </svg>
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}