const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const { errorHandler } = require('./middleware/errorMiddleware');
const Destination = require('./models/Destination');
const Achievement = require('./models/Achievement');

dotenv.config();

connectDB();

const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/users', require('./routes/userRoutes'));
app.use('/api/destinations', require('./routes/destinationRoutes'));
app.use('/api/bookings', require('./routes/bookingRoutes'));
app.use('/api/trips/timeline', require('./routes/timelineRoutes'));
app.use('/api/achievements', require('./routes/achievementRoutes'));

app.use(errorHandler);

const PORT = process.env.PORT || 5000;

// Seeder logic
const seedData = async () => {
  const destCount = await Destination.countDocuments();
  if (destCount === 0) {
    console.log('Seeding Destinations...');
    await Destination.insertMany([
      {
        name: "Seoul, South Korea",
        country: "South Korea",
        description: "A vibrant mix of old and new.",
        basePricePerSeat: 1499,
        seatsAvailable: 62,
        images: ["https://picsum.photos/800/600"],
        tags: ["culture", "city", "food"]
      },
      {
        name: "Bali, Indonesia",
        country: "Indonesia",
        description: "Tropical paradise.",
        basePricePerSeat: 899,
        seatsAvailable: 24,
        images: ["https://picsum.photos/800/601"],
        tags: ["beach", "relax", "nature"]
      },
      {
        name: "Paris, France",
        country: "France",
        description: "The city of love.",
        basePricePerSeat: 1200,
        seatsAvailable: 15,
        images: ["https://picsum.photos/800/602"],
        tags: ["romance", "culture", "city"]
      },
      {
        name: "Tokyo, Japan",
        country: "Japan",
        description: "Neon lights and historic temples.",
        basePricePerSeat: 1600,
        seatsAvailable: 40,
        images: ["https://picsum.photos/800/603"],
        tags: ["city", "tech", "food"]
      }
    ]);
  }

  const achCount = await Achievement.countDocuments();
  if (achCount === 0) {
    console.log('Seeding Achievements...');
    await Achievement.insertMany([
      { key: "explorer", label: "Explorer", description: "Booked your first trip", icon: "Globe" },
      { key: "adventurer", label: "Adventurer", description: "Visited 5 destinations", icon: "Map" },
      { key: "globetrotter", label: "Globetrotter", description: "Visited 3 continents", icon: "Plane" },
      { key: "culture_buff", label: "Culture Buff", description: "Visited 3 cultural sites", icon: "BookOpen" },
      { key: "beach_lover", label: "Beach Lover", description: "Visited 3 beach destinations", icon: "Sun" }
    ]);
  }
};

app.listen(PORT, async () => {
  await seedData();
  console.log(`Server running on port ${PORT}`);
});