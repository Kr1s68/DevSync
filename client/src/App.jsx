import { useState, useEffect } from 'react';
import Header from './components/Header/Header';
import Sidebar from './components/Sidebar/Sidebar';
import TaskBoard from './components/TaskBoard/TaskBoard';
import TaskModal from './components/TaskModal/TaskModal';
import { tasksAPI, projectsAPI, usersAPI } from './services/api';
import './App.css';

function App() {
  const [tasks, setTasks] = useState([]);
  const [projects, setProjects] = useState([]);
  const [users, setUsers] = useState([]);
  const [currentProject, setCurrentProject] = useState(null);
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch initial data
  useEffect(() => {
    fetchAllData();
  }, []);

  const fetchAllData = async () => {
    try {
      setLoading(true);
      const [tasksData, projectsData, usersData] = await Promise.all([
        tasksAPI.getAll(),
        projectsAPI.getAll(),
        usersAPI.getAll()
      ]);
      setTasks(tasksData);
      setProjects(projectsData);
      setUsers(usersData);
      setError(null);
    } catch (err) {
      setError('Failed to load data. Make sure the server is running.');
      console.error('Error fetching data:', err);
    } finally {
      setLoading(false);
    }
  };

  // Filter tasks by current project
  const filteredTasks = currentProject
    ? tasks.filter(task => task.project?._id === currentProject._id || task.project === currentProject._id)
    : tasks;

  // Task operations
  const handleCreateTask = () => {
    setEditingTask(null);
    setIsTaskModalOpen(true);
  };

  const handleEditTask = (task) => {
    setEditingTask(task);
    setIsTaskModalOpen(true);
  };

  const handleSaveTask = async (taskData) => {
    try {
      if (editingTask) {
        const updatedTask = await tasksAPI.update(editingTask._id, taskData);
        setTasks(tasks.map(t => t._id === updatedTask._id ? updatedTask : t));
      } else {
        const newTask = await tasksAPI.create(taskData);
        setTasks([newTask, ...tasks]);
      }
      setIsTaskModalOpen(false);
      setEditingTask(null);
    } catch (err) {
      console.error('Error saving task:', err);
      alert('Failed to save task');
    }
  };

  const handleDeleteTask = async (taskId) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      try {
        await tasksAPI.delete(taskId);
        setTasks(tasks.filter(t => t._id !== taskId));
      } catch (err) {
        console.error('Error deleting task:', err);
        alert('Failed to delete task');
      }
    }
  };

  // Project operations
  const handleProjectChange = (projectId) => {
    const project = projects.find(p => p._id === projectId);
    setCurrentProject(project || null);
  };

  const handleCreateProject = async (projectData) => {
    try {
      const newProject = await projectsAPI.create(projectData);
      setProjects([newProject, ...projects]);
    } catch (err) {
      console.error('Error creating project:', err);
      alert('Failed to create project');
    }
  };

  // User operations
  const handleCreateUser = async (userData) => {
    try {
      const newUser = await usersAPI.create(userData);
      setUsers([newUser, ...users]);
    } catch (err) {
      console.error('Error creating user:', err);
      alert('Failed to create user');
    }
  };

  if (loading) {
    return (
      <div className="app-container">
        <div className="loading">Loading DevSync...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="app-container">
        <div className="error-message">
          <h2>Error</h2>
          <p>{error}</p>
          <button onClick={fetchAllData} className="retry-btn">Retry</button>
        </div>
      </div>
    );
  }

  return (
    <div className="app-container">
      <Header
        currentProject={currentProject}
        onProjectChange={handleProjectChange}
        projects={projects}
      />

      <div className="main-content">
        <Sidebar
          projects={projects}
          users={users}
          onCreateProject={handleCreateProject}
          onCreateUser={handleCreateUser}
        />

        <main className="content-area">
          <div className="toolbar">
            <h2>{currentProject ? currentProject.name : 'All Tasks'}</h2>
            <button onClick={handleCreateTask} className="create-task-btn">
              + New Task
            </button>
          </div>

          <TaskBoard
            tasks={filteredTasks}
            onEditTask={handleEditTask}
            onDeleteTask={handleDeleteTask}
            users={users}
          />
        </main>
      </div>

      {isTaskModalOpen && (
        <TaskModal
          task={editingTask}
          onSave={handleSaveTask}
          onClose={() => {
            setIsTaskModalOpen(false);
            setEditingTask(null);
          }}
          users={users}
          projects={projects}
          currentProject={currentProject}
        />
      )}
    </div>
  );
}

export default App;
