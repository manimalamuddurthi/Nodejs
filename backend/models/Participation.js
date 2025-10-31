const mongoose = require('mongoose');
const participationSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  event: { type: mongoose.Schema.Types.ObjectId, ref: 'Event', required: true },
  status: { type: String, enum: ['joined','withdrawn'], default: 'joined' },
  joinedAt: { type: Date, default: Date.now }
});

participationSchema.index({ user: 1, event: 1 }, { unique: true });

module.exports = mongoose.model('Participation', participationSchema);
