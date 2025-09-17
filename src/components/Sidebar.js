import React from "react";

export default function Sidebar({ groups, selectedGroup, onGroupSelect, onAddGroup, isMobile }) {
  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <h1>Pocket Notes</h1>
      </div>
      
      <div className="groups-container">
        {groups.length === 0 ? (
          <div className="no-groups-message">
            No groups yet. Click the + button to create your first group!
          </div>
        ) : (
          groups.map((group) => (
            <div
              key={group.id}
              className={`group-item ${selectedGroup?.id === group.id ? 'selected' : ''}`}
              onClick={() => onGroupSelect(group)}
            >
              <div 
                className="group-avatar" 
                style={{ backgroundColor: group.color }}
              >
                {group.initials}
              </div>
              <span className="group-name">{group.name}</span>
            </div>
          ))
        )}
      </div>
      
      <button className="floating-add-btn" onClick={onAddGroup}>
        +
      </button>
    </div>
  );
}
