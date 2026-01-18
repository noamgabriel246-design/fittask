import { useState } from 'react';

export default function SessionItem({ task, onToggle, onDelete, onEdit }) {
  const [isEditing, setIsEditing] = useState(false);
  const [newText, setNewText] = useState(task.text);

  const handleSave = () => {
    if (newText.trim()) {
      onEdit(task.id, newText);
      setIsEditing(false);
    }
  };

  return (
    <li className={`session-item ${task.completed ? 'completed' : ''}`}>
      <div className="checkbox-wrapper">
        <div 
          className={`custom-checkbox ${task.completed ? 'checked' : ''}`}
          onClick={() => onToggle(task.id)}
        >
          <span>✓</span>
        </div>

        {isEditing ? (
          <input
            type="text"
            className="edit-input"
            value={newText}
            onChange={(e) => setNewText(e.target.value)}
            onBlur={handleSave}
            onKeyDown={(e) => e.key === 'Enter' && handleSave()}
            autoFocus
          />
        ) : (
          <span className="text">{task.text}</span>
        )}
      </div>

      <div className="actions">
        <button className="action-btn" onClick={() => setIsEditing(true)}>
          ✎
        </button>
        <button className="action-btn delete-btn" onClick={() => onDelete(task.id)}>
          ✕
        </button>
      </div>
    </li>
  );
}