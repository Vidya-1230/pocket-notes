import React, { useState, useEffect } from "react";
import NotesPanel from "./components/NotesPanel";
import CreateGroupModal from "./components/CreateGroupModal";
import Sidebar from "./components/Sidebar";
import "./styles.css";

function App() {
  const [groups, setGroups] = useState(() => {
    const saved = localStorage.getItem("groups");
    return saved ? JSON.parse(saved) : [];
  });

  const [selectedGroup, setSelectedGroup] = useState(null);

  const [notes, setNotes] = useState(() => {
    const saved = localStorage.getItem("notes");
    return saved ? JSON.parse(saved) : {};
  });

  const [showModal, setShowModal] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    localStorage.setItem("groups", JSON.stringify(groups));
  }, [groups]);

  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  const addGroup = (name, color) => {
    const isDuplicate = groups.some(group =>
      group.name.toLowerCase().trim() === name.toLowerCase().trim()
    );

    if (isDuplicate) {
      alert("Group name already exists! Please choose a different name.");
      return;
    }

    const newGroup = {
      id: Date.now(),
      name,
      color,
      initials: name
        .split(" ")
        .map((w) => w[0])
        .join("")
        .toUpperCase(),
    };

    setGroups([...groups, newGroup]);
    if (!isMobile) {
      setSelectedGroup(newGroup);
    }
    setShowModal(false);
  };

  const addNote = (text) => {
    if (!selectedGroup || !text) return;

    const now = new Date();
    const day = now.getDate();
    const month = now.toLocaleDateString('en', { month: 'short' });
    const year = now.getFullYear();
    const hours = now.getHours();
    const minutes = now.getMinutes().toString().padStart(2, '0');
    const ampm = hours >= 12 ? 'PM' : 'AM';
    const displayHours = hours % 12 || 12;
    const timestamp = `${day} ${month} ${year} • ${displayHours}:${minutes} ${ampm}`;

    const note = {
      id: Date.now(),
      text,
      timestamp: timestamp,
    };

    setNotes({
      ...notes,
      [selectedGroup.id]: [...(notes[selectedGroup.id] || []), note],
    });
  };

  const selectGroup = (group) => {
    setSelectedGroup(group);
  };

  const goBackToGroups = () => {
    setSelectedGroup(null);
  };

  return (
    <div className="app">
      {(!selectedGroup || !isMobile) && (
        <Sidebar
          groups={groups}
          selectedGroup={selectedGroup}
          onGroupSelect={selectGroup}
          onAddGroup={() => setShowModal(true)}
        />
      )}

      {(selectedGroup || !isMobile) && (
        <NotesPanel
          group={selectedGroup}
          notes={notes[selectedGroup?.id] || []}
          addNote={addNote}
          onBack={goBackToGroups}
          isMobile={isMobile}
        />
      )}

      {showModal && (
        <CreateGroupModal
          close={() => setShowModal(false)}
          addGroup={addGroup}
        />
      )}
    </div>
  );
}

export default App;
