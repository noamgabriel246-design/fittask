import { useState } from 'react';

export default function SessionInput({ onAdd }) {
  const [text, setText] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (text.trim()) {
      onAdd(text.trim());
      setText('');
    }
  };

  return (
    <form className="input-wrapper" onSubmit={handleSubmit}>
      <input
        type="text"
        className="workout-input"
        placeholder="משימה חדשה (לדוגמה: לבדוק משקלים לדני)"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button type="submit" className="add-btn">
        הוסף
      </button>
    </form>
  );
}