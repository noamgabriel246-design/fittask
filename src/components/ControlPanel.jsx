export default function ControlPanel({ 
  count, 
  filter, 
  setFilter, 
  onClearCompleted 
}) {
  return (
    <div className="control-panel">
      <span>{count} משימות נותרו</span>

      <div className="filters">
        <button 
          className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
          onClick={() => setFilter('all')}
        >
          הכל
        </button>
        <button 
          className={`filter-btn ${filter === 'active' ? 'active' : ''}`}
          onClick={() => setFilter('active')}
        >
          לביצוע
        </button>
        <button 
          className={`filter-btn ${filter === 'completed' ? 'active' : ''}`}
          onClick={() => setFilter('completed')}
        >
          הושלם
        </button>
      </div>

      <button className="clear-btn" onClick={onClearCompleted}>
        נקה שהושלמו
      </button>
    </div>
  );
}