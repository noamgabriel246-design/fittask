import SessionItem from './SessionItem';

export default function SessionList({ tasks, onToggle, onDelete, onEdit }) {
  if (tasks.length === 0) {
    return <p style={{textAlign: 'center', color: '#555', marginTop: '20px'}}>אין משימות להצגה. זמן למנוחה! 💪</p>;
  }

  return (
    <ul className="session-list">
      {tasks.map(task => (
        <SessionItem
          key={task.id}
          task={task}
          onToggle={onToggle}
          onDelete={onDelete}
          onEdit={onEdit}
        />
      ))}
    </ul>
  );
}