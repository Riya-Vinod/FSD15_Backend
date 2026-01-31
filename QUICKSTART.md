# 🚀 Quick Start Guide

## Prerequisites
- MongoDB must be running on your system
- Node.js installed

## Step 1: Start MongoDB
Make sure MongoDB is running. If using local MongoDB:
```bash
# Windows (if MongoDB is installed as a service, it should already be running)
# Or start manually:
mongod
```

## Step 2: Start Backend Server
Open a terminal and run:
```bash
cd backend
npm run dev
```

You should see:
```
✅ MongoDB Connected: localhost
🚀 Server running on port 5000
```

## Step 3: Start Frontend Server
Open a NEW terminal window and run:
```bash
cd frontend
npm run dev
```

You should see:
```
  VITE v7.x.x  ready in xxx ms

  ➜  Local:   http://localhost:5173/
```

## Step 4: Open the Application
Open your browser and go to: **http://localhost:5173**

## Step 5: Create Test Accounts

### Create a User Account:
1. Click "Sign up" on the login page
2. Fill in:
   - Name: Test User
   - Email: user@test.com
   - Password: password123
   - Role: **User**
3. Click "Create Account"

### Create a Support Account:
1. Logout (if logged in)
2. Click "Sign up"
3. Fill in:
   - Name: Support Staff
   - Email: support@test.com
   - Password: password123
   - Role: **Support Staff**
4. Click "Create Account"

## Step 6: Test the Application

### As USER:
1. Login with user@test.com
2. Click "New Complaint"
3. Submit a complaint
4. View your complaint on the dashboard

### As SUPPORT:
1. Logout and login with support@test.com
2. View all complaints
3. Update complaint status to "Closed"

### Test Feedback (Critical Business Rule):
1. Logout and login as user@test.com
2. Find the CLOSED complaint
3. Click "Submit Feedback"
4. Rate and submit feedback
5. Try submitting feedback for an OPEN complaint - it should be rejected!

## 🎯 Default URLs
- Frontend: http://localhost:5173
- Backend API: http://localhost:5000/api
- Health Check: http://localhost:5000/api/health

## ⚠️ Troubleshooting

### MongoDB Connection Error
- Make sure MongoDB is running
- Check the MONGODB_URI in backend/.env

### Port Already in Use
- Backend: Change PORT in backend/.env
- Frontend: Vite will automatically use next available port

### Dependencies Not Installed
```bash
# Backend
cd backend
npm install

# Frontend
cd frontend
npm install
```

## 🎨 Features to Test

1. ✅ User Registration & Login
2. ✅ JWT Authentication
3. ✅ Role-based Dashboards
4. ✅ Complaint Submission (USER)
5. ✅ Complaint Status Updates (SUPPORT)
6. ✅ Feedback Submission (Only for CLOSED complaints)
7. ✅ Real-time Data Persistence
8. ✅ Responsive Design

---

**Enjoy using the Complaint Management System! 🎉**
