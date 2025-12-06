const mongoose = require('mongoose');

const timelineStepSchema = new mongoose.Schema({
  booking: { type: mongoose.Schema.Types.ObjectId, ref: 'Booking', required: true },
  title: { type: String },
  description: { type: String },
  order: { type: Number },
  status: { type: String, enum: ["completed", "in_progress", "pending"], default: "pending" },
  timeLabel: { type: String }
});

module.exports = mongoose.model('TimelineStep', timelineStepSchema);