import React, { useState } from "react";

export default function CreateGroupModal({ close, addGroup }) {
  const [name, setName] = useState("");
  const [color, setColor] = useState("");

  const COLORS = [
    "#B38BFA", 
    "#FF79F2", 
    "#43E6FC", 
    "#F19576", 
    "#0047FF", 
    "#6691FF"
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // 🚨 ADD MINIMUM LENGTH VALIDATION
    if (name.trim().length < 2) {
      alert("Group name must be at least 2 characters long!");
      return;
    }
    
    if (name && color) {
      addGroup(name, color);
      // This already closes modal in App.js
    }
  };

  return (
    <div className="modal-overlay" onClick={close}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <h2>Create New group</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-row">
            <label>Group Name</label>
            <input
              type="text"
              placeholder="Enter group name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          <div className="form-row">
            <label>Choose colour</label>
            <div className="color-options">
              {COLORS.map((c) => (
                <div
                  key={c}
                  className={`color-option${color === c ? " selected" : ""}`}
                  style={{ backgroundColor: c }}
                  onClick={() => setColor(c)}
                />
              ))}
            </div>
          </div>
          <div className="modal-actions">
            <button 
              type="submit" 
              className="create-button" 
              disabled={!name || !color}
            >
              Create
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
