# TravelJourney - Complete Setup Guide

## ✅ Backend is Complete!

All backend features have been implemented and are ready to use. The backend includes:

1. ✅ User Authentication (Signup, Login, JWT)
2. ✅ Destinations Management
3. ✅ Booking System with automatic seat updates
4. ✅ Trip Timeline with date-based status updates
5. ✅ Achievements System with automatic badge assignment
6. ✅ User Profile Management

## 📋 Step-by-Step Setup Instructions

### Step 1: Install MongoDB

**Option A: Local MongoDB**
- Download and install MongoDB from https://www.mongodb.com/try/download/community
- Start MongoDB service (usually runs automatically on Windows)

**Option B: MongoDB Atlas (Cloud - Recommended)**
- Sign up at https://www.mongodb.com/cloud/atlas
- Create a free cluster
- Get your connection string (e.g., `mongodb+srv://username:password@cluster.mongodb.net/traveljourney`)

### Step 2: Backend Setup

1. **Navigate to server directory:**
   ```bash
   cd server
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Create `.env` file in `/server` directory:**
   
   Create a new file named `.env` in the `server` folder with this content:
   
   ```env
   MONGO_URI=mongodb://localhost:27017/traveljourney
   JWT_SECRET=your_super_secret_jwt_key_change_this_in_production_12345
   PORT=5000
   NODE_ENV=development
   ```
   
   **For MongoDB Atlas, replace MONGO_URI with your Atlas connection string:**
   ```env
   MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/traveljourney
   ```

4. **Start the backend server:**
   ```bash
   npm run dev
   ```
   
   You should see:
   - `MongoDB Connected: ...`
   - `Seeding Destinations...` (first time only)
   - `Seeding Achievements...` (first time only)
   - `Server running on port 5000`

### Step 3: Frontend Setup

1. **Open a NEW terminal window** (keep backend running)

2. **Navigate to client directory:**
   ```bash
   cd client
   ```

3. **Install dependencies:**
   ```bash
   npm install
   ```

4. **Optional: Create `.env` file in `/client` directory:**
   
   Create a new file named `.env` in the `client` folder:
   ```env
   VITE_API_BASE_URL=http://localhost:5000
   ```
   
   (This is optional - the frontend defaults to `http://localhost:5000` if not set)

5. **Start the frontend:**
   ```bash
   npm run dev
   ```
   
   You should see:
   - `VITE v4.x.x ready in xxx ms`
   - `➜ Local: http://localhost:5173/`

### Step 4: Access the Application

1. Open your browser and go to: **http://localhost:5173**

2. **Test the application:**
   - Click "Sign Up" to create a new account
   - Or use demo credentials (if you created test@example.com):
     - Email: `test@example.com`
     - Password: `password123`

3. **After login:**
   - Navigate to "Book Your Trip" to see destinations
   - Select a destination, dates, and seats
   - Complete a booking
   - View your bookings in "My Bookings"
   - Check your profile for achievements and stats
   - View trip timeline for any booking

## 🔌 API Endpoints Already Integrated

**All API endpoints are already connected in the frontend!** Here's where they're used:

### Authentication Endpoints
- **Location:** `client/src/context/AuthContext.jsx`
- **Endpoints:**
  - `POST /api/auth/register` - Line 43
  - `POST /api/auth/login` - Line 33
  - `GET /api/users/me` - Line 20

### Destinations Endpoints
- **Location:** `client/src/pages/BookTripPage.jsx`
- **Endpoint:**
  - `GET /api/destinations` - Line 29

### Booking Endpoints
- **Location:** `client/src/pages/BookTripPage.jsx`
- **Endpoint:**
  - `POST /api/bookings` - Line 62

- **Location:** `client/src/pages/MyBookingsPage.jsx`
- **Endpoint:**
  - `GET /api/bookings/my` - Line 14

### Profile Endpoints
- **Location:** `client/src/pages/ProfilePage.jsx`
- **Endpoints:**
  - `GET /api/users/me` - Line 16
  - `GET /api/achievements` - Line 17

### Timeline Endpoints
- **Location:** `client/src/pages/TripTimelinePage.jsx`
- **Endpoint:**
  - `GET /api/trips/timeline/:bookingId` - Line 15

## 🚀 Running Commands Summary

### Backend (Terminal 1)
```bash
cd server
npm install          # First time only
npm run dev          # Start backend server
```

### Frontend (Terminal 2)
```bash
cd client
npm install          # First time only
npm run dev          # Start frontend server
```

## 🔍 Verifying Everything Works

1. **Backend is running:**
   - Check terminal for "Server running on port 5000"
   - Visit http://localhost:5000/api/destinations (should return JSON)

2. **Frontend is running:**
   - Check terminal for "Local: http://localhost:5173"
   - Open browser to http://localhost:5173

3. **Database connection:**
   - Backend terminal should show "MongoDB Connected"
   - If not, check your `.env` file and MongoDB service

4. **Test authentication:**
   - Try signing up a new user
   - Try logging in
   - Check browser console for any errors

## 🐛 Common Issues & Solutions

### Issue: "MongoDB connection failed"
**Solution:**
- Make sure MongoDB is running (check services on Windows)
- Verify `MONGO_URI` in `server/.env` is correct
- For Atlas, check your IP is whitelisted and credentials are correct

### Issue: "Port 5000 already in use"
**Solution:**
- Change `PORT=5001` in `server/.env`
- Update frontend `.env` to match: `VITE_API_BASE_URL=http://localhost:5001`

### Issue: "CORS error"
**Solution:**
- Backend already has CORS enabled for all origins
- If issues persist, check backend is running on correct port

### Issue: "JWT token invalid"
**Solution:**
- Make sure `JWT_SECRET` is set in `server/.env`
- Try logging out and logging back in

## 📝 Notes

- The backend automatically seeds 4 destinations and 5 achievements on first run
- User stats (destinations visited, trips booked) update automatically
- Achievements are awarded automatically when criteria are met
- Timeline status updates based on trip dates when you view the timeline
- All passwords are hashed with bcrypt before storage

## 🎉 You're All Set!

The entire MERN stack application is ready to use. All features are implemented and connected. Just follow the setup steps above and start booking trips!

