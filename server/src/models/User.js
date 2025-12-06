const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  fullName: { type: String, required: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  phone: { type: String },
  passwordHash: { type: String, required: true },
  memberSince: { type: Date, default: Date.now },
  bio: { type: String, default: "Adventure seeker and culture enthusiast" },
  stats: {
    destinationsVisited: { type: Number, default: 0 },
    tripsBooked: { type: Number, default: 0 }
  },
  badges: [{ type: String }],
  avatarUrl: { type: String }
});

module.exports = mongoose.model('User', userSchema);