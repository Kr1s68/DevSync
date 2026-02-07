import React from 'react';
import './TaskCard.css';

function TaskCard({ task, onEdit, onDelete, users }) {
  const getPriorityClass = (priority) => {
    const classes = {
      low: 'priority-low',
      medium: 'priority-medium',
      high: 'priority-high',
      urgent: 'priority-urgent'
    };
    return classes[priority] || 'priority-medium';
  };

  const assignee = users?.find(u => u._id === task.assignee?._id || task.assignee);

  return (
    <div className="task-card">
      <div className="task-header">
        <div className="task-priority-indicator">
          <span className={`priority-badge ${getPriorityClass(task.priority)}`}>
            {task.priority}
          </span>
        </div>
        <div className="task-actions">
          <button onClick={() => onEdit(task)} className="btn-icon" title="Edit">
            ✏️
          </button>
          <button onClick={() => onDelete(task._id)} className="btn-icon" title="Delete">
            🗑️
          </button>
        </div>
      </div>

      <h3 className="task-title">{task.title}</h3>

      {task.description && (
        <p className="task-description">{task.description}</p>
      )}

      {task.tags && task.tags.length > 0 && (
        <div className="task-tags">
          {task.tags.map((tag, index) => (
            <span key={index} className="tag">{tag}</span>
          ))}
        </div>
      )}

      <div className="task-footer">
        {assignee && (
          <div className="task-assignee">
            <div className="avatar">
              {assignee.avatar ? (
                <img src={assignee.avatar} alt={assignee.name} />
              ) : (
                <span>{assignee.name?.charAt(0).toUpperCase()}</span>
              )}
            </div>
            <span className="assignee-name">{assignee.name}</span>
          </div>
        )}

        {task.dueDate && (
          <div className="task-due-date">
            📅 {new Date(task.dueDate).toLocaleDateString()}
          </div>
        )}
      </div>
    </div>
  );
}

export default TaskCard;
