import React from 'react';
import TaskCard from '../TaskCard/TaskCard';
import './TaskBoard.css';

function TaskBoard({ tasks, onEditTask, onDeleteTask, users }) {
  const columns = [
    { id: 'todo', title: 'To Do', color: '#e5e7eb' },
    { id: 'in-progress', title: 'In Progress', color: '#fed7aa' },
    { id: 'review', title: 'Review', color: '#fde68a' },
    { id: 'done', title: 'Done', color: '#d1fae5' }
  ];

  const getTasksByStatus = (status) => {
    return tasks.filter(task => task.status === status);
  };

  return (
    <div className="task-board">
      {columns.map(column => (
        <div key={column.id} className="board-column">
          <div className="column-header" style={{ borderTopColor: column.color }}>
            <h3>{column.title}</h3>
            <span className="task-count">{getTasksByStatus(column.id).length}</span>
          </div>
          <div className="column-content">
            {getTasksByStatus(column.id).map(task => (
              <TaskCard
                key={task._id}
                task={task}
                onEdit={onEditTask}
                onDelete={onDeleteTask}
                users={users}
              />
            ))}
            {getTasksByStatus(column.id).length === 0 && (
              <div className="empty-column">
                <p>No tasks</p>
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

export default TaskBoard;
