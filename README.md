# DevSync - Team Task Management Application

DevSync is a Jira-like task management web application designed to help developer teams synchronize tasks with product managers and each other.

## Features

- **Kanban Board**: Visualize tasks across different stages (To Do, In Progress, Review, Done)
- **Task Management**: Create, edit, and delete tasks with detailed information
- **Project Organization**: Manage multiple projects and filter tasks by project
- **Team Collaboration**: Assign tasks to team members and track progress
- **Priority Levels**: Set task priorities (Low, Medium, High, Urgent)
- **Responsive Design**: Works seamlessly on desktop and mobile devices

## Technology Stack

### Frontend
- **React.js** - UI framework
- **Vite** - Build tool and dev server
- **Vanilla CSS** - Styling

### Backend
- **Node.js** - Runtime environment
- **Express** - Web application framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling

## Project Structure

```
DevSync/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/    # React components
│   │   ├── services/      # API service layer
│   │   ├── App.jsx        # Main application component
│   │   └── main.jsx       # Entry point
│   └── package.json
│
├── server/                # Node.js backend
│   ├── models/           # MongoDB models
│   ├── routes/           # API routes
│   ├── server.js         # Server entry point
│   └── package.json
│
└── README.md
```

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (installed and running locally)
- npm or yarn package manager

### Backend Setup

1. Navigate to the server directory:
```bash
cd server
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the server directory (already created):
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/devsync
```

4. Start the server:
```bash
npm run dev
```

The backend server will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the client directory:
```bash
cd client
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:5173`

## Usage

1. **Start MongoDB**: Ensure MongoDB is running on your system
2. **Start Backend**: Run `npm run dev` in the server directory
3. **Start Frontend**: Run `npm run dev` in the client directory
4. **Access Application**: Open `http://localhost:5173` in your browser

### Getting Started with DevSync

1. **Create a Project**: Click the "+" button in the Projects section of the sidebar
2. **Add Team Members**: Click the "+" button in the Team Members section
3. **Create Tasks**: Click the "+ New Task" button in the toolbar
4. **Manage Tasks**:
   - Drag tasks between columns (To Do, In Progress, Review, Done)
   - Edit tasks by clicking the edit icon
   - Delete tasks by clicking the trash icon
5. **Filter by Project**: Use the project dropdown in the header to filter tasks

## API Endpoints

### Tasks
- `GET /api/tasks` - Get all tasks
- `GET /api/tasks/project/:projectId` - Get tasks by project
- `GET /api/tasks/:id` - Get single task
- `POST /api/tasks` - Create new task
- `PATCH /api/tasks/:id` - Update task
- `DELETE /api/tasks/:id` - Delete task

### Projects
- `GET /api/projects` - Get all projects
- `GET /api/projects/:id` - Get single project
- `POST /api/projects` - Create new project
- `PATCH /api/projects/:id` - Update project
- `DELETE /api/projects/:id` - Delete project

### Users
- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get single user
- `POST /api/users` - Create new user
- `PATCH /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user

## Development

### Backend Development
```bash
cd server
npm run dev  # Uses nodemon for auto-restart
```

### Frontend Development
```bash
cd client
npm run dev  # Vite HMR for instant updates
```

## Building for Production

### Frontend
```bash
cd client
npm run build
```

### Backend
```bash
cd server
npm start
```

## Contributing

This project was created as part of a university assignment for the Java and Web Development course (DLBCSPJWD01).

## License

This project is created for educational purposes.

## Author

Created as part of university coursework - Phase 2: Development Phase
