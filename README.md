# TravelJourney

A complete MERN stack application for booking travel destinations and tracking trip timelines.

## Tech Stack

**Backend:** Node.js, Express, MongoDB, Mongoose, JWT, bcryptjs
**Frontend:** React (Vite), Tailwind CSS, Axios, React Router

## Features

✅ **User Authentication**
- Signup with full name, email, phone, and password
- Login with email and password
- JWT-protected routes
- Secure password hashing with bcrypt

✅ **Destinations**
- Browse available destinations
- View destination details and available seats
- Real-time seat availability updates

✅ **Booking System**
- Book trips with destination, dates, seats, and transport mode
- Automatic seat availability updates
- Booking summary with total price calculation
- View all user bookings

✅ **Trip Timeline**
- Automatic status updates based on trip dates:
  - Booking Confirmed (Day 1)
  - Planning Itinerary (2-4 weeks before)
  - Packing & Preparation (1 week before)
  - Departure Day (Travel date)

✅ **Achievements System**
- Automatically awarded badges:
  - **Explorer**: First trip booked
  - **Adventurer**: 5 destinations visited
  - **Globetrotter**: 10 trips booked
  - **Culture Buff**: 3 cultural destinations
  - **Beach Lover**: 3 beach destinations

✅ **User Profile**
- View profile with stats (destinations visited, trips booked, badges earned)
- Edit profile information
- View recent trips and achievements

## Prerequisites

- Node.js (v14 or higher) installed
- MongoDB installed and running locally (or use MongoDB Atlas cloud URI)
- npm or yarn package manager

## Setup & Run Locally

### 1. Backend Setup

```bash
cd server
npm install
```

**Create a `.env` file in `/server` directory with the following content:**

```env
MONGO_URI=mongodb://localhost:27017/traveljourney
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
PORT=5000
NODE_ENV=development
```

**Run the backend:**
```bash
npm run dev
```

The server will start on `http://localhost:5000` and automatically seed initial Destinations and Achievements if the database is empty.

### 2. Frontend Setup

```bash
cd client
npm install
```

**Optional: Create a `.env` file in `/client` directory:**

```env
VITE_API_BASE_URL=http://localhost:5000
```

**Run the frontend:**
```bash
npm run dev
```

The frontend will start on `http://localhost:5173` (or another port if 5173 is busy).

### 3. Access the Application

1. Open [http://localhost:5173](http://localhost:5173) in your browser
2. Sign up for a new account or use demo credentials:
   - Email: `test@example.com`
   - Password: `password123`
3. Start booking trips!

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Users
- `GET /api/users/me` - Get current user profile (Protected)
- `PUT /api/users/me` - Update user profile (Protected)

### Destinations
- `GET /api/destinations` - Get all destinations
- `GET /api/destinations/:id` - Get destination by ID

### Bookings
- `POST /api/bookings` - Create new booking (Protected)
- `GET /api/bookings/my` - Get user's bookings (Protected)
- `GET /api/bookings/:id` - Get booking by ID (Protected)

### Trip Timeline
- `GET /api/trips/timeline/:bookingId` - Get timeline for a booking (Protected)

### Achievements
- `GET /api/achievements` - Get all achievements

## Frontend API Integration

All API calls are already integrated in the frontend:

- **AuthContext** (`client/src/context/AuthContext.jsx`): Handles login, register, and user fetching
- **BookTripPage** (`client/src/pages/BookTripPage.jsx`): Fetches destinations and creates bookings
- **MyBookingsPage** (`client/src/pages/MyBookingsPage.jsx`): Fetches user bookings
- **ProfilePage** (`client/src/pages/ProfilePage.jsx`): Fetches user profile and achievements
- **TripTimelinePage** (`client/src/pages/TripTimelinePage.jsx`): Fetches trip timeline

All endpoints use the base URL from `VITE_API_BASE_URL` environment variable or default to `http://localhost:5000`.

## Database Models

### User
- fullName, email, phone, passwordHash
- memberSince, bio, avatarUrl
- stats: { destinationsVisited, tripsBooked }
- badges: [String]

### Destination
- name, country, description
- basePricePerSeat, seatsAvailable
- images, tags, isActive

### Booking
- user, destination, startDate, endDate
- seats, transportMode, specialRequests
- pricePerSeat, totalPrice, status
- bookingId, createdAt

### TimelineStep
- booking, title, description
- order, status, timeLabel

### Achievement
- key, label, description, icon, criteria

## Deployment Notes

**Backend (e.g., Render, Railway, Heroku):**
- Set environment variables in the dashboard
- Update `MONGO_URI` to your MongoDB Atlas connection string
- Use a strong `JWT_SECRET` in production
- Enable CORS for your frontend domain

**Frontend (e.g., Vercel, Netlify):**
- Create `.env` file with `VITE_API_BASE_URL` pointing to your production backend URL
- Build command: `npm run build`
- Output directory: `dist`

## Troubleshooting

1. **MongoDB Connection Error**: Make sure MongoDB is running locally or use a valid MongoDB Atlas URI
2. **CORS Errors**: Ensure backend CORS is configured to allow your frontend origin
3. **JWT Token Issues**: Check that `JWT_SECRET` is set in backend `.env` file
4. **Port Already in Use**: Change `PORT` in backend `.env` or kill the process using the port
