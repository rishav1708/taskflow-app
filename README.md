# TaskFlow - Task Management Application

A comprehensive task management application with real-time collaboration features, drag-and-drop boards, and team management capabilities.

## Features

- 🎯 **Kanban Board Interface** - Drag and drop tasks between columns
- 👥 **Team Collaboration** - Real-time updates with Socket.IO
- 🔐 **Authentication** - JWT-based user authentication
- 📱 **Responsive Design** - Works on desktop and mobile devices
- ⚡ **Real-time Updates** - See changes instantly across all connected clients
- 📊 **Progress Tracking** - Monitor task completion and team progress
- 🏷️ **Task Labels & Categories** - Organize tasks with colors and tags
- 📅 **Due Dates & Reminders** - Never miss important deadlines
- 💬 **Comments & Discussion** - Collaborate on tasks with built-in comments
- 📈 **Analytics Dashboard** - Track productivity and team performance

## Tech Stack

### Frontend
- **React 18** - Modern React with hooks and context
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **React Beautiful DnD** - Drag and drop functionality
- **React Query** - Data fetching and caching
- **Socket.IO Client** - Real-time communication

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **TypeScript** - Type-safe server development
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **Socket.IO** - Real-time bidirectional communication
- **JWT** - Authentication tokens
- **Bcrypt** - Password hashing

## Quick Start

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or cloud instance)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/rishav1708/taskflow-app.git
   cd taskflow-app
   ```

2. **Install dependencies**
   ```bash
   # Install backend dependencies
   cd backend
   npm install
   
   # Install frontend dependencies
   cd ../frontend
   npm install
   ```

3. **Environment Setup**
   ```bash
   # Backend environment (.env in backend folder)
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/taskflow
   JWT_SECRET=your_jwt_secret_key_here
   NODE_ENV=development
   
   # Frontend environment (.env in frontend folder)
   REACT_APP_API_URL=http://localhost:5000
   REACT_APP_SOCKET_URL=http://localhost:5000
   ```

4. **Start the application**
   ```bash
   # Start backend server (from backend folder)
   npm run dev
   
   # Start frontend development server (from frontend folder)
   npm start
   ```

5. **Access the application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000

## Project Structure

```
taskflow-app/
├── frontend/                 # React frontend application
│   ├── src/
│   │   ├── components/       # Reusable UI components
│   │   ├── pages/           # Page components
│   │   ├── hooks/           # Custom React hooks
│   │   ├── context/         # React context providers
│   │   ├── utils/           # Utility functions
│   │   ├── types/           # TypeScript type definitions
│   │   └── styles/          # CSS and styling files
│   ├── public/              # Static assets
│   └── package.json
├── backend/                 # Node.js backend application
│   ├── src/
│   │   ├── controllers/     # Request handlers
│   │   ├── models/          # Database models
│   │   ├── routes/          # API routes
│   │   ├── middleware/      # Custom middleware
│   │   ├── utils/           # Utility functions
│   │   ├── socket/          # Socket.IO handlers
│   │   └── types/           # TypeScript type definitions
│   └── package.json
├── shared/                  # Shared types and utilities
└── README.md
```

## API Documentation

### Authentication Endpoints
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user profile

### Project Endpoints
- `GET /api/projects` - Get user's projects
- `POST /api/projects` - Create new project
- `GET /api/projects/:id` - Get specific project
- `PUT /api/projects/:id` - Update project
- `DELETE /api/projects/:id` - Delete project

### Task Endpoints
- `GET /api/projects/:projectId/tasks` - Get project tasks
- `POST /api/projects/:projectId/tasks` - Create new task
- `PUT /api/tasks/:id` - Update task
- `DELETE /api/tasks/:id` - Delete task
- `PUT /api/tasks/:id/move` - Move task between columns

### Team Endpoints
- `POST /api/projects/:id/invite` - Invite team member
- `GET /api/projects/:id/members` - Get project members
- `DELETE /api/projects/:id/members/:userId` - Remove team member

## Socket.IO Events

### Client Events
- `join-project` - Join a project room
- `task-update` - Update task in real-time
- `task-move` - Move task between columns
- `new-comment` - Add comment to task

### Server Events
- `task-updated` - Task was updated by another user
- `task-moved` - Task was moved by another user
- `user-joined` - User joined the project
- `user-left` - User left the project

## Deployment

### Frontend (Vercel)
1. Connect your GitHub repository to Vercel
2. Set environment variables in Vercel dashboard
3. Deploy automatically on push to main branch

### Backend (Railway)
1. Connect your GitHub repository to Railway
2. Add environment variables in Railway dashboard
3. Deploy with automatic builds

### Database (MongoDB Atlas)
1. Create a MongoDB Atlas cluster
2. Get connection string
3. Update MONGODB_URI in environment variables

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Support

If you have any questions or run into issues, please open an issue on GitHub or contact me at rishavkant17@gmail.com.

---

**Live Demo:** [https://taskflow-app-live.vercel.app](https://taskflow-app-live.vercel.app)
**GitHub:** [https://github.com/rishav1708/taskflow-app](https://github.com/rishav1708/taskflow-app)
