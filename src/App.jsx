import { useState, useEffect } from 'react';
import SessionInput from './components/SessionInput';
import SessionList from './components/SessionList';
import ControlPanel from './components/ControlPanel';
import './App.css';

function App() {
  // אתחול State עם פונקציה (Lazy Init) לקריאה מ-LocalStorage
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('fitTaskData');
    return saved ? JSON.parse(saved) : [];
  });

  const [filter, setFilter] = useState('all');

  // שמירה ל-LocalStorage בכל שינוי במשימות
  useEffect(() => {
    localStorage.setItem('fitTaskData', JSON.stringify(tasks));
  }, [tasks]);

  // פונקציות ליבה (CRUD)
  const addTask = (text) => {
    const newTask = {
      id: crypto.randomUUID(),
      text,
      completed: false
    };
    setTasks([newTask, ...tasks]);
  };

  const toggleTask = (id) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  const editTask = (id, newText) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, text: newText } : t));
  };

  const clearCompleted = () => {
    setTasks(tasks.filter(t => !t.completed));
  };

  // לוגיקת סינון
  const filteredTasks = tasks.filter(task => {
    if (filter === 'active') return !task.completed;
    if (filter === 'completed') return task.completed;
    return true;
  });

  const activeCount = tasks.filter(t => !t.completed).length;

  return (
    <div className="app-container">
      <header className="header">
        <h1>FitTask</h1>
        <p>מנהל המשימות האישי שלך</p>
      </header>

      <main>
        <SessionInput onAdd={addTask} />
        
        <SessionList 
          tasks={filteredTasks} 
          onToggle={toggleTask} 
          onDelete={deleteTask}
          onEdit={editTask}
        />

        <ControlPanel 
          count={activeCount}
          filter={filter}
          setFilter={setFilter}
          onClearCompleted={clearCompleted}
        />
      </main>
    </div>
  );
}

export default App;