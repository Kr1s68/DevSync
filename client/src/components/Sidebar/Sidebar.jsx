import React, { useState } from 'react';
import './Sidebar.css';

function Sidebar({ projects, users, onCreateProject, onCreateUser }) {
  const [showProjectForm, setShowProjectForm] = useState(false);
  const [showUserForm, setShowUserForm] = useState(false);
  const [projectForm, setProjectForm] = useState({ name: '', key: '', description: '' });
  const [userForm, setUserForm] = useState({ name: '', email: '', role: 'developer' });

  const handleCreateProject = (e) => {
    e.preventDefault();
    onCreateProject(projectForm);
    setProjectForm({ name: '', key: '', description: '' });
    setShowProjectForm(false);
  };

  const handleCreateUser = (e) => {
    e.preventDefault();
    onCreateUser(userForm);
    setUserForm({ name: '', email: '', role: 'developer' });
    setShowUserForm(false);
  };

  return (
    <aside className="sidebar">
      <div className="sidebar-section">
        <div className="section-header">
          <h3>Projects</h3>
          <button onClick={() => setShowProjectForm(!showProjectForm)} className="add-btn">
            +
          </button>
        </div>

        {showProjectForm && (
          <form onSubmit={handleCreateProject} className="quick-form">
            <input
              type="text"
              placeholder="Project Name"
              value={projectForm.name}
              onChange={(e) => setProjectForm({ ...projectForm, name: e.target.value })}
              required
            />
            <input
              type="text"
              placeholder="Key (e.g., DEV)"
              value={projectForm.key}
              onChange={(e) => setProjectForm({ ...projectForm, key: e.target.value.toUpperCase() })}
              required
            />
            <input
              type="text"
              placeholder="Description"
              value={projectForm.description}
              onChange={(e) => setProjectForm({ ...projectForm, description: e.target.value })}
            />
            <div className="form-buttons">
              <button type="submit" className="btn-small btn-primary">Add</button>
              <button type="button" onClick={() => setShowProjectForm(false)} className="btn-small btn-secondary">
                Cancel
              </button>
            </div>
          </form>
        )}

        <ul className="item-list">
          {projects && projects.map(project => (
            <li key={project._id} className="item">
              <span className="project-key">{project.key}</span>
              <span className="item-name">{project.name}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="sidebar-section">
        <div className="section-header">
          <h3>Team Members</h3>
          <button onClick={() => setShowUserForm(!showUserForm)} className="add-btn">
            +
          </button>
        </div>

        {showUserForm && (
          <form onSubmit={handleCreateUser} className="quick-form">
            <input
              type="text"
              placeholder="Name"
              value={userForm.name}
              onChange={(e) => setUserForm({ ...userForm, name: e.target.value })}
              required
            />
            <input
              type="email"
              placeholder="Email"
              value={userForm.email}
              onChange={(e) => setUserForm({ ...userForm, email: e.target.value })}
              required
            />
            <select
              value={userForm.role}
              onChange={(e) => setUserForm({ ...userForm, role: e.target.value })}
            >
              <option value="developer">Developer</option>
              <option value="product-manager">Product Manager</option>
              <option value="admin">Admin</option>
            </select>
            <div className="form-buttons">
              <button type="submit" className="btn-small btn-primary">Add</button>
              <button type="button" onClick={() => setShowUserForm(false)} className="btn-small btn-secondary">
                Cancel
              </button>
            </div>
          </form>
        )}

        <ul className="item-list">
          {users && users.map(user => (
            <li key={user._id} className="item user-item">
              <div className="user-avatar">
                {user.avatar ? (
                  <img src={user.avatar} alt={user.name} />
                ) : (
                  <span>{user.name?.charAt(0).toUpperCase()}</span>
                )}
              </div>
              <div className="user-info">
                <span className="item-name">{user.name}</span>
                <span className="user-role">{user.role}</span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}

export default Sidebar;
