const mongoose = require('mongoose');
const eventSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: String,
  date: { type: Date, required: true },
  location: String,
  isCollegeEvent: { type: Boolean, default: true }, // true = in-college
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  createdAt: { type: Date, default: Date.now },
  capacity: Number
});

module.exports = mongoose.model('Event', eventSchema);
