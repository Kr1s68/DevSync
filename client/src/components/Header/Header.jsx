import React from 'react';
import './Header.css';

function Header({ currentProject, onProjectChange, projects }) {
  return (
    <header className="header">
      <div className="header-content">
        <div className="logo">
          <h1>DevSync</h1>
          <span className="tagline">Team Task Management</span>
        </div>

        {projects && projects.length > 0 && (
          <div className="project-selector">
            <label htmlFor="project-select">Project:</label>
            <select
              id="project-select"
              value={currentProject?._id || ''}
              onChange={(e) => onProjectChange(e.target.value)}
              className="project-dropdown"
            >
              <option value="">All Projects</option>
              {projects.map(project => (
                <option key={project._id} value={project._id}>
                  {project.name} ({project.key})
                </option>
              ))}
            </select>
          </div>
        )}
      </div>
    </header>
  );
}

export default Header;
