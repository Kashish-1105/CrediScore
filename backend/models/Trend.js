const mongoose = require('mongoose');

const TrendSchema = new mongoose.Schema({
  technologyName: { type: String, required: true, unique: true },
  demandScore: { type: Number, default: 0 }, // e.g. out of 100
  tier: { type: String, enum: ['S', 'A', 'B', 'C'], default: 'C' }
}, { timestamps: true });

module.exports = mongoose.model('Trend', TrendSchema);
