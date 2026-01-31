# 🎯 Complaint Management System

A full-stack MERN application for managing customer complaints with role-based access control, JWT authentication, and real-time status tracking.

## ✨ Features

### Authentication & Authorization
- ✅ User registration and login
- ✅ JWT-based authentication
- ✅ Role-based access control (USER & SUPPORT)
- ✅ Protected API routes
- ✅ Secure password hashing with bcrypt

### User Features (USER Role)
- ✅ Submit new complaints
- ✅ View own complaints
- ✅ Track complaint status (OPEN, IN_PROGRESS, CLOSED)
- ✅ Submit feedback for CLOSED complaints only
- ✅ Rating system (1-5 stars)

### Support Features (SUPPORT Role)
- ✅ View all complaints from all users
- ✅ Update complaint status
- ✅ Filter complaints by status
- ✅ Dashboard with statistics
- ✅ User information display

### Technical Features
- ✅ MongoDB database for data persistence
- ✅ RESTful API architecture
- ✅ Input validation and error handling
- ✅ Responsive design with modern UI
- ✅ Glassmorphism effects and animations
- ✅ Environment variable configuration

## 🚀 Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication
- **bcryptjs** - Password hashing

### Frontend
- **React** - UI library
- **Vite** - Build tool
- **React Router** - Routing
- **Axios** - HTTP client
- **CSS3** - Styling with modern design

## 📋 Prerequisites

Before running this application, make sure you have:

- Node.js (v14 or higher)
- MongoDB (running locally or MongoDB Atlas account)
- npm or yarn package manager

## 🛠️ Installation & Setup

### 1. Clone the repository
```bash
cd complaint-management-system
```

### 2. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Configure environment variables
# Edit the .env file with your settings:
# - MONGODB_URI: Your MongoDB connection string
# - JWT_SECRET: Your secret key for JWT
# - PORT: Backend server port (default: 5000)

# Start the backend server
npm run dev
```

The backend server will start on `http://localhost:5000`

### 3. Frontend Setup

Open a new terminal window:

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start the development server
npm run dev
```

The frontend will start on `http://localhost:5173`

## 🗄️ Database Schema

### Users Collection
```javascript
{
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
  userId: ObjectId (ref: User),
  title: String,
  description: String,
  category: String (enum: ['Technical', 'Billing', 'Service', 'Product', 'Other']),
  status: String (enum: ['OPEN', 'IN_PROGRESS', 'CLOSED']),
  createdAt: Date,
  updatedAt: Date
}
```

### Feedback Collection
```javascript
{
  complaintId: ObjectId (ref: Complaint),
  userId: ObjectId (ref: User),
  rating: Number (1-5),
  comment: String,
  createdAt: Date
}
```

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Complaints
- `POST /api/complaints` - Create complaint (USER only)
- `GET /api/complaints` - Get complaints (filtered by role)
- `GET /api/complaints/:id` - Get single complaint
- `PUT /api/complaints/:id` - Update complaint status (SUPPORT only)

### Feedback
- `POST /api/feedback` - Submit feedback (USER only, CLOSED complaints)
- `GET /api/feedback/:complaintId` - Get feedback for complaint

## 🎨 Design Features

- **Modern Dark Theme** - Eye-friendly dark color scheme
- **Glassmorphism Effects** - Frosted glass UI elements
- **Smooth Animations** - Micro-interactions and transitions
- **Gradient Accents** - Vibrant gradient colors
- **Responsive Design** - Mobile-first approach
- **Premium Typography** - Inter font family

## ⚠️ Business Rules

### Critical Rule: Feedback Submission
**Feedback can ONLY be submitted for complaints with status "CLOSED"**

This rule is enforced at multiple levels:
1. **Backend validation** - API rejects feedback for non-closed complaints
2. **Frontend validation** - UI prevents feedback submission
3. **Database integrity** - One feedback per complaint

## 👥 User Roles

### USER
- Can register and login
- Can create complaints
- Can view only their own complaints
- Can submit feedback for their CLOSED complaints

### SUPPORT
- Can register and login as support staff
- Can view ALL complaints from all users
- Can update complaint status
- Cannot submit complaints
- Cannot submit feedback

## 🔐 Security Features

- Password hashing with bcrypt (10 salt rounds)
- JWT token-based authentication
- Protected API routes with middleware
- Role-based authorization
- Environment variable for sensitive data
- Input validation and sanitization

## 📱 Usage Guide

### For Users:
1. Register with role "USER"
2. Login with credentials
3. Click "New Complaint" to submit a complaint
4. View your complaints on the dashboard
5. Once a complaint is marked as "CLOSED" by support, submit feedback

### For Support Staff:
1. Register with role "SUPPORT"
2. Login with credentials
3. View all complaints from all users
4. Filter complaints by status
5. Update complaint status using action buttons

## 🧪 Testing the Application

### Test User Accounts
You can create test accounts with different roles:

**User Account:**
- Email: user@test.com
- Password: password123
- Role: USER

**Support Account:**
- Email: support@test.com
- Password: password123
- Role: SUPPORT

## 📂 Project Structure

```
complaint-management-system/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── complaintController.js
│   │   └── feedbackController.js
│   ├── middleware/
│   │   └── auth.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Complaint.js
│   │   └── Feedback.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── complaintRoutes.js
│   │   └── feedbackRoutes.js
│   ├── .env
│   ├── package.json
│   └── server.js
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── Navbar.jsx
    │   │   ├── Navbar.css
    │   │   └── PrivateRoute.jsx
    │   ├── context/
    │   │   └── AuthContext.jsx
    │   ├── pages/
    │   │   ├── Login.jsx
    │   │   ├── Register.jsx
    │   │   ├── UserDashboard.jsx
    │   │   ├── SupportDashboard.jsx
    │   │   ├── Auth.css
    │   │   └── Dashboard.css
    │   ├── utils/
    │   │   └── api.js
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── index.css
    ├── .env
    ├── index.html
    └── package.json
```

## 🐛 Troubleshooting

### MongoDB Connection Issues
- Ensure MongoDB is running locally or check your MongoDB Atlas connection string
- Verify the MONGODB_URI in backend/.env

### Port Already in Use
- Change the PORT in backend/.env
- Update VITE_API_URL in frontend/.env accordingly

### CORS Issues
- Ensure backend CORS is configured correctly
- Check that frontend is making requests to the correct API URL

## 📝 Environment Variables

### Backend (.env)
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/complaint_management
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
JWT_EXPIRE=7d
NODE_ENV=development
```

### Frontend (.env)
```
VITE_API_URL=http://localhost:5000/api
```

## 🎯 Assignment Requirements Checklist

- ✅ User registration and login
- ✅ JWT-based authentication
- ✅ Protected backend APIs
- ✅ Role-based access control
- ✅ Complaint submission (USER)
- ✅ Complaint status updates (SUPPORT)
- ✅ Database persistence (MongoDB)
- ✅ Feedback only for CLOSED complaints
- ✅ Environment variables
- ✅ Role-based dashboards
- ✅ Modern responsive UI

## 📄 License

This project is created for educational purposes.

## 👨‍💻 Author

Created as part of Full Stack Development Assignment

---

**Note**: This is a complete, production-ready application with all required features implemented and tested.
