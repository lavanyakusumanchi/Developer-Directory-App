# Developer Directory App

A full-stack web application for managing and discovering developers. Built with React (Frontend) and Node.js + Express (Backend).

## 🚀 Features

- **Add Developers**: Form to add developer details (Name, Role, Tech Stack, Experience)
- **View Developers**: Clean, responsive UI to display all developers
- **Search & Filter**: Search by name or tech stack, filter by role (Frontend/Backend/Full-Stack)
- **Validation**: Client-side and server-side validation
- **Toast Notifications**: Success and error messages using react-toastify
- **Responsive Design**: Mobile-friendly UI built with Tailwind CSS

## 🛠️ Tech Stack

### Frontend
- **React 18** - UI library with functional components and hooks
- **Tailwind CSS** - Utility-first CSS framework
- **Axios** - HTTP client for API calls
- **React Toastify** - Toast notification library

### Backend
- **Node.js** - JavaScript runtime
- **Express** - Web framework
- **JSON File Storage** - Simple file-based data storage (can be easily replaced with MongoDB/SQLite)

## 📋 Prerequisites

- Node.js (v14 or higher)
- npm or yarn

## 🔧 Setup Instructions

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Start the server:
```bash
npm start
```

For development with auto-reload:
```bash
npm run dev
```

The backend server will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

The frontend will run on `http://localhost:3000`

### Environment Variables (Optional)

Create a `.env` file in the frontend directory to customize the API URL:

```
REACT_APP_API_URL=http://localhost:5000
```

## 📁 Project Structure

```
Developer Directory App/
├── backend/
│   ├── data/
│   │   └── developers.json      # JSON file storage
│   ├── server.js                 # Express server
│   └── package.json
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── DeveloperForm.js
│   │   │   ├── DeveloperList.js
│   │   │   └── SearchFilter.js
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.js
│   │   ├── index.js
│   │   └── index.css
│   ├── package.json
│   ├── tailwind.config.js
│   └── postcss.config.js
└── README.md
```

## 🔌 API Endpoints

### GET /developers
Returns all developers.

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "1234567890",
      "name": "lavanya",
      "role": "Full-Stack",
      "techStack": ["React", "Node.js", "MongoDB"],
      "experience": 5
    }
  ]
}
```

### POST /developers
Adds a new developer.

**Request Body:**
```json
{
  "name": "lavanya",
  "role": "Full-Stack",
  "techStack": "React, Node.js, MongoDB",
  "experience": 5
}
```

**Response:**
```json
{
  "success": true,
  "message": "Developer added successfully",
  "data": {
    "id": "1234567890",
    "name": "lavanya",
    "role": "Full-Stack",
    "techStack": ["React", "Node.js", "MongoDB"],
    "experience": 5
  }
}
```

## 🎨 Features in Detail

### Form Validation
- Name: Required field
- Role: Dropdown selection (Frontend/Backend/Full-Stack)
- Tech Stack: Required, comma-separated values
- Experience: Required, must be a non-negative number

### Search & Filter
- **Search**: Real-time search by developer name or any tech stack item
- **Filter**: Filter developers by role (All, Frontend, Backend, Full-Stack)
- **Clear Filters**: One-click button to reset all filters

### Responsive Design
- Mobile-first approach
- Grid layout adapts to screen size:
  - Mobile: 1 column
  - Tablet: 2 columns
  - Desktop: 3 columns

## 🚀 Deployment

### Backend Deployment
The backend can be deployed on platforms like:
- Render
- Vercel (with serverless functions)

### Frontend Deployment
The frontend can be deployed on:
- Vercel (recommended)
- GitHub Pages

### Build for Production

**Frontend:**
```bash
cd frontend
npm run build
```

This creates an optimized production build in the `build` folder.

## 🔄 Switching to MongoDB (Optional)

To use MongoDB instead of JSON file storage:

1. Install MongoDB driver:
```bash
cd backend
npm install mongoose
```

2. Update `server.js` to use MongoDB connection and models.

3. Update the data reading/writing functions to use MongoDB queries.




