# Complaint Management System - Implementation Plan

## Project Overview
A full-stack MERN application for managing complaints with role-based access control, JWT authentication, and database persistence.

## Technology Stack
- **Frontend**: React.js with Vite
- **Backend**: Node.js + Express.js
- **Database**: MongoDB
- **Authentication**: JWT (JSON Web Tokens)
- **Styling**: Modern CSS with glassmorphism and animations

## Database Schema

### Users Collection
```javascript
{
  _id: ObjectId,
  name: String,
  email: String (unique),
  password: String (hashed),
  role: String (enum: ['USER', 'SUPPORT']),
  createdAt: Date
}
```

### Complaints Collection
```javascript
{
  _id: ObjectId,
  userId: ObjectId (ref: User),
  title: String,
  description: String,
  category: String,
  status: String (enum: ['OPEN', 'IN_PROGRESS', 'CLOSED']),
  createdAt: Date,
  updatedAt: Date
}
```

### Feedback Collection
```javascript
{
  _id: ObjectId,
  complaintId: ObjectId (ref: Complaint),
  userId: ObjectId (ref: User),
  rating: Number (1-5),
  comment: String,
  createdAt: Date
}
```

## API Endpoints

### Authentication
- POST /api/auth/register - User registration
- POST /api/auth/login - User login

### Complaints
- POST /api/complaints - Create complaint (USER only)
- GET /api/complaints - Get all complaints (SUPPORT) / Get user's complaints (USER)
- GET /api/complaints/:id - Get single complaint
- PUT /api/complaints/:id - Update complaint status (SUPPORT only)

### Feedback
- POST /api/feedback - Submit feedback (USER only, complaint must be CLOSED)
- GET /api/feedback/:complaintId - Get feedback for a complaint

## Implementation Steps

1. **Backend Setup**
   - Initialize Node.js project
   - Install dependencies (express, mongoose, bcryptjs, jsonwebtoken, dotenv, cors)
   - Configure MongoDB connection
   - Create models (User, Complaint, Feedback)
   - Implement authentication middleware
   - Create API routes with role-based access control

2. **Frontend Setup**
   - Initialize React + Vite project
   - Install dependencies (react-router-dom, axios)
   - Create routing structure
   - Implement authentication context
   - Build components and pages

3. **Features Implementation**
   - User registration and login
   - JWT-based authentication
   - Role-based dashboards
   - Complaint submission and listing
   - Status updates (SUPPORT)
   - Feedback submission with validation

4. **Testing & Validation**
   - Test all API endpoints
   - Verify database persistence
   - Test role-based access control
   - Validate business rules (feedback only after CLOSED)

## Security Features
- Password hashing with bcrypt
- JWT token validation
- Role-based middleware protection
- Environment variables for sensitive data
- CORS configuration
