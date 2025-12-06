const mongoose = require('mongoose');

const destinationSchema = new mongoose.Schema({
  name: { type: String, required: true },
  country: { type: String },
  description: { type: String },
  basePricePerSeat: { type: Number, required: true },
  seatsAvailable: { type: Number, required: true },
  images: [{ type: String }],
  tags: [{ type: String }],
  isActive: { type: Boolean, default: true }
});

module.exports = mongoose.model('Destination', destinationSchema);