const mongoose = require('mongoose');

const achievementSchema = new mongoose.Schema({
  key: { type: String, unique: true },
  label: { type: String },
  description: { type: String },
  icon: { type: String },
  criteria: { type: String }
});

module.exports = mongoose.model('Achievement', achievementSchema);