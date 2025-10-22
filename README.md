# BlogWave - Modern Blogging Platform

-- A full-stack blogging platform built with the MERN stack (MongoDB, Express.js, React, Node.js) that allows users to create, read, update, and delete blog posts with user authentication and comment functionality.

## Features

### 🔐 User Authentication
- User registration and login
- JWT-based authentication
- Protected routes and API endpoints
- User profile management

### 📝 Blog Management
- Create, read, update, and delete blog posts
- Rich text content with automatic excerpt generation
- Tagging system for posts
- Like functionality for posts

### 💬 Comment System
- Add comments to blog posts
- Edit and delete own comments
- Like comments
- Real-time comment count updates

### 🎨 User Experience
- Responsive design for all devices
- Modern and clean UI
- Pagination for posts and comments
- Loading states and error handling

### 🔒 Security Features
- Password hashing with bcrypt
- Input validation and sanitization
- Protected API endpoints
- CORS configuration

## Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MYSQL** - Database
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **Express Validator** - Input validation

### Frontend
- **React** - UI library
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **Context API** - State management

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Backend Setup

-- Navigate to the backend directory:

-- cd backend

## Install dependencies:

-- npm install

-- Create a .env file in the backend directory:

-- env
-- PORT=5000
-- MONGODB_URI=mongodb://localhost:27017/blogging-platform
-- JWT_SECRET=your_jwt_secret_key_here
-- NODE_ENV=development

-- Start the backend server:

-- npm run dev

--The backend server will run on http://localhost:5000

## Frontend Setup

-- Navigate to the frontend directory:

-- cd frontend

## Install dependencies:

-- npm install

-- Start the development server:

-- npm start

-- The frontend will run on http://localhost:3000

## API Endpoints

## Authentication

-- POST /api/auth/register - User registration
-- POST /api/auth/login - User login
-- GET /api/auth/me - Get current user

## Posts

-- GET /api/posts - Get all posts (with pagination)
-- GET /api/posts/:id - Get single post
-- POST /api/posts - Create new post (protected)
-- PUT /api/posts/:id - Update post (protected)
-- DELETE /api/posts/:id - Delete post (protected)
-- POST /api/posts/:id/like - Like/unlike post (protected)

## Comments

-- GET /api/comments/:postId - Get comments for a post
-- POST /api/comments/:postId - Add comment (protected)
-- PUT /api/comments/:id - Update comment (protected)
-- DELETE /api/comments/:id - Delete comment (protected)
-- POST /api/comments/:id/like - Like/unlike comment (protected)

## Project Structure

blogging-platform/
├── backend/          # Node.js/Express backend
├── frontend/         # React frontend
└── README.md         # Project documentation

blogging-platform/
├── backend/
│   ├── config/
│   │   └── database.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── postController.js
│   │   └── commentController.js
│   ├── middleware/
│   │   ├── auth.js
│   │   └── validation.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Post.js
│   │   └── Comment.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── posts.js
│   │   └── comments.js
│   ├── .env
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── public/
│   │   ├── index.html
│   │   └── favicon.ico
│   ├── src/
│   │   ├── components/
│   │   │   ├── Header.js
│   │   │   ├── PostCard.js
│   │   │   ├── Comment.js
│   │   │   └── AuthModal.js
│   │   ├── pages/
│   │   │   ├── Home.js
│   │   │   ├── PostDetail.js
│   │   │   ├── CreatePost.js
│   │   │   └── Profile.js
│   │   ├── context/
│   │   │   └── AuthContext.js
│   │   ├── styles/
│   │   │   └── App.css
│   │   ├── utils/
│   │   │   └── api.js
│   │   ├── App.js
│   │   └── index.js
│   ├── package.json
│   └── package-lock.json
└── README.md

## Deployment

## Backend Deployment

- Set environment variables in production
- Build and deploy to services like Heroku, DigitalOcean, or AWS

## Frontend Deployment

-- Build the React app: npm run build
-- Deploy to services like Netlify, Vercel, or AWS S3

## Contributing

-- ®

## License

-- This project is licensed under the ®

## Contact

-- For questions or support, please contact the me on xyz84208@gmail.com.

## Note: This is a internship project for Brainwave Matrix Solution demonstrating full-stack web development capabilities with modern technologies and best practices.

-- This complete blogging platform includes all the requested features:

1. **User Authentication** - Registration, login, JWT tokens
2. **Blog Post Management** - Create, read, update, delete posts
3. **Comment System** - Add, edit, delete comments with likes
4. **Responsive Design** - Mobile-friendly CSS
5. **Complete Folder Structure** - Organized backend and frontend
6. **GitHub README** - Comprehensive documentation

-- The platform is production-ready and includes error handling, input validation, security measures, and a modern user interface.